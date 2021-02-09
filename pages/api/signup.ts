import { NextApiRequest, NextApiResponse } from 'next'
import isAuthorized from '../../lib/devAuthorizer'
import { getLogger } from '../../lib/logger'
import { query as q } from 'faunadb'
import { serverClient } from '../../lib/faunaClient'
import { v4 as uuidv4 } from 'uuid'
import { UNCONFIRMED } from '../../constants/registrationStatus'
import { sendSignUpConfirmation } from '../../lib/sendEmail'
import br from '../../lib/badRequest'

export default async (req: NextApiRequest, res: NextApiResponse) => {
  let email, name, password, user: any = {}
  const userType = req.cookies['userType']
  const identity = req.cookies['identity']
  const logger = getLogger({ worker: 'SIGNUP', userType, identity })

  if (req.method !== 'POST') {
    logger.send({message: `Wrong method access attempt: ${req.method}` })
    return res.status(405).send('001 -- Method Not Allowed')
  }

  if (!isAuthorized(req)) {
    logger.send({ message: `Unauthorized access attempt` })
    return res.status(403).send('002 -- Unauthorized')
  }

  if (!identity || !userType) {
    logger.send({ message: `Access attempt without identity` })
    return res.status(403).send('015 -- Stop right there criminal scum!')
  }

  let data: any

  try {
    data = JSON.parse(req.body).data
  } catch (error) {
    logger.send({ message: 'Bad request - malformed action data', error })
    return res.status(400).send(br('018', 'Malformed action data'))
  }

  if (!data) {
    logger.send({message: `Bad request - missing the data parameter` })
    return res.status(400).send(br('003', 'Missing parameters'))
  }

  console.log(data)

  email = data.email
  name = data.name || 'Test Person'
  password = data.password

  if (!email || !password) {
    logger.send({message: `Bad request - missing address: ${!email} and/or password: ${!password}` })
    return res.status(400).send((br('003', 'Missing parameters')))
  }
  
  try {
    user = await serverClient.query(q.Get(q.Match(q.Index('user_by_email'), email)))

    if (user?.data?.failedEmailDelivery) {
      logger.send({message: `Retrying to register an user for: ${email} that already failed email delivery - ref: ${user.ref}` })
      try {
        await sendSignUpConfirmation(email, name, user.data.confirmLink)
        logger.send({message: `Confirm email successfully sent to: ${email}, name: ${name} on a retry` })
        return res.status(200).send('SUCCESS')
      } catch (error) {
        logger.send({message: `Error while sending signup confirmation email to: ${email} - ${name}` , error})
        return res.status(500).send(`012 -- Failed to send confirm email to: ${email}`)
      }
    }
    logger.send({message: `Tried to re-register email address: ${email}` })
    return res.status(422).send('011 -- The email address is already in use')
  } catch (error) {
    // The error type shows if the email is not existing yet
    if (error && error.name === 'NotFound') {
      const appEnvironment = process.env.VERCEL_URL
      const confirmId = uuidv4()
      const confirmLink = `${process.env.NODE_ENV === 'development' ? 'http://' : 'https://'}${appEnvironment}/api/confirm/${confirmId}`

      try {
        user = await serverClient.query(
          q.Create(q.Collection('User'), {
            credentials: { password },
            data: { email, status: UNCONFIRMED, confirmId, appEnvironment, registeredAt: Date.now()},
          })
        )
        logger.send({message: `Success creating a new account for: ${email}` })
        try {
          await sendSignUpConfirmation(email, name, confirmLink)
          logger.send({message: `Confirm email successfully sent to: ${email}, name: ${name}` })
          return res.status(200).send('SUCCESS')
        } catch (error) {
          logger.send({message: `Error while sending signup confirmation email to: ${email} - ${name}` , error})
          try { // roll back user from DB
            await serverClient.query(
              q.Delete(user.ref)
            )
            logger.send({ message: `Removed the account from the DB belonging to the failed address: ${email} - ${name}` })
          } catch (error) {
            logger.send({ // Panic
              message: `Failed to remove the account from the DB belonging to the failed address: ${email} - ${name} - ref: ${user.ref}`,
              error
            })
            try { // try to mark the case
              await serverClient.query(
                q.Update(
                  user.ref,
                  {
                    data: {
                      failedEmailDelivery: true
                    }
                  }
                )
              )
            } catch (error) {
              logger.send({ // Panic for real
                message: `Failed to mark the created account that failed email delivery for: ${email} - ${name} - ref: ${user.ref}`,
                error
              })
            }
          } finally {
            return res.status(500).send(`012 -- Failed to send confirm email to: ${email}`)
          }
        }
      } catch (error) {
        logger.send({ message: `DB error at signup while creating the new user for: ${email}` , error })
        return res.status(500).send('013 -- Account creation failed. ' + JSON.stringify(error))
      }
    } else {
      logger.send({ message: `DB error at signup while checking if an account exists for: ${email}` , error })
      return res.status(500).send('014 -- Database error at signup. ' + JSON.stringify(error))
    }
  }
}
