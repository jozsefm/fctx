import { query as q } from 'faunadb'
import { serverClient } from '../../../lib/faunaClient'
import { getLogger } from '../../../lib/logger'
import { CONFIRMED, TIME_LIMIT } from '../../../constants/registrationStatus'
import { isAllowed, resetLimit } from 'lib/rateLimiter'

export default async (req, res) => {
  const confirmToken = req.query?.confirmToken
  const token = req.query?.token
  const teamId = req.query?.tid
  const logger = getLogger({ worker: 'CONFIRM' })

  if (req.method !== 'GET') {
    logger.send({message: `Wrong method access attempt: ${req.method}`, severity: 'WARNING' })
    return res.end()
  }

  // TODO no logging for these event for now - it might overwhelm the logger service
  if (!confirmToken || !token) {
    logger.send({ message: `Confirm attempt without confirmToken: ${!confirmToken} and/or token: ${!token}`, severity: 'WARNING'})
    return res.end()
  }

  if (!confirmToken.length || confirmToken.length > 36) {
    logger.send({ message: `Confirm attempt with invalid confirmToken.`, severity: 'WARNING'})
    return res.end()
  }

  if (token !== process.env.EMAIL_TOKEN) {
    logger.send({ message: `Confirm attempt with wrong token`, severity: 'WARNING'})
    return res.end()
  }

  //-------------- RATE LIMITING START -----------------

  const { allow } = await isAllowed(confirmToken, 'confirm', logger)
  
  if (!allow) {
    return res.redirect(`../../error/confirm-limit-exceeded`)
  }

  //-------------- RATE LIMITING END -------------------

  let user: any
  try {
    user = await serverClient.query(q.Get(q.Match(q.Index('user_by_confirmToken'), confirmToken)))
    const expiryStart = user.data?.confirmExpiryStart
    const now = Date.now()
    const expired = (now - expiryStart) > TIME_LIMIT
    if (expired) {
      // TODO on that page offer to resend a confirmation email
      logger.send({message: `The user: ${user?.data?.email} tried to confirm their account using an expired link with start time: ${expiryStart} - by confirmToken: ${confirmToken}`})
      return res.redirect(`../../error/confirm-expired`)
    }
    try {
      await serverClient.query(
        q.Update(
          user.ref,
          {
            data: {
              status: CONFIRMED,
              appEnvironment: null,
              confirmToken: null,
              confirmBanned: null,
              confirmExpiryStart: null,
              confirmResendNumber: null,
              confirmResendRequestDelayLevel: null
            }
          }
        )
      )
      await resetLimit(confirmToken, 'confirm', logger)
      logger.send({message: `Confirmed user: ${user?.data?.email} by confirmToken: ${confirmToken}`})
      return res.redirect('../../?action=confirmed') // TODO programmatically open the login dialog
    } catch (error) {
      logger.send({message: `FaunaDB error while updating user status to confirmed by confirmToken: ${confirmToken}` , error})
      return res.redirect('../../error/confirm-email')
    }
  } catch (error) {
    if (error && error.name === 'NotFound') {
      logger.send({message: `Attempt to confirm an account using a non-existent confirmToken: ${confirmToken}`, error})
      return res.redirect('../../error/confirm-email')
    } else {
      logger.send({message: `FaunaDB error while querying the user by confirmToken: ${confirmToken}` , error})
      return res.redirect('../../error/confirm-email')
    }
  }

  return res.end() // just to make sure it won't hang in some weird an mystical case
}