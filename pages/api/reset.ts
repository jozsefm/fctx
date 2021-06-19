import { query as q } from 'faunadb'
import { serverClient } from 'lib/faunaDb'
import { getLogger } from 'lib/logger'
import { TIME_LIMIT } from 'constants/registrationStatus'
import { isAllowed, resetLimit } from 'lib/rateLimiter'
import isAuthorized from 'lib/devAuthorizer'
import br from 'lib/badRequest'
import { validPassword } from 'lib/passwordValidator'
import { dbQueryUserByAccountId } from 'lib/dynamoDb'
import { sendPasswordUpdateNotification } from 'lib/sendEmail'

export default async (req, res) => {
  const userType = req.cookies['userType']
  const sessionId = req.cookies['sessionId']
  const logger = getLogger({ worker: 'RESET' })

  if (req.method !== 'POST') {
    await logger.send({message: `Wrong method access attempt: ${req.method}`, severity: 'ATTACK' })
    return res.end()
  }

  if (!isAuthorized(req)) {
    await logger.send({ message: `Unauthorized access attempt`, severity: 'ATTACK' })
    return res.end()
  }

  if (!sessionId || !userType) {
    await logger.send({ message: `Access attempt without sessionId: ${Boolean(sessionId)} and/or userType: ${Boolean(userType)}`, severity: 'ATTACK' })
    return res.end()
  }

  let data: any

  try {
    data = JSON.parse(req.body).data
  } catch (error) {
    await logger.send({ message: 'Bad request - malformed action data', error, severity: 'ATTACK' })
    return res.status(400).send(br('018', 'Malformed action data'))
  }

  if (!data) {
    await logger.send({message: `Bad request - missing the data parameter`, severity: 'ATTACK' })
    return res.status(400).send(br('003', 'Missing parameters'))
  }

  const resetToken = data.resetToken
  const token = data.token
  const password = data.password

  // TODO no logging for these event for now - it might overwhelm the logger service
  if (!resetToken || !token) {
    await logger.send({ message: `Reset password attempt without resetToken: ${!resetToken} and/or token: ${!token}`, severity: 'ATTACK'})
    return res.end()
  }

  if (!resetToken.length || resetToken.length > 36) {
    await logger.send({ message: `Reset password attempt with invalid resetToken. First 36 characters: ${resetToken.slice(0, 36)}`, severity: 'ATTACK'})
    return res.end()
  }

  if (token !== process.env.EMAIL_TOKEN) {
    await logger.send({ message: `Reset password attempt with wrong token`, severity: 'ATTACK'})
    return res.end()
  }

  //-------------- RATE LIMITING START -----------------

  const { allow } = await isAllowed(resetToken, 'reset', logger)

  if (!allow) {
    return res.status(400).send('027 -- Ratelimit exceeded')
  }

  //-------------- RATE LIMITING END -------------------

  if (!password.length || password.length > 100) {
    await logger.send({ message: `Bad request - out of bounds password length. Length: ${password.length} - likely a bot or attacker`, severity: 'WARNING' })
    return res.status(400).send((br('020', 'Wrong password')))
  }
  
  const passwordTestResult = validPassword(password)
  if (passwordTestResult?.errors?.length) {
    await logger.send({ message: `Invalid password was used - likely a bot or attacker`, severity: 'WARNING' })
    return res.status(403).send('015 -- Stop right there criminal scum!')
  }

  let user: any
  try {
    user = await serverClient.query(q.Get(q.Match(q.Index('user_by_resetToken'), resetToken)))
    const expiryStart = user.data?.resetExpiryStart
    const now = Date.now()
    const expired = (now - expiryStart) > TIME_LIMIT
    if (expired) {
      await logger.send({message: `The user: ${user?.data?.email} tried to reset their password using an expired link with start time: ${expiryStart} - by resetToken: ${resetToken}`})
      return res.status(400).send(`028 -- Reset link expired`)
    }
    try {
      let tokens: any = await serverClient.query(q.Paginate(q.Match(q.Index('tokens_by_instance'), user.ref)))
      // TODO because the session data is stored in the iron-session-cookie there's no way to invalidate the current sessions
      // with absolute safety so for this reason I need to add proper DB level authotization checking to the most critical
      // operations a user can make. Reading the material is not a big deal, deleting the account is.
      tokens?.data?.forEach(async (token) => {
        try {
          await serverClient.query(
            q.Delete(token)
          )
        } catch (error) {
          await logger.send({message: `FaunaDB error while deleting session tokens for password reset by resetToken: ${resetToken}` , error})
        }
      })

      await serverClient.query(
        q.Update(
          user.ref,
          {
            data: {
              appEnvironment: null,
              resetToken: null,
              resetExpiryStart: null
            },
            credentials: { password }
          }
        )
      )

      let dynaUser

      try {
        const collection = await dbQueryUserByAccountId(user.data.email)
        dynaUser = collection?.Items && collection.Items[0]
      } catch (error) {
        await logger.send({ message: `DynamoDB error  while checking if an account exists for: ${user.data.email}`, error })
        // In this case I let the code further execute, because even if we can't send a notification the operation was successful
      }

      if (!(dynaUser) ) {
        // this really shouldn't happen
        await logger.send({ message: `Tried to reset password for an account that's in FaunaDB but doesn't exist in DynamoDB: ${user.data.email}, resetToken: ${resetToken}`, db: 'dynamo', severity: 'FATAL' })
      } else {
        try {
          await sendPasswordUpdateNotification(dynaUser.email.S, dynaUser.name.S)
          await logger.send({message: `New password notification email sent to: ${user?.data?.email} by resetToken: ${resetToken}`})
        } catch (error) {
          await logger.send({message: `Failed to deliver new password notification email to: ${user?.data?.email} by resetToken: ${resetToken}`, error})
        }
      }

      await resetLimit(resetToken, 'reset', logger)
      await resetLimit(resetToken, 'login', logger)
      await logger.send({message: `Password reset by resetToken: ${resetToken}`, email: dynaUser.email.S})
      return res.status(200).end()
    } catch (error) {
      await logger.send({message: `FaunaDB error while updating password reset status by resetToken: ${resetToken}` , error})
      return res.status(500).send('029 -- DB error while updating status')
    }
  } catch (error) {
    if (error && error.name === 'NotFound') {
      await logger.send({message: `Attempt to reset password for an account using a non-existent resetToken: ${resetToken}`, error})
      return res.status(400).send('030 -- Incorrect token')
    } else {
      await logger.send({message: `FaunaDB error while querying the user by resetToken: ${resetToken}` , error})
      return res.status(500).send('029 -- DB error while updating status')
    }
  }

  return res.end() // just to make sure it won't hang in some weird and mystical case
}