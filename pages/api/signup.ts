import { query as q } from 'faunadb'
import { serverClient } from '../../lib/faunaClient'
import withSession from "../../lib/session";
import { v4 as uuidv4 } from 'uuid';
import { UNCONFIRMED } from '../../constants/registrationStatus';
import { sendSignUpConfirmation } from '../../lib/sendEmail';

export default withSession( async (req, res) => {
  const { email, password, repeatPassword } = await req.body

  try {
    if (!email || !password) {
      throw new Error('Email and password must be provided.')
    }
    console.log(`email: ${email} trying to create user.`)

    let user

    try {
      user = await serverClient.query(q.Get(q.Match(q.Index('user_by_email'), email)))
      console.log(`User with email ${email} is already registered`)
      // TODO handleg this case.
    } catch (error) {

      if (error?.requestResult?.statusCode == 404) {
        console.log(`User with email ${email} is not yet registered`)
        const appEnvironment = process.env.VERCEL_URL
        const confirmId = uuidv4()
        const confirmLink = `https://${appEnvironment}/api/auth?confirm=${confirmId}`

        try {
          user = await serverClient.query(
            q.Create(q.Collection('User'), {
              credentials: { password },
              data: { email, status: UNCONFIRMED, confirmId, appEnvironment, registeredAt: Date.now()},
            })
          )

          await sendSignUpConfirmation(email, 'Jake', confirmLink)

        } catch (error) {
          console.error('Fauna error at signup while creating unconfirmed user account: ', error)
          throw error
        }
      } else {
        console.log('Fauna error at signup while checking for existing account: ', error)
        throw error
      }
    }
/* 
    try {
      user = await serverClient.query(
        q.Create(q.Collection('User'), {
          credentials: { password },
          data: { email },
        })
      )
    } catch (error) {
      console.error('Fauna create user error:', error)
      throw new Error('User already exists.')
    }

    if (!user.ref) {
      throw new Error('No ref present in create query response.')
    }

    const loginRes: { secret: string } = await serverClient.query(
      q.Login(user.ref, {
        password,
      })
    )

    if (!loginRes.secret) {
      throw new Error('No secret present in login query response.')
    }

    const newUser = { isLoggedIn: true, secret: loginRes.secret };
    req.session.set("user", newUser);
    await req.session.save(); */
    res.json(user);
  } catch (error) {
    res.status(400).send(error.message)
  }
})