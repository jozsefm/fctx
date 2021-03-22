import { query as q } from 'faunadb'
import { serverClient } from '../../../lib/faunaClient'
import { getLogger } from '../../../lib/logger'
import { CONFIRMED, TIME_LIMIT } from '../../../constants/registrationStatus'
import { isAllowed } from 'lib/rateLimiter'

export default async (req, res) => {
  const resetToken = req.query?.resetToken
  const token = req.query?.token
  const logger = getLogger({ worker: 'RESET' })

  // TODO no logging for these event for now - it might overwhelm the logger service
  if (!resetToken || !token) {
    // logger.send({ message: `Reset password attempt without resetToken: ${!resetToken} and/or token: ${!token}`, severity: 'WARNING'})
    return res.end()
  }

  if (!resetToken.length || resetToken.length > 36) {
    // logger.send({ message: `Reset password attempt with invalid resetToken. First 30 characters: ${resetToken.slice(0, 30)}`, severity: 'WARNING'})
    return res.end()
  }

  if (token !== process.env.EMAIL_TOKEN) {
    // logger.send({ message: `Reset password attempt with wrong token`, severity: 'WARNING'})
    return res.end()
  }

  //-------------- RATE LIMITING START -----------------

  const { allow } = await isAllowed(resetToken, 'reset', logger)
  // console.log('allowed: ', allow)

  if (!allow) {
    return res.redirect(`../../error/reset-limit-exceeded`)
  }

  //-------------- RATE LIMITING END -------------------

  let user: any
  try {
    user = await serverClient.query(q.Get(q.Match(q.Index('user_by_resetToken'), resetToken)))
    const expiryStart = user.data?.resetExpiryStart
    const now = Date.now()
    const expired = (now - expiryStart) > TIME_LIMIT
    if (expired) {
      // TODO on that page offer to resend a confirmation email to make sure it's legit pass on the current resetToken or something to prevent API abuse
      // Apologize to them if they try to open the page without the required query parameters.
      logger.send({message: `The user: ${user?.data?.email} tried to reset their password using an expired link with start time: ${expiryStart} - by resetToken: ${resetToken}`})
      return res.redirect(`../../error/password-reset-expired?resetToken=${resetToken}?token=${token}`)
    }
    try {
      // TODO implement the flow to create a new password
      await serverClient.query(
        q.Update(
          user.ref,
          {
            data: {
              appEnvironment: null,
              resetToken: null,
              resetExpiryStart: null
            }
          }
        )
      )
      logger.send({message: `Password reset for user: ${user?.data?.email} by resetToken: ${resetToken}`})
      return res.redirect('../../signin?action=passwordReset')
    } catch (error) {
      logger.send({message: `FaunaDB error while updating password reset status by resetToken: ${resetToken}` , error})
      return res.redirect('../../error/password-reset')
    }
  } catch (error) {
    if (error && error.name === 'NotFound') {
      logger.send({message: `Attempt to reset password for an account using a non-existent resetToken: ${resetToken}`, error})
      return res.redirect('../../error/reset-token-doesnt-exist')
    } else {
      logger.send({message: `FaunaDB error while querying the user by resetToken: ${resetToken}` , error})
      return res.redirect('../../error/password-reset')
    }
  }
}