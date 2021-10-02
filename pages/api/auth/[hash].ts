import { validateHash } from 'lib/api/general'
import { authHandler } from 'lib/api/auth'
import { checkRateLimit } from 'lib/server/rateLimiter'
import { getServerFingerprint } from 'lib/server/serverFingerprint'
import { getLogger } from 'lib/server/logger'
import withSession from 'lib/server/withSession'

const allowedMethods = ['GET', 'POST']

export default withSession(async (req, res) => {
  let vr
  const logger = getLogger({ worker: 'AUTH', action: 'login' })
  const serverFingerPrint = getServerFingerprint(req.headers)
  const method = req.method

  if (!allowedMethods.includes(method)) {
    logger.send({ message: `Wrong method access attempt: ${method}`, serverFingerPrint, severity: 'ATTACK' })
    return res.end()
  }

  vr = validateHash(req, logger)
  if (!vr.OK) {
    if (method === 'GET') {
      return res.redirect('../../invalid')
    } else if (method === 'POST') {
      return res.status(vr.status).json({ message: vr.message})
    }
  }
  
  const { hash } = vr
  
  logger.config({
    hash,
    method
  })
  
  const rateLimitConfig = {
    shortTermLimit: 50,
    longTermLimit: 300,
    shortTermTTL: 60,
    longTermTTL: 24 * 60 * 60,
    type: 'auth',
    logger,
    id: serverFingerPrint
  }

  const { allow } = await checkRateLimit(rateLimitConfig)
  if (!allow) res.end()

  const { OK, id, status, message } = await authHandler(hash, logger)
  if (!OK) {
    if (method === 'GET') {
      return res.redirect('../../limit')
    }
    return res.status(status).json({ message })
  } else {
    try {
      req.session.set('session', id)
      await req.session.save()
    } catch (error) {
      return res.status(500).json({ message: '100 -- Failed to log in' })
    }
    logger.send({ message: 'Success'})
    if (method === 'GET') {
      return res.redirect('../../')
    }
    return res.status(200).json({ message: 'OK' })
  }
})
