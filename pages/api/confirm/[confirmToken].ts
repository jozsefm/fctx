import { query as q } from 'faunadb'
import { serverClient } from '../../../lib/faunaClient'
import { getLogger } from '../../../lib/logger'
import { CONFIRMED, TIME_LIMIT } from '../../../constants/registrationStatus'
import { isAllowed } from 'lib/rateLimiter'

export default async (req, res) => {
  const confirmToken = req.query?.confirmToken
  const token = req.query?.token
  const logger = getLogger({ worker: 'CONFIRM' })

  // TODO no logging for these event for now - it might overwhelm the logger service
  if (!confirmToken || !token) {
    // logger.send({ message: `Confirm attempt without confirmToken: ${!confirmToken} and/or token: ${!token}`, severity: 'WARNING'})
    return res.end()
  }

  if (!confirmToken.length || confirmToken.length > 36) {
    // logger.send({ message: `Confirm attempt with invalid confirmToken. First 30 characters: ${confirmToken.slice(0, 30)}`, severity: 'WARNING'})
    return res.end()
  }

  if (token !== process.env.EMAIL_TOKEN) {
    // logger.send({ message: `Confirm attempt with wrong token`, severity: 'WARNING'})
    return res.end()
  }

  //-------------- RATE LIMITING START -----------------

  const rateLimitStatus = await isAllowed(confirmToken, 'confirm', logger)
  console.log('allowed: ', rateLimitStatus)

  if (!rateLimitStatus.allow) {
    return res.end()
  }

  //-------------- RATE LIMITING END -------------------

  let user: any
  try {
    user = await serverClient.query(q.Get(q.Match(q.Index('user_by_confirmToken'), confirmToken)))
    const expiryStart = user.data?.confirmExpiryStart
    const now = Date.now()
    const expired = (now - expiryStart) > TIME_LIMIT
    if (expired) {
      // TODO on that page offer to resend a confirmation email to make sure it's legit pass on the current confirmToken or something to prevent API abuse
      // Apologize to them if they try to open the page without the required query parameters.
      logger.send({message: `The user: ${user?.data?.email} tried to confirm their account using an expired link with start time: ${expiryStart} - by confirmToken: ${confirmToken}`})
      return res.redirect(`../../error/confirmExpired?confirmToken=${confirmToken}?token=${token}`)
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
      logger.send({message: `Confirmed user: ${user?.data?.email} by confirmToken: ${confirmToken}`})
      return res.redirect('../../signin?action=confirmed')
    } catch (error) {
      logger.send({message: `FaunaDB error while updating user status to confirmed by confirmToken: ${confirmToken}` , error})
      return res.redirect('../../error/confirmEmail')
    }
  } catch (error) {
    if (error && error.name === 'NotFound') {
      logger.send({message: `Attempt to confirm an account using a non-existent confirmToken: ${confirmToken}`, error})
      return res.redirect('../../error/confirmIdDoesntExist')
    } else {
      logger.send({message: `FaunaDB error while querying the user by confirmToken: ${confirmToken}` , error})
      return res.redirect('../../error/confirmEmail')
    }
  }
}