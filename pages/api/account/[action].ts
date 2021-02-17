import { NextApiRequest, NextApiResponse } from 'next'
import { query as q } from 'faunadb'
import { v4 as uuidv4 } from 'uuid'
import { isEmailBurner } from 'burner-email-providers'
import isAuthorized from '../../../lib/devAuthorizer'
import { getLogger } from '../../../lib/logger'
import { serverClient } from '../../../lib/faunaClient'
import { UNCONFIRMED } from '../../../constants/registrationStatus'
import { sendSignUpConfirmation } from '../../../lib/sendEmail'
import br from '../../../lib/badRequest'
import { validEmail } from '../../../lib/emailValidator'
import { validPassword } from '../../../lib/passwordValidator'

const actionTypes = ['signup', 'resend']

export default async (req: NextApiRequest, res: NextApiResponse) => {
  const action = req.query?.action as string // It can be a string[] as well per official type declaration
  let email, name, password, user: any = {}
  const userType = req.cookies['userType']
  const identity = req.cookies['identity']
  const logger = getLogger({ worker: 'SIGNUP', userType, identity, action })

  if (req.method !== 'POST') {
    logger.send({message: `Wrong method access attempt: ${req.method}` })
    return res.end()
  }

  if (!action) {
    logger.send({message: `Access attempt without action` })
    return res.end()
  }

  if (!actionTypes.includes(action)) {
    logger.send({ message: 'Bad request - wrong action' })
    return res.status(400).send(br('004', 'Wrong action'))
  }

  if (!isAuthorized(req)) {
    logger.send({ message: `Unauthorized access attempt` })
    return res.end()
  }

  if (!identity || !userType) {
    logger.send({ message: `Access attempt without identity` })
    return res.end()
  }

  let data: any

  try {
    data = JSON.parse(req.body).data
  } catch (error) {
    logger.send({ message: 'Bad request - malformed action data', error })
    return res.status(400).send(br('018', 'Malformed action data'))
  }

  if (!data) {
    logger.send({message: `Bad request - missing the data parameter` })
    return res.status(400).send(br('003', 'Missing parameters'))
  }

  email = data.email
  name = data.name
  password = data.password

  if (action === 'signup') {
    if (!name || !email || !password) {
      logger.send({ message: `Bad request - missing name: ${!name} and/or address: ${!email} and/or password: ${!password}` })
      return res.status(400).send((br('003', 'Missing signup data')))
    }
  
    if (!name.length || name.length > 100) {
      logger.send({ message: `Bad request - out of bounds name length. Length: ${name.length} - likely a bot or attacker` })
      return res.status(400).send((br('021', 'Wrong name')))
    }
  
    if (!email.length || email.length > 100) {
      logger.send({ message: `Bad request - out of bounds email length. Length: ${email.length} - likely a bot or attacker` })
      return res.status(400).send((br('019', 'Wrong email')))
    }
  
    if (!password.length || password.length > 100) {
      logger.send({ message: `Bad request - out of bounds password length. Length: ${password.length} - likely a bot or attacker` })
      return res.status(400).send((br('020', 'Wrong password')))
    }
  
    if (!validEmail(email)) {
      logger.send({ message: `Invalid email address was use to sign up: ${email} - likely a bot or attacker` })
      return res.status(403).send('015 -- Stop right there criminal scum!')
    }
  
    if (isEmailBurner(email)) {
      logger.send({ message: `One time email address was used to sign up: ${email}` })
      return res.status(400).send('016 -- Burner email address detected')
    }
  
    const passwordTestResult = validPassword(password)
    if (passwordTestResult?.errors?.length) {
      logger.send({ message: `Invalid password was use to sign up: ${password} - likely a bot or attacker` })
      return res.status(403).send('015 -- Stop right there criminal scum!')
    }
    
    try {
      user = await serverClient.query(q.Get(q.Match(q.Index('user_by_email'), email)))
  
      if (user?.data?.failedEmailDelivery) {
        logger.send({ message: `Retrying to register an user for: ${email} that already failed email delivery - ref: ${user.ref}` })
        try {
          await sendSignUpConfirmation(email, name, user.data.confirmLink)
          logger.send({ message: `Confirm email successfully sent to: ${email}, name: ${name} on a retry` })
          return res.status(200).send('SUCCESS')
        } catch (error) {
          logger.send({ message: `Error while sending signup confirmation email to: ${email} - ${name}`, error })
          return res.status(500).send(`012 -- Failed to send confirm email to: ${email}`)
        }
      }
      logger.send({ message: `Tried to re-register email address: ${email}` })
      return res.status(422).send('011 -- The email address is already in use')
    } catch (error) {
      // The error type shows if the email is not existing yet
      if (error && error.name === 'NotFound') {
        const appEnvironment = process.env.VERCEL_URL
        const confirmId = uuidv4()
        const confirmLink = `${process.env.NODE_ENV === 'development' ? 'http://' : 'https://'}${appEnvironment}/api/confirm/${confirmId}?token=${process.env.EMAIL_TOKEN}`
  
        try {
          const now = Date.now()
          user = await serverClient.query(
            q.Create(q.Collection('User'), {
              credentials: { password },
              data: { email, name, status: UNCONFIRMED, confirmId, appEnvironment, registeredAt: now, confirmExpiryStart: now },
            })
          )
          logger.send({ message: `Success creating a new account for: ${email}` })
          try {
            await sendSignUpConfirmation(email, name, confirmLink)
            logger.send({ message: `Confirm email successfully sent to: ${email}, name: ${name}` })
            return res.status(200).send('SUCCESS')
          } catch (error) {
            logger.send({ message: `Error while sending signup confirmation email to: ${email} - ${name}`, error })
            try { // roll back user from DB
              await serverClient.query(
                q.Delete(user.ref)
              )
              logger.send({ message: `Removed the account from the DB belonging to the failed address: ${email} - ${name}` })
            } catch (error) {
              logger.send({ // Panic
                message: `Failed to remove the account from the DB belonging to the failed address: ${email} - ${name} - ref: ${user.ref}`,
                error
              })
              try { // try to mark the case
                await serverClient.query(
                  q.Update(
                    user.ref,
                    {
                      data: {
                        failedEmailDelivery: true
                      }
                    }
                  )
                )
              } catch (error) {
                logger.send({ // Panic for real
                  message: `Failed to mark the created account that failed email delivery for: ${email} - ${name} - ref: ${user.ref}`,
                  error
                })
              }
            } finally {
              return res.status(500).send(`012 -- Failed to send confirm email to: ${email}`)
            }
          }
        } catch (error) {
          logger.send({ message: `DB error at signup while creating the new user for: ${email}`, error })
          return res.status(500).send('013 -- Account creation failed. ' + JSON.stringify(error))
        }
      } else {
        logger.send({ message: `DB error at signup while checking if an account exists for: ${email}`, error })
        return res.status(500).send('014 -- Database error at signup. ' + JSON.stringify(error))
      }
    }
  } else if (action === 'resend') {
    if (!email) {
      logger.send({ message: `Bad request - missing address: ${!email}` })
      return res.status(400).send((br('003', 'Missing signup data')))
    }
  
    if (!email.length || email.length > 100) {
      logger.send({ message: `Bad request - out of bounds email length. Length: ${email.length} - likely a bot or attacker` })
      return res.status(400).send((br('019', 'Wrong email')))
    }
  
    if (!validEmail(email)) {
      logger.send({ message: `Invalid email address was use to sign up: ${email} - likely a bot or attacker` })
      return res.status(403).send('015 -- Stop right there criminal scum!')
    }
  
    if (isEmailBurner(email)) {
      logger.send({ message: `One time email address was used to sign up: ${email}` })
      return res.status(400).send('016 -- Burner email address detected')
    }

    logger.send({ message: `Received correct confirm resend request for: ${email}` })
    return res.end()
  }
}
