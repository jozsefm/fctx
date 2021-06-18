import { query as q } from 'faunadb'
import { serverClient } from '../../../lib/faunaDb'
import { getLogger } from '../../../lib/logger'
import { CONFIRMED, TIME_LIMIT } from '../../../constants/registrationStatus'
import { isAllowed, resetLimit } from 'lib/rateLimiter'

export default async (req, res) => {
  const confirmToken = req.query?.confirmToken
  const emailToken = req.query?.token
  const logger = getLogger({ worker: 'CONFIRM' })

  if (req.method !== 'GET') {
    await logger.send({message: `Wrong method access attempt: ${req.method}`, severity: 'ATTACK' })
    return res.end()
  }

  if (!confirmToken || !emailToken) {
    await logger.send({ message: `Confirm attempt without confirmToken: ${!confirmToken} and/or emailToken: ${!emailToken}`, severity: 'ATTACK'})
    return res.end()
  }

  if (!confirmToken.length || confirmToken.length > 36) {
    await logger.send({ message: `Confirm attempt with invalid confirmToken.`, severity: 'ATTACK'})
    return res.end()
  }

  logger.config({
    confirmToken
  })

  if (emailToken !== process.env.EMAIL_TOKEN) {
    await logger.send({ message: `Confirm attempt with wrong emailToken`, severity: 'ATTACK'})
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
    user = await serverClient.query(q.Get(q.Match(q.Index('user_by_confirmToken'))))
    const expiryStart = user.data?.confirmExpiryStart
    const now = Date.now()
    const expired = (now - expiryStart) > TIME_LIMIT
    if (expired) {
      // TODO on that page offer to resend a confirmation email
      await logger.send({message: `The user: ${user?.data?.email} tried to confirm their account using an expired link`, expiryStart})
      return res.redirect(`../../error/confirm-expired`)
    }
    try {
      await serverClient.query(
        q.Update(
          user.ref,
          {
            data: {
              status: CONFIRMED,
              confirmedAt: Date.now(),
              appEnvironment: null,
              confirmToken: null,
              confirmExpiryStart: null
            }
          }
        )
      )
      await resetLimit(confirmToken, 'confirm', logger)
      await logger.send({message: `Confirmed user: ${user?.data?.email}`})
      return res.redirect(`../../?action=confirm`) // TODO programmatically open the login dialog
    } catch (error) {
      await logger.send({message: `Error while updating user status to confirmed`, error, db: 'fauna'})
      return res.redirect('../../error/confirm-email')
    }
  } catch (error) {
    if (error && error.name === 'NotFound') {
      await logger.send({message: `Attempt to confirm an account using a non-existent confirmToken`, error, db: 'fauna'})
      return res.redirect('../../error/confirm-email')
    } else {
      await logger.send({message: `Error while querying the user`, error, db: 'fauna'})
      return res.redirect('../../error/confirm-email')
    }
  }

  return res.end() // just to make sure it won't hang in some weird and mystical case
}