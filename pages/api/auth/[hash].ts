import { NextApiRequest, NextApiResponse } from 'next'
import { validateHash } from 'lib/api/general'
import { authHandler } from 'lib/api/auth'
import { checkRateLimit } from 'lib/rateLimiter'
import { getServerFingerprint } from 'lib/serverFingerprint'
import { getLogger } from 'lib/logger'

const allowedMethods = ['GET']

export default async (req: NextApiRequest, res: NextApiResponse) => {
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
  
  const { OK, status, message } = await authHandler(hash, logger)
  if (!OK) {
    return res.status(status).json({ message })
  } else {
    return res.redirect('../../')
  }

}
