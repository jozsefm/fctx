import { NextApiRequest, NextApiResponse } from 'next'
import { Session } from 'next-iron-session'
import { getLogger } from '../../lib/server/logger'
import isAuthorized from '../../lib/server/devAuthorizer'
import br from '../../lib/server/badRequest'
import { qa } from '../../constants/QandA'
import { normalize } from '../../lib/normalizeString'
import { checkRateLimit } from 'lib/server/rateLimiter'
import { getServerFingerprint } from 'lib/server/serverFingerprint'

const allowedRequestTypes = ['GET', 'POST']
const actionTypes = ['FORGOT_PASSWORD', 'FORGOT_TEAM', 'NEW_PASSWORD', 'ACCEPT_INVITE']


export default async function (req: NextApiRequest & { session?: Session }, res: NextApiResponse) {
  const userType = 'anonim'
  const sessionId = req.cookies['fcd-session-id']
  const deviceId = req.cookies['fcd-device-id']
  const logger = getLogger({ worker: 'CAPTCHA', sessionId, userType })
  const rateLimitConfig = {
    shortTermLimit: 10,
    longTermLimit: 20,
    shortTermTTL: 60,
    longTermTTL: 24 * 60 * 60,
    logger
  }
  
  if (!sessionId) {
    logger.send({ message: `Access attempt without sessionId`, severity: 'ATTACK' })
    return { end: true }
  }

  if (!deviceId) {
    logger.send({ message: `Access attempt without deviceId`, severity: 'ATTACK' })
    return res.end()
  }
  
  if (!allowedRequestTypes.includes(req.method)) {
    logger.send({ message: `Wrong method access attempt: ${req.method}`, severity: 'WARNING' })
    return res.end()
  }

  if (!isAuthorized(req)) {
    logger.send({ message: 'Unauthorized access attempt', severity: 'WARNING' })
    return res.end()
  }

  logger.config({ action: 'check-answer' })

  const serverFingerPrint = getServerFingerprint(req.headers)

  const id = deviceId + serverFingerPrint

  const { allow } = await checkRateLimit({
    id,
    type: 'captcha',
    ...rateLimitConfig
  })

  if (!allow) {
    return res.status(400).json({ message: '027 -- Ratelimit exceeded' })
  }

  if (req.method === 'GET') {
    const number = Math.floor(Math.random() * qa.length)
    return res.status(200).json({
      number,
      question: qa[number][0],
      link: qa[number][1],
      tip: qa[number][2]
    })
  } else {
    try {
      const { number, answer, action, data }: {
        number: number; answer: string; action: string; data?: {
          name?: string;
          email?: string;
          password?: string;
          token?: string;
          resetToken?: string;
      } } = JSON.parse(req.body)
  
      if (typeof action !== 'undefined' && !actionTypes.includes(action)) {
        logger.send({ message: 'Bad request - wrong action', severity: 'WARNING' })
        return res.status(400).json({ message: br('004', 'Wrong action') })
      }

      logger.config({action})

      if (typeof number === 'undefined' || typeof answer === 'undefined') {
        logger.send({ message: 'Bad request - missing parameters', severity: 'WARNING' })
        return res.status(400).json({ message: br('003', 'Missing parameters') })
      }

      if (typeof action !== 'undefined' && typeof data === 'undefined') {
        logger.send({ message: 'Bad request - missing action data', severity: 'WARNING' })
        return res.status(400).json({ message: br('005', 'Missing action data') })
      }

      if (typeof number !== 'undefined' && (number < 0 || number >= qa.length)) {
        logger.send({ message: 'Bad request - out of bounds question number', severity: 'WARNING' })
        return res.status(400).json({ message: br('006', 'Wrong question') })
      }

      if (answer.length > 30) {
        logger.send({ message: `Bad request - out of bounds answer length. Fist 30 characters: ${answer.slice(0, 30)}`, severity: 'WARNING' })
        return res.status(400).json({ message: br('017', 'Wrong answer') })
      }

      if (answer !== normalize(answer)) {
        logger.send({ message: `Answer sent was not normalized - likely a bot or attacker`, severity: 'WARNING' })
        return res.status(403).json({ message: '015 -- Stop right there criminal scum!' })
      }

      const question = qa[number]

      if (question && question[3] === answer) {
        logger.send({ message: `Correct answer ` })

        if (action === 'FORGOT_PASSWORD') { // TODO extract these three blocks to a single function
          try {
            const options: any = {
              method: 'POST',
              body: JSON.stringify({
                data, userType, sessionId
              }),
              headers: {
                'Cookie': `userType=${userType}; sessionId=${sessionId}; fcd-device-id=${deviceId};`
              },
              credentials: 'include'
            }
        
            if (process.env.NEXT_PUBLIC_DEV) {
              options.headers['x-dev-authorized'] = process.env.NEXT_PUBLIC_DEV_API_KEY
            }
        
            const result = await fetch(`${process.env.NODE_ENV === 'development' ? 'http://' : 'https://'}${process.env.VERCEL_URL}/api/account/reset`, options)
            const message = await result.text()
            return res.status(result.status).json({ result: 'CORRECT', message })
          } catch (error) {
            logger.send({ message: `Error calling the Account API.`, error })
            return res.status(500).json({ result: 'CORRECT', message: `008 -- ${error.message}` })
          }
        } else if (action === 'FORGOT_TEAM') { // TODO extract these three blocks to a single function
          try {
            const options: any = {
              method: 'POST',
              body: JSON.stringify({
                data, userType, sessionId
              }),
              headers: {
                'Cookie': `userType=${userType}; sessionId=${sessionId}; fcd-device-id=${deviceId};`
              },
              credentials: 'include'
            }
        
            if (process.env.NEXT_PUBLIC_DEV) {
              options.headers['x-dev-authorized'] = process.env.NEXT_PUBLIC_DEV_API_KEY
            }

            const result = await fetch(`${process.env.NODE_ENV === 'development' ? 'http://' : 'https://'}${process.env.VERCEL_URL}/api/account/team`, options)
            const message = await result.text()
            return res.status(result.status).json({ result: 'CORRECT', message })
          } catch (error) {
            logger.send({ message: `Error calling the Account API.`, error })
            return res.status(500).json({ result: 'CORRECT', message: `008 -- ${error.message}` })
          }
        } else if (action === 'NEW_PASSWORD') {
          try {
            const options: any = {
              method: 'POST',
              body: JSON.stringify({
                data, userType, sessionId
              }),
              headers: {
                'Cookie': `userType=${userType}; sessionId=${sessionId}; fcd-device-id=${deviceId};`
              },
              credentials: 'include'
            }
        
            if (process.env.NEXT_PUBLIC_DEV) {
              options.headers['x-dev-authorized'] = process.env.NEXT_PUBLIC_DEV_API_KEY
            }

            const result = await fetch(`${process.env.NODE_ENV === 'development' ? 'http://' : 'https://'}${process.env.VERCEL_URL}/api/reset`, options)
            const message = await result.text()
            return res.status(result.status).json({ result: 'CORRECT', message })
          } catch (error) {
            logger.send({ message: `Error calling the Reset API.`, error })
            return res.status(500).json({ result: 'CORRECT', message: `008 -- ${error.message}` })
          }
        } else {
          logger.send({ message: `Correct answer was sent with an unknown action` })
          return res.status(400).json({ message: br('009', 'Unknown action') })
        }
      } else {
        logger.send({ message: `Wrong answer for question: ${number} as: ${answer}` })
        return res.status(200).json({ result: 'WRONG' })
      }
    } catch (error) {
      logger.send({ message: `Failed to parse req JSON for answer check`, error })
      return res.status(500).json({ message: `010 -- ${error.message}` })
    }
  }
  return res.end() // just to make sure it won't hang in some weird and mystical case
}