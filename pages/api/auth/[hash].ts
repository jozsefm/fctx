import { validateHash } from 'lib/api/general'
import { authHandler } from 'lib/api/auth'
import { checkRateLimit } from 'lib/server/rateLimiter'
import { getServerFingerprint } from 'lib/server/serverFingerprint'
import { getLogger } from 'lib/server/logger'
import withSession from 'lib/server/withSession'

const allowedMethods = ['GET']

export default withSession(async (req, res) => {
  let vr
  const logger = getLogger({ worker: 'AUTH' })

  if (!allowedMethods.includes(req.method)) {
    logger.send({ message: `Wrong method access attempt: ${req.method}`, severity: 'ATTACK' })
    return res.end()
  }

  vr = validateHash(req, logger)
  if (!vr.OK) return res.end()
  
  const { hash } = vr
  
  logger.config({
    hash
  })
  
  const serverFingerPrint = getServerFingerprint(req.headers)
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
    return res.status(status).json({ message })
  } else {
    req.session.set('session', id)
    await req.session.save()
    return res.redirect('../../signin')
  }
})
