import { NextApiRequest, NextApiResponse } from 'next'
import { sendLog } from '../../lib/logger'
import isAuthorized from '../../lib/devAuthorizer'
import br from '../../lib/badRequest'
import { qa } from '../../constants/QandA'

const allowedRequestTypes = ['GET', 'POST']
const actionTypes = ['SIGNUP']
export default async function (req: NextApiRequest, res: NextApiResponse) {
  if (!allowedRequestTypes.includes(req.method)) {
    await sendLog({ worker: 'CAPTCHA', message: `Wrong method access attempt: ${req.method}`, type: 'event' })
    return res.status(405).send('001 -- Method Not Allowed')
  }

  if (!isAuthorized(req)) {
    await sendLog({worker: 'CAPTCHA', message: 'Unauthorized access attempt', type: 'event'})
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
        await sendLog({worker: 'CAPTCHA', message: 'Bad req - missing parameters', type: 'event'})
        return res.status(400).json({ message: br('003', 'Missing parameters') })
      }

      if (typeof action !== 'undefined' && !actionTypes.includes(action)) {
        await sendLog({ worker: 'CAPTCHA', message: 'Bad req - wrong action', type: 'event' })
        return res.status(400).json({ message: br('004', 'Wrong action') })
      }

      if (typeof action !== 'undefined' && typeof data === 'undefined') {
        await sendLog({ worker: 'CAPTCHA', message: 'Bad req - missing action data', type: 'event' })
        return res.status(400).json({ message: br('005', 'Missing action data') })
      }

      if (typeof number !== 'undefined' && (number < 0 || number >= qa.length)) {
        await sendLog({ worker: 'CAPTCHA', message: 'Bad req - out of bounds question number', type: 'event' })
        return res.status(400).json({ message: br('006', 'Wrong question') })
      }

      const question = qa[number]

      if (question && question[3] === answer) {
        await sendLog({worker: 'CAPTCHA', message: `Correct answer identified for question: ${number} as: ${answer} - Action: ${action}`, type: 'event'})

        if (action === 'SIGNUP') {
          const { email, password } = data

          if (!email || !password) {
            await sendLog({worker: 'CAPTCHA', message: `Bad req - missing signup data - Action: ${action}`, type: 'event'})
            return res.status(400).json({ message: br('007', 'Missing signup data') })
          }
          try {
            const result = await fetch(`${process.env.NODE_ENV === 'development' ? 'http://' : 'https://'}${process.env.VERCEL_URL}/api/signup`, { body: JSON.stringify({
              number, answer, action, data
            }), method: 'POST', headers: {
              'x-dev-authorized': 'f60827dc-3043-4b13-9276-e19101c914c7'
              }
            })
            const message = await result.text()
            return res.status(result.status).json({ result: 'CORRECT', message })

          } catch (error) {

            await sendLog({worker: 'CAPTCHA', message: `Error calling the Signup API.`, type: 'event', error})
            return res.status(500).json({ result: 'CORRECT', message: `008 -- ${error.message}` })
          }
        } else {
          return res.status(400).json({ message: br('009', 'Unknown action') })
        }
      } else {
        await sendLog({worker: 'CAPTCHA', message: `Wrong answer for question: ${number} as: ${answer} - Action: ${action}`, type: 'event'})
        return res.status(200).json({ result: 'WRONG' })
      }
    } catch (error) {
      await sendLog({ worker: 'CAPTCHA', message: `Failed to parse req JSON for answer check`, type: 'event', error })
      return res.status(500).json({ message: `010 -- ${error.message}` })
    }
  }
}