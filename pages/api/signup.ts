import { NextApiRequest, NextApiResponse } from 'next'
import isAuthorized from '../../lib/devAuthorizer'
import { sendLog } from '../../lib/logger'
import { query as q } from 'faunadb'
import { serverClient } from '../../lib/faunaClient'
import { v4 as uuidv4 } from 'uuid'
import { UNCONFIRMED } from '../../constants/registrationStatus'
import { sendSignUpConfirmation } from '../../lib/sendEmail'
import br from '../../lib/badRequest'

export default async (req: NextApiRequest, res: NextApiResponse) => {

  if (req.method !== 'POST') {
    await sendLog({worker: 'SIGNUP', message: `Wrong method access attempt: ${req.method}`, type: 'event'})
    return res.status(405).send('001 -- Method Not Allowed')
  }

  if (!isAuthorized(req)) {
    await sendLog({ worker: 'SIGNUP', message: `Unauthorized access attempt`, type: 'event' })
    return res.status(403).send('002 -- Unauthorized')
  }

  let email, name, password, user = {}
  try {
    const { data } = JSON.parse(req.body)

    if (!data) {
      await sendLog({worker: 'SIGNUP', message: `Bad req - missing the data parameter`, type: 'event'})
      return res.status(400).send(br('003', 'Missing parameters'))
    }

    email = data.email
    name = data.name || 'Test Person'
    password = data.password

    if (!email || !password) {
      await sendLog({worker: 'SIGNUP', message: `Bad req - missing address: ${email} and/or password: ${password}`, type: 'event'})
      res.status(400).send((br('003', 'Missing parameters')))
    }

    user = await serverClient.query(q.Get(q.Match(q.Index('user_by_email'), email)))
    await sendLog({worker: 'SIGNUP', message: `Tried to re-register email address: ${email}`, type: 'event'})

    // TODO handle this case.
    return res.status(200).send('011 -- The email address is already in use')
  } catch (error) {
    // The error type shows if the email is not existing yet, it once was changed already.
    // console.log(JSON.stringify(Object.keys(error)))

    if (error && error.name === 'NotFound') {
      // console.log(`User with email ${email} is not yet registered`)
      const appEnvironment = process.env.VERCEL_URL
      const confirmId = uuidv4()
      const confirmLink = `${process.env.NODE_ENV === 'development' ? 'http://' : 'https://'}${appEnvironment}/api/confirm?id=${confirmId}`

      try {
        user = await serverClient.query(
          q.Create(q.Collection('User'), {
            credentials: { password },
            data: { email, status: UNCONFIRMED, confirmId, appEnvironment, registeredAt: Date.now()},
          })
        )
        await sendLog({worker: 'SIGNUP', message: `Success creating a new account for: ${email}`, type: 'event'})
        try {
          await sendSignUpConfirmation(email, name, confirmLink)
          await sendLog({worker: 'SIGNUP', message: `Confirm email successfully sent to: ${email}, name: ${name}`, type: 'event'})
          return res.status(200).send('SUCCESS')
        } catch (error) {
          await sendLog({worker: 'SIGNUP', message: `Error while sending signup confirmation email to: ${email} - ${name}`, type: 'event', error})
          // TODO roll back user from DB
          try {
            // Remove user
          } catch (error) {
            // Panic
          }
          return res.status(500).send(`012 -- Failed to send confirm email to: ${email}`)
        }
      } catch (error) {
        await sendLog({ worker: 'SIGNUP', message: `Failed to create a new account for: ${email}`, type: 'event', error })
        return res.status(500).send('013 -- Account creation failed' + JSON.stringify(error))
      }
    } else {
      await sendLog({ worker: 'SIGNUP', message: `DB error at signup while checking if an account exists for: ${email}`, type: 'event', error })
      return res.status(500).send('014 -- Database error at signup' + JSON.stringify(error))
    }
  }
}