import { getLogger } from 'lib/server/logger'
import { checkRateLimit, resetRateLimit } from 'lib/server/rateLimiter'
import isAuthorized from 'lib/server/devAuthorizer'
import { getServerFingerprint } from 'lib/server/serverFingerprint'
import { handleAcceptInviteRequest } from 'lib/api/invite'

const allowedMethods = ['POST']

export default async (req, res) => {
  const sessionId = req.cookies['fcd-session-id']
  const deviceId = req.cookies['fcd-device-id']
  const logger = getLogger({ worker: 'INVITE', sessionId })
  const rateLimitConfig = {
    shortTermLimit: 2,
    longTermLimit: 4,
    shortTermTTL: 60,
    longTermTTL: 24 * 60 * 60,
    logger
  }

  if (!isAuthorized(req)) {
    logger.send({ message: `Unauthorized access attempt`, severity: 'WARNING' })
    return res.end()
  }

  if (!allowedMethods.includes(req.method)) {
    logger.send({message: `Wrong method access attempt: ${req.method}`, severity: 'ATTACK' })
    return res.end()
  }
  
  logger.config({ action: 'accept-invite' })
  
  if (!sessionId) {
    logger.send({ message: `Access attempt without sessionId`, severity: 'ATTACK' })
    return res.end()
  }

  if (!deviceId) {
    logger.send({ message: `Access attempt without deviceId`, severity: 'ATTACK' })
    return res.end()
  }

  const serverFingerPrint = getServerFingerprint(req.headers)

  const id = deviceId + serverFingerPrint

  const { allow } = await checkRateLimit({
    id,
    type: 'accept-invite',
    ...rateLimitConfig
  })

  if (!allow) {
    return res.status(400).json({ message: '027 -- Ratelimit exceeded' })
  }
  
  const { status, message } = await handleAcceptInviteRequest(req, logger)

  if (status === 200) {
    await resetRateLimit(id, 'accept-invite', logger)
  }

  return res.status(status).json({ message })
}