import { NextApiRequest, NextApiResponse } from 'next'
import { Session } from 'next-iron-session'
import { getLogger } from '../../lib/logger'
import isAuthorized from '../../lib/devAuthorizer'
import br from '../../lib/badRequest'
import { qa } from '../../constants/QandA'
import withSession from '../../lib/session'
import { normalize } from '../../lib/normalizeString'

const allowedRequestTypes = ['GET', 'POST']
const actionTypes = ['SIGNUP', 'CONFIRM_RESEND', 'FORGOT_PASSWORD', 'FORGOT_TEAM', 'NEW_PASSWORD', 'ACCEPT_INVITE']
// TODO signed in users should not be asked captcha questions, so it might be unnecessary ---- RETHINK
export default withSession(async function (req: NextApiRequest & { session?: Session }, res: NextApiResponse) {
  const userId = req.session?.get('user')?.id
  const userType = userId ? 'registered' : 'anonim'
  const identity = userId || req.cookies['fcd-session-id']
  const logger = getLogger({ worker: 'CAPTCHA', identity, userType })
  
  if (!identity) {
    logger.send({ message: `Access attempt without identity`, severity: 'WARNING' })
    return res.end()
  }

  // ---------------------------------------------------------------------------------------------
  // TODO implement rate limiting using some unique identifier to prevent brute forcing the answer
  // ---------------------------------------------------------------------------------------------
  
  if (!allowedRequestTypes.includes(req.method)) {
    logger.send({ message: `Wrong method access attempt: ${req.method}`, severity: 'WARNING' })
    return res.end()
  }

  if (!isAuthorized(req)) {
    logger.send({ message: 'Unauthorized access attempt', severity: 'WARNING' })
    return res.end()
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
        logger.send({ message: `Correct answer identified.` })

        if (action === 'SIGNUP') {
          try {
            const result = await fetch(`${process.env.NODE_ENV === 'development' ? 'http://' : 'https://'}${process.env.VERCEL_URL}/api/account/signup`, {
              body: JSON.stringify({ data, userType, identity }), method: 'POST', headers: {
                'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY,
                'Cookie': `userType=${userType}; identity=${identity}`
              },
              credentials: 'include'
            })
            const message = await result.text()
            return res.status(result.status).json({ result: 'CORRECT', message })
          } catch (error) {
            logger.send({ message: `Error calling the Account API.`, error })
            return res.status(500).json({ result: 'CORRECT', message: `008 -- ${error.message}` })
          }
        } else if (action === 'CONFIRM_RESEND') { // TODO extract these two blocks to a single function
          try {
            const result = await fetch(`${process.env.NODE_ENV === 'development' ? 'http://' : 'https://'}${process.env.VERCEL_URL}/api/account/resend`, {
              body: JSON.stringify({ data, userType, identity }), method: 'POST', headers: {
                'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY,
                'Cookie': `userType=${userType}; identity=${identity}`
              },
              credentials: 'include'
            })
            const message = await result.text()
            return res.status(result.status).json({ result: 'CORRECT', message })
          } catch (error) {
            logger.send({ message: `Error calling the Account API.`, error })
            return res.status(500).json({ result: 'CORRECT', message: `008 -- ${error.message}` })
          }
          return res.status(200).json({ result: 'CORRECT' })
        } else if (action === 'FORGOT_PASSWORD') { // TODO extract these three blocks to a single function
          try {
            const result = await fetch(`${process.env.NODE_ENV === 'development' ? 'http://' : 'https://'}${process.env.VERCEL_URL}/api/account/reset`, {
              body: JSON.stringify({ data, userType, identity }), method: 'POST', headers: {
                'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY,
                'Cookie': `userType=${userType}; identity=${identity}`
              },
              credentials: 'include'
            })
            const message = await result.text()
            return res.status(result.status).json({ result: 'CORRECT', message })
          } catch (error) {
            logger.send({ message: `Error calling the Account API.`, error })
            return res.status(500).json({ result: 'CORRECT', message: `008 -- ${error.message}` })
          }
          return res.status(200).json({ result: 'CORRECT' })
        } else if (action === 'FORGOT_TEAM') { // TODO extract these three blocks to a single function
          try {
            const result = await fetch(`${process.env.NODE_ENV === 'development' ? 'http://' : 'https://'}${process.env.VERCEL_URL}/api/account/team`, {
              body: JSON.stringify({ data, userType, identity }), method: 'POST', headers: {
                'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY,
                'Cookie': `userType=${userType}; identity=${identity}`
              },
              credentials: 'include'
            })
            const message = await result.text()
            return res.status(result.status).json({ result: 'CORRECT', message })
          } catch (error) {
            logger.send({ message: `Error calling the Account API.`, error })
            return res.status(500).json({ result: 'CORRECT', message: `008 -- ${error.message}` })
          }
          return res.status(200).json({ result: 'CORRECT' })
        } else if (action === 'NEW_PASSWORD') {
          try {
            const result = await fetch(`${process.env.NODE_ENV === 'development' ? 'http://' : 'https://'}${process.env.VERCEL_URL}/api/reset`, {
              body: JSON.stringify({ data, userType, identity }), method: 'POST', headers: {
                'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY,
                'Cookie': `userType=${userType}; identity=${identity}`
              },
              credentials: 'include'
            })
            const message = await result.text()
            return res.status(result.status).json({ result: 'CORRECT', message })
          } catch (error) {
            logger.send({ message: `Error calling the Reset API.`, error })
            return res.status(500).json({ result: 'CORRECT', message: `008 -- ${error.message}` })
          }
          return res.status(200).json({ result: 'CORRECT' })
        } else if (action === 'ACCEPT_INVITE') {
          try {
            const result = await fetch(`${process.env.NODE_ENV === 'development' ? 'http://' : 'https://'}${process.env.VERCEL_URL}/api/invite`, {
              body: JSON.stringify({ data, userType, identity }), method: 'POST', headers: {
                'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY,
                'Cookie': `userType=${userType}; identity=${identity}`
              },
              credentials: 'include'
            })
            const message = await result.text()
            return res.status(result.status).json({ result: 'CORRECT', message })
          } catch (error) {
            logger.send({ message: `Error calling the Invite API.`, error })
            return res.status(500).json({ result: 'CORRECT', message: `008 -- ${error.message}` })
          }
          return res.status(200).json({ result: 'CORRECT' })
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

  return res.end() // just to make sure it won't hang in some weird an mystical case
})