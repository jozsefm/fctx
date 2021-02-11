import { query as q } from 'faunadb'
import { serverClient } from '../../../lib/faunaClient'
import { getLogger } from '../../../lib/logger'
import { CONFIRMED, TIME_LIMIT } from '../../../constants/registrationStatus'

export default async (req, res) => {
  const confirmId = req.query?.confirmId
  const token = req.query?.token
  const logger = getLogger({ worker: 'CONFIRM' })

  if (!confirmId || !token || token !== process.env.EMAIL_TOKEN) {
    logger.send({ message: `Confirm attempt without confirmId: ${!confirmId}, token: ${!token}. Or wrong token: ${!!token}`})
    return res.end()
  }

  let user: any
  try {
    user = await serverClient.query(q.Get(q.Match(q.Index('user_by_confirmId'), confirmId)))
    const expiryStart = user.data?.confirmExpiryStart
    const now = Date.now()
    const expired = (now - expiryStart) > TIME_LIMIT
    if (expired) {
      // TODO on that page offer to resend a confirmation email to make sure it's legit pass on the current confirmId or something to prevent API abuse
      // Apologize to them if they try to open the page without the required query parameters.
      logger.send({message: `The user: ${user.data?.email} tried to confirm their account using an expired link with start time: ${expiryStart} - by confirmId: ${confirmId}`})
      return res.redirect(`../../error?type=confirmExpired?confirmId=${confirmId}?token=${token}`)
    }
    try {
      await serverClient.query(
        q.Update(
          user.ref,
          {
            data: {
              status: CONFIRMED,
              confirmExpiryStart: null,
              confirmId: null
            }
          }
        )
      )
      logger.send({message: `Confirmed user: ${user?.data?.email} by confirmId: ${confirmId}`})
      return res.redirect('../../signin?action=confirmed')
    } catch (error) {
      if (error && error.name === 'NotFound') {
        logger.send({message: `The user: ${user.data?.email} tried to confirm their account using a non-existent confirmId: ${confirmId}`, error})
        return res.redirect('../../error?type=confirmIdDoesntExist')
      } else {
        logger.send({message: `DB error while updating user status to confirmed by confirmId: ${confirmId}` , error})
        return res.redirect('../../error?type=confirmEmail')
      }
    }
  } catch (error) {
    logger.send({ message: `DB error while querying the user by confirmId: ${confirmId}`, error })
    return res.redirect('../../error?type=confirmEmail')
  }
}