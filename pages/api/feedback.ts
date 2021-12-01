import { getLogger } from 'lib/server/logger'
import { checkRateLimit } from 'lib/server/rateLimiter'
import isAuthorized from 'lib/server/devAuthorizer'
import { getServerFingerprint } from 'lib/server/serverFingerprint'
import { handleRatingFeedbackRequest } from 'lib/api/feedback'
import withSession from 'lib/server/withSession'

const allowedMethods = ['POST']

export default withSession(async (req, res) => {
  const sessionId = req.cookies['fcd-session-id']
  const deviceId = req.cookies['fcd-device-id'] || ''
  const dbSession = req.session?.get('session')
  const userType = dbSession ? 'registered' : 'anonim'
  const serverFingerPrint = getServerFingerprint(req.headers)
  const logConfig = { worker: 'FEEDBACK', sessionId, userType, serverFingerPrint, action: 'feedback-rating' }

  const logger = getLogger(logConfig)
  const rateLimitConfig = {
    shortTermLimit: 10,
    longTermLimit: 50,
    shortTermTTL: 60,
    longTermTTL: 24 * 60 * 60,
    logger
  }

  if (!isAuthorized(req)) {
    await logger.send({ message: `Unauthorized access attempt`, severity: 'WARNING' })
    return res.end()
  }

  if (!allowedMethods.includes(req.method)) {
    await logger.send({message: `Wrong method access attempt: ${req.method}`, severity: 'ATTACK' })
    return res.end()
  }
  
  if (!sessionId) {
    await logger.send({ message: `Access attempt without sessionId`, severity: 'ATTACK' })
    return res.end()
  }

  if (!deviceId) {
    await logger.send({ message: `Access attempt without deviceId`, severity: 'ATTACK' })
    return res.end()
  }

  const id = deviceId + serverFingerPrint

  const { allow } = await checkRateLimit({
    id,
    type: 'feedback',
    ...rateLimitConfig
  })

  if (!allow) {
    return res.status(400).json({ message: '027 -- Ratelimit exceeded' })
  }
  
  const { error } = await handleRatingFeedbackRequest(req, logger)

  return res.status(error ? 500 : 200).end()
})