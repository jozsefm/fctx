import { getLogger } from 'lib/logger'
import { handleNewsletterSubscribeRequest } from 'lib/api/newsletter/handleNewsletterSubscribeRequest'
import { handleNewsletterUnsubscribeRequest } from 'lib/api/newsletter/handleNewsletterUnsubscribeRequest'
import { handleNewsletterConfirmRequest } from 'lib/api/newsletter/handleNewsletterConfirmRequest'
import { getServerFingerprint } from 'lib/serverFingerprint'
import { checkRateLimit } from 'lib/rateLimiter'

const actionTypes = ['subscribe', 'confirmSubscribe', 'unsubscribe']
const allowedMethods = ['POST']

export default async (req, res) => {
  const action = req.query?.action as string // It can be a string[] as well per official type declaration
  const sessionId = req.cookies['fcd-session-id']
  const deviceId = req.cookies['fcd-device-id']
  const logger = getLogger({ worker: 'NEWSLETTER', sessionId })
  const rateLimitConfig = {
    shortTermLimit: 4,
    longTermLimit: 7,
    shortTermTTL: 60,
    longTermTTL: 24 * 60 * 60,
    logger
  }

  if (!allowedMethods.includes(req.method)) {
    await logger.send({message: `Wrong method access attempt: ${req.method}`, severity: 'ATTACK' })
    return res.end()
  }

  if (!action) {
    await logger.send({message: `Access attempt without action`, severity: 'ATTACK' })
    return res.end()
  }

  if (!actionTypes.includes(action)) {
    await logger.send({ message: `Bad request - wrong action: ${action.slice(0, 30)}`, severity: 'ATTACK' })
    return res.status(400).json({message: 'Wrong action'})
  }

  logger.config({action})

  const serverFingerPrint = getServerFingerprint(req.headers)

  if (action === 'subscribe') {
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
      type: 'subscribe',
      ...rateLimitConfig
    })
  
    if (!allow) {
      return res.status(400).json({ message: '027 -- Ratelimit exceeded' })
    }
    
    const { status, message } = await handleNewsletterSubscribeRequest(req, logger)
    return res.status(status).json({ message })
  }

  if (action === 'confirmSubscribe') {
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
      type: 'confirmSubscribe',
      ...rateLimitConfig
    })
  
    if (!allow) {
      return res.status(400).json({ message: '027 -- Ratelimit exceeded' })
    }
    
    const { status, message } = await handleNewsletterConfirmRequest(req, logger)
    return res.status(status).json({ message })
  }

  if (action === 'unsubscribe') {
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
      type: 'unsubscribe',
      ...rateLimitConfig
    })
  
    if (!allow) {
      return res.status(400).json({ message: '027 -- Ratelimit exceeded' })
    }
    const { status, message } = await handleNewsletterUnsubscribeRequest(req, logger)
    return res.status(status).json({ message })
  }

  return res.end() // just to make sure it won't hang in some weird and mystical case
}
