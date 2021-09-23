import { validateRequest } from 'lib/api/general'
import { deleteSession } from 'lib/db/deleteSession'
import { checkRateLimit } from 'lib/server/rateLimiter'
import withSession from 'lib/server/withSession'

const allowedMethods = ['POST']

export default withSession(async (req, res) => {
  let vr
  vr = validateRequest({ req, allowedMethods, worker: 'LOGOUT' })
  if (!vr.OK) {
    const { end, status, message } = vr
    if (end) {
      return res.end()
    }
    return res.status(status).json({ message })
  }

  const { id, logger } = vr

  const rateLimitConfig = {
    shortTermLimit: 50,
    longTermLimit: 300,
    shortTermTTL: 60,
    longTermTTL: 24 * 60 * 60,
    type: 'logout',
    logger,
    id
  }

  const { allow } = await checkRateLimit(rateLimitConfig)
  if (!allow) res.end()

  const sessionId = req.session?.get('session')
    
  if (!sessionId) {
    logger.send({ message: `Attempt to log out without session data`, severity: 'WARNING' })
    return res.status(200).json({ message: 'logout' })
  }
    
  await deleteSession({ sessionId })
  try {
    req.session.destroy()
  } catch (error) {
    logger.send({ message: `Failed to destroy iron-session`, severity: 'FATAL', error })
    return res.status(500).json({ message: 'NOK' })
  }
  logger.send({ message: 'Success' })
  return res.status(200).json({ message: 'logout' })

})
