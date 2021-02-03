import { NextApiRequest, NextApiResponse } from 'next'
import { Session } from 'next-iron-session'
import { getLogger } from '../../lib/logger'
import isAuthorized from '../../lib/devAuthorizer'
import br from '../../lib/badRequest'
import { qa } from '../../constants/QandA'
import withSession from '../../lib/session'

const allowedRequestTypes = ['GET', 'POST']
const actionTypes = ['SIGNUP']
export default withSession(async function (req: NextApiRequest & { session?: Session }, res: NextApiResponse) {
  const userId = req.session?.get('user')?.id
  const userType = userId ? 'registered' : 'anonim'
  const identity = userId || req.cookies['anonim-identity']
  const logger = getLogger({ worker: 'CAPTCHA', identity, userType })
  
  if (!identity) {
    await logger.send({ message: `Access attempt without identity` })
    return res.status(403).send('015 -- Stop right there criminal scum!')
  }
  
  if (!allowedRequestTypes.includes(req.method)) {
    await logger.send({ message: `Wrong method access attempt: ${req.method}` })
    return res.status(405).send('001 -- Method Not Allowed')
  }

  if (!isAuthorized(req)) {
    await logger.send({ message: 'Unauthorized access attempt' })
    return res.status(403).send('002 -- Unauthorized')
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
      const { number, answer, action, data } = JSON.parse(req.body)
  
      if (typeof number === 'undefined' || typeof answer === 'undefined') {
        await logger.send({ message: 'Bad req - missing parameters' })
        return res.status(400).json({ message: br('003', 'Missing parameters') })
      }

      if (typeof action !== 'undefined' && !actionTypes.includes(action)) {
        await logger.send({ message: 'Bad req - wrong action' })
        return res.status(400).json({ message: br('004', 'Wrong action') })
      }

      if (typeof action !== 'undefined' && typeof data === 'undefined') {
        await logger.send({ message: 'Bad req - missing action data' })
        return res.status(400).json({ message: br('005', 'Missing action data') })
      }

      if (typeof number !== 'undefined' && (number < 0 || number >= qa.length)) {
        await logger.send({ message: 'Bad req - out of bounds question number' })
        return res.status(400).json({ message: br('006', 'Wrong question') })
      }

      const question = qa[number]

      if (question && question[3] === answer) {
        await logger.send({ message: `Correct answer identified for question: ${number} as: ${answer} - Action: ${action}` })

        if (action === 'SIGNUP') {
          const { email, password } = data

          if (!email || !password) {
            await logger.send({ message: `Bad req - missing signup data - Action: ${action}` })
            return res.status(400).json({ message: br('007', 'Missing signup data') })
          }
          try {
            const result = await fetch(`${process.env.NODE_ENV === 'development' ? 'http://' : 'https://'}${process.env.VERCEL_URL}/api/signup`, {
              body: JSON.stringify({
                number, answer, action, data, userType, identity
              }), method: 'POST', headers: {
                'x-dev-authorized': 'f60827dc-3043-4b13-9276-e19101c914c7',
                'Cookie': `userType=${userType}; identity=${identity}`
              },
              credentials: 'include'
            })
            const message = await result.text()
            return res.status(result.status).json({ result: 'CORRECT', message })

          } catch (error) {

            await logger.send({ message: `Error calling the Signup API.`, error })
            return res.status(500).json({ result: 'CORRECT', message: `008 -- ${error.message}` })
          }
        } else {
          return res.status(400).json({ message: br('009', 'Unknown action') })
        }
      } else {
        await logger.send({ message: `Wrong answer for question: ${number} as: ${answer} - Action: ${action}` })
        return res.status(200).json({ result: 'WRONG' })
      }
    } catch (error) {
      await logger.send({ message: `Failed to parse req JSON for answer check`, error })
      return res.status(500).json({ message: `010 -- ${error.message}` })
    }
  }
})