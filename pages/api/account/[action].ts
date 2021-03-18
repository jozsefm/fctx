import { NextApiRequest, NextApiResponse } from 'next'
import { query as q } from 'faunadb'
import { v4 as uuidv4 } from 'uuid'
import { isEmailBurner } from 'burner-email-providers'
import isAuthorized from '../../../lib/devAuthorizer'
import { getLogger } from '../../../lib/logger'
import { serverClient } from '../../../lib/faunaClient'
import { CONFIRMED, UNCONFIRMED } from '../../../constants/registrationStatus'
import { sendSignUpConfirmation, sendPasswordReset } from '../../../lib/sendEmail'
import br from '../../../lib/badRequest'
import { validEmail } from '../../../lib/emailValidator'
import { validPassword } from '../../../lib/passwordValidator'
import { dbGetUser, dbSignup, dbDeleteUser } from 'lib/db'

const actionTypes = ['signup', 'resend', 'reset']
const MIN_IN_MS = 60000
const MAX_REQUESTS = 3
const requestLevelLimitMap = {
  1: 5 * MIN_IN_MS,
  2: 60 * MIN_IN_MS,
  3: 24 * 60 * MIN_IN_MS
}

export default async (req: NextApiRequest, res: NextApiResponse) => {
  const action = req.query?.action as string // It can be a string[] as well per official type declaration
  let email, name, password, dynaUser, user: any = {}
  const userType = req.cookies['userType']
  const identity = req.cookies['identity']
  const logger = getLogger({ worker: 'ACCOUNT', userType, identity, action })

  if (req.method !== 'POST') {
    logger.send({message: `Wrong method access attempt: ${req.method}`, severity: 'WARNING' })
    return res.end()
  }

  if (!action) {
    logger.send({message: `Access attempt without action`, severity: 'WARNING' })
    return res.end()
  }

  if (!actionTypes.includes(action)) {
    logger.send({ message: `Bad request - wrong action. First 30 characters: ${action.slice(0, 30)}`, severity: 'WARNING' })
    return res.status(400).send(br('004', 'Wrong action'))
  }

  if (!isAuthorized(req)) {
    logger.send({ message: `Unauthorized access attempt`, severity: 'WARNING' })
    return res.end()
  }

  if (!identity || !userType) {
    logger.send({ message: `Access attempt without identity`, severity: 'WARNING' })
    return res.end()
  }

  let data: any

  try {
    data = JSON.parse(req.body).data
  } catch (error) {
    logger.send({ message: 'Bad request - malformed action data', error, severity: 'WARNING' })
    return res.status(400).send(br('018', 'Malformed action data'))
  }

  if (!data) {
    logger.send({message: `Bad request - missing the data parameter`, severity: 'WARNING' })
    return res.status(400).send(br('003', 'Missing parameters'))
  }

  email = data.email
  name = data.name
  password = data.password

  if (action === 'signup') {
    if (!name || !email || !password) {
      logger.send({ message: `Bad request - missing name: ${!name} and/or address: ${!email} and/or password: ${!password}`, severity: 'WARNING' })
      return res.status(400).send((br('003', 'Missing signup data')))
    }
  
    if (!name.length || name.length > 100) {
      logger.send({ message: `Bad request - out of bounds name length. Length: ${name.length}. First 30 chars: ${name.slice(0, 30)} - likely a bot or attacker`, severity: 'WARNING' })
      return res.status(400).send((br('021', 'Wrong name')))
    }
  
    if (!email.length || email.length > 100) {
      logger.send({ message: `Bad request - out of bounds email length. Length: ${email.length}. First 30 chars: ${email.slice(0, 30)} - likely a bot or attacker`, severity: 'WARNING' })
      return res.status(400).send((br('019', 'Wrong email')))
    }
  
    if (!password.length || password.length > 100) {
      logger.send({ message: `Bad request - out of bounds password length. Length: ${password.length} - likely a bot or attacker`, severity: 'WARNING' })
      return res.status(400).send((br('020', 'Wrong password')))
    }
  
    if (!validEmail(email)) {
      logger.send({ message: `Invalid email address was use to sign up: ${email} - likely a bot or attacker`, severity: 'WARNING' })
      return res.status(403).send('015 -- Stop right there criminal scum!')
    }
  
    if (isEmailBurner(email)) {
      logger.send({ message: `One time email address was used to sign up: ${email}`, severity: 'WARNING' })
      return res.status(400).send('016 -- Burner email address detected')
    }
  
    const passwordTestResult = validPassword(password)
    if (passwordTestResult?.errors?.length) {
      logger.send({ message: `Invalid password was use to sign up - likely a bot or attacker`, severity: 'WARNING' })
      return res.status(403).send('015 -- Stop right there criminal scum!')
    }

    try {
      dynaUser = await dbGetUser(email)
      if (dynaUser.Item) {
        logger.send({ message: `Tried to re-register email address: ${email}` })
        return res.status(422).send('011 -- The email address is already in use')
      }
    } catch (error) {
      logger.send({ message: `DynamoDB error  while checking if an account exists for: ${email}`, error })
      return res.status(500).send('014 -- Database error at signup.')
    }

    // The email is not yet registered
    const { appEnvironment, id: confirmId, link: confirmLink } = getEmailStuff('confirm')

    try {
      const now = Date.now()
      let userId

      try {
        const [, id] = await dbSignup(email, name)
        userId = id
        logger.send({ message: `Success creating the DynamoDB record of the new account for: ${email}` })
      } catch (error) {
        logger.send({ message: `DynamoDB error while creating the new user for: ${email}`, error })
        return res.status(500).send('014 -- Database error at signup.')
      }

      user = await serverClient.query(
        q.Create(q.Collection('User'), {
          credentials: { password },
          data: {
            status: UNCONFIRMED,
            email: userId,
            confirmId,
            appEnvironment,
            registeredAt: now,
            confirmBanned: false,
            confirmResendNumber: 0,
            confirmExpiryStart: now,
            confirmResendRequestDelayLevel: 0
          },
        })
      )
      logger.send({ message: `Success creating the FaunaDB user of the new account for: ${email}` })
      try {
        await sendSignUpConfirmation(email, name, confirmLink)
        logger.send({ message: `Confirm email successfully sent to: ${email}, name: ${name}` })
        return res.status(200).send('SUCCESS')
      } catch (error) {
        logger.send({ message: `Error while sending signup confirmation email to: ${email} - ${name}`, error })

        // roll back user from DBs
        try {
          await dbDeleteUser(email)
          logger.send({ message: `Removed the account from DynamoDB belonging to the address that failed confirm delivery: ${email} - ${name}` })
        } catch (error) {
          logger.send({ // Panic
            message: `Failed to remove the account from DynamoDB belonging to the address that failed confirm delivery: ${email} - ${name} - ref: ${user.ref}`,
            error,
            severity: 'FATAL'
          })
        }

        try {
          await serverClient.query(
            q.Delete(user.ref)
          )
          logger.send({ message: `Removed the account from FaunaDB belonging to the address that failed confirm delivery: ${email} - ${name}` })
        } catch (error) {
          logger.send({ // Panic
            message: `Failed to remove the account from FaunaDB belonging to the address that failed confirm delivery: ${email} - ${name} - ref: ${user.ref}`,
            error,
            severity: 'FATAL'
          })
        }
        return res.status(500).send(`012 -- Failed to send confirm email to: ${email}`)
      }
    } catch (error) {
      logger.send({ message: `FaunaDB error while creating the new user for: ${email}`, error })
      return res.status(500).send('013 -- Account creation failed.')
    }
  } else if (action === 'resend') {
    // we do not give feedback to the user about the status of the operation unless a limit is breached,
    // for security reasons and they don't need to know either.
    // They will either receive a confirmation email or need to request a new one after a while.
    if (!email) {
      logger.send({ message: `Bad request - missing address: ${!email}`, severity: 'WARNING' })
      return res.end()
    }
  
    if (!email.length || email.length > 100) {
      logger.send({ message: `Bad request - out of bounds email length. Length: ${email.length}. First 30 chars: ${email.slice(0, 30)} - likely a bot or attacker`, severity: 'WARNING' })
      return res.end()
    }
  
    if (!validEmail(email)) {
      logger.send({ message: `Invalid email address was used: ${email} - likely a bot or attacker`, severity: 'WARNING' })
      return res.end()
    }
  
    if (isEmailBurner(email)) {
      logger.send({ message: `One time email address was used: ${email}`, severity: 'WARNING' })
      return res.end()
    }

    let user: any

    try {
      dynaUser = await dbGetUser(email)
      if (!dynaUser.Item) {
        logger.send({ message: `Tried to use an unregistered email address: ${email}` })
        return res.end()
      }
    } catch (error) {
      logger.send({ message: `DynamoDB error while checking if an account exists for: ${email}`, error })
      return res.status(500).send('014 -- Database error at signup.')
    }

    try {
      user = await serverClient.query(q.Get(q.Match(q.Index('user_by_email'), dynaUser.Item.id.S)))
    } catch (error) {
        logger.send({ message: `FaunaDB error while querying the user for: ${email}`, error })
        return res.end()
    }

    if (user.data.status !== UNCONFIRMED) {
      logger.send({ message: `Requested confirmation resend to an already activated account: ${email}` })
      return res.end()
    }
    
    const { confirmExpiryStart, confirmResendNumber, confirmResendRequestDelayLevel, confirmBanned } = user.data

    if (confirmBanned) {
      logger.send({ message: `Confirmbanned account tried to request new resend: ${email}` })
      return res.end()
    }
    
    if ((confirmResendNumber !== 0 && !confirmResendNumber) || confirmResendNumber > MAX_REQUESTS) {
      logger.send({ message: `Confirmation resend request number is out of bounds somehow for account: ${email} - number: ${confirmResendNumber}`, severity: 'ERROR' })
      return res.end()
    }

    if (confirmResendNumber === MAX_REQUESTS) {
      let data
      const shouldBan = confirmResendRequestDelayLevel === 3
      
      if (shouldBan) {
        data = {
          confirmBanned: true
        }
      } else {
        data = {
          confirmExpiryStart: Date.now(),
          confirmResendNumber: 0,
          confirmResendRequestDelayLevel: confirmResendRequestDelayLevel + 1,
        }
      }
      try {
        await serverClient.query(
          q.Update(user.ref, { data })
        )
      } catch (error) {
        logger.send({
          message: `FaunaDB error while updating confirm resend limits for user: ${email}. It should have been banned: ${shouldBan}`,
          error
        })
      } finally {
        logger.send({ message: `Confirmation resend request number limit exceeded for account: ${email} - on level: ${confirmResendRequestDelayLevel}` })
        return res.status(400).send(`MAX_REQUESTS_EXCEEDED -- ${confirmResendRequestDelayLevel}`)
      }
    } else if (confirmResendNumber === 0 && confirmResendRequestDelayLevel > 0) {
      const timeSinceLastResend = Date.now() - confirmExpiryStart
      const timeLimit = requestLevelLimitMap[confirmResendRequestDelayLevel]

      if (timeSinceLastResend < timeLimit) {
        // TODO: display on UI
        return res.status(400).send(`REQUEST_DELAY_VIOLATED -- ${timeLimit - timeSinceLastResend}`)
      }
    }

    const { appEnvironment, id: confirmId, link: confirmLink } = getEmailStuff('confirm')
    const name = dynaUser.Item.name.S
    
    try {
      // try to update the user in the db before sending an email
      // TODO: I should store the recent resend attempts and block on too many requests 
      await serverClient.query(
        q.Update(
          user.ref,
          {
            data: {
              confirmId,
              appEnvironment,
              confirmExpiryStart: Date.now(),
              confirmResendNumber: confirmResendNumber + 1
            }
          }
        )
      )
      try {
        await sendSignUpConfirmation(email, name, confirmLink)
        logger.send({ message: `Confirm email successfully resent to: ${email}, name: ${name}` })
      } catch (error) {
        logger.send({ message: `Error while resending signup confirmation email to: ${email} - ${name}`, error })
      }
    } catch (error) {
      logger.send({
        message: `Failed to update the confirmation resend data of the user: ${email} - ${name} - ref: ${user.ref}`,
        error
      })
    } finally {
      return res.end()
    }
  } else if (action === 'reset') {
    if (!email) {
      logger.send({ message: `Bad request - missing address: ${!email}`, severity: 'WARNING' })
      return res.end()
    }
  
    if (!email.length || email.length > 100) {
      logger.send({ message: `Bad request - out of bounds email length. Length: ${email.length}. First 30 chars: ${email.slice(0, 30)} - likely a bot or attacker`, severity: 'WARNING' })
      return res.end()
    }
  
    if (!validEmail(email)) {
      logger.send({ message: `Invalid email address was used: ${email} - likely a bot or attacker`, severity: 'WARNING' })
      return res.end()
    }
  
    if (isEmailBurner(email)) {
      logger.send({ message: `One time email address was used: ${email}`, severity: 'WARNING' })
      return res.end()
    }

    let user: any

    try {
      dynaUser = await dbGetUser(email)
      if (!dynaUser.Item) {
        logger.send({ message: `Tried to use an unregistered email address: ${email}` })
        return res.end()
      }
    } catch (error) {
      logger.send({ message: `DynamoDB error while checking if an account exists for: ${email}`, error })
      return res.status(500).send('014 -- Database error at reset password.')
    }

    try {
      user = await serverClient.query(q.Get(q.Match(q.Index('user_by_email'), dynaUser.Item.id.S)))
    } catch (error) {
        logger.send({ message: `FaunaDB error while querying the user for: ${email}`, error })
        return res.end()
    }

    if (user.data.status === UNCONFIRMED) {
      logger.send({ message: `Requested password reset for an unconfirmed account: ${email}` })
      return res.status(400).send('026 -- Tried to reset an unconfirmed accounts')
    }
    
    const { resetExpiryStart, resetPasswordNumber = 0, resetPasswordDelayLevel = 0, resetBanned } = user.data

    if (resetBanned) {
      logger.send({ message: `Reset pw banned account tried to request a new reset: ${email}` })
      return res.end()
    }
    
    if ((resetPasswordNumber !== 0 && !resetPasswordNumber) || resetPasswordNumber > MAX_REQUESTS) {
      logger.send({ message: `Reset password request number is out of bounds somehow for account: ${email} - number: ${resetPasswordNumber}`, severity: 'ERROR' })
      return res.end()
    }

    if (resetPasswordNumber === MAX_REQUESTS) {
      let data
      const shouldBan = resetPasswordDelayLevel === 3
      
      if (shouldBan) {
        data = {
          resetBanned: true
        }
      } else {
        data = {
          resetExpiryStart: Date.now(),
          resetPasswordNumber: 0,
          resetPasswordDelayLevel: resetPasswordDelayLevel + 1,
        }
      }
      try {
        await serverClient.query(
          q.Update(user.ref, { data })
        )
      } catch (error) {
        logger.send({
          message: `FaunaDB error while updating password reset limits for user: ${email}. It should have been banned: ${shouldBan}`,
          error
        })
      } finally {
        logger.send({ message: `Password reset request number limit exceeded for account: ${email} - on level: ${resetPasswordDelayLevel}` })
        return res.status(400).send(`MAX_REQUESTS_EXCEEDED -- ${resetPasswordDelayLevel}`)
      }
    } else if (resetPasswordNumber === 0 && resetPasswordDelayLevel > 0) {
      const timeSinceLastResend = Date.now() - resetExpiryStart
      const timeLimit = requestLevelLimitMap[resetPasswordDelayLevel]

      if (timeSinceLastResend < timeLimit) {
        // TODO: display on UI
        return res.status(400).send(`REQUEST_DELAY_VIOLATED -- ${timeLimit - timeSinceLastResend}`) // TODO display on UI 
      }
    }

    const name = dynaUser.Item.name.S
    const { appEnvironment, id: resetToken, link: resetLink } = getEmailStuff('reset')
    
    try {
      // try to update the user in the db before sending an email
      // TODO: I should store the recent resend attempts and block on too many requests 
      await serverClient.query(
        q.Update(
          user.ref,
          {
            data: {
              resetToken,
              appEnvironment,
              resetExpiryStart: Date.now(),
              resetPasswordNumber: resetPasswordNumber + 1
            }
          }
        )
      )
      try {
        await sendPasswordReset(email, name, resetLink)
        logger.send({ message: `Reset password email successfully resent to: ${email}, name: ${name}` })
      } catch (error) {
        logger.send({ message: `Error while resending password reset email to: ${email} - ${name}`, error })
      }
    } catch (error) {
      logger.send({
        message: `Failed to update the password reset data of the user: ${email} - ${name} - ref: ${user.ref}`,
        error
      })
    } finally {
      return res.end()
    }
  }
}


function getEmailStuff(action) {
  const appEnvironment = process.env.VERCEL_URL
  const id = uuidv4()
  const link = `${process.env.NODE_ENV === 'development' ? 'http://' : 'https://'}${appEnvironment}/api/${action}/${id}?token=${process.env.EMAIL_TOKEN}`
  return { appEnvironment, id, link }
}