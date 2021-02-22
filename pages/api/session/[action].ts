import { query as q } from 'faunadb'
import { v4 as uuidv4 } from 'uuid'
import { isEmailBurner } from 'burner-email-providers'
import withSession from "../../../lib/session"
import isAuthorized from '../../../lib/devAuthorizer'
import { getLogger } from '../../../lib/logger'
import { serverClient, sessionClient } from '../../../lib/faunaClient'
import { UNCONFIRMED } from '../../../constants/registrationStatus'
import { sendSignUpConfirmation } from '../../../lib/sendEmail'
import br from '../../../lib/badRequest'
import { validEmail } from '../../../lib/emailValidator'
import { validPassword } from '../../../lib/passwordValidator'

const actionTypes = ['login', 'logout']
const allowedMethods = ['POST', 'GET']

export default withSession(async (req, res) => {
  const action = req.query?.action as string // It can be a string[] as well per official type declaration
  const userId = req.session?.get('user')?.id
  const userType = userId ? 'registered' : 'anonim'
  const identity = userId || req.cookies['fcd-session-id']
  const logger = getLogger({ worker: 'SESSION', userType, identity, action })
  let email, password, user: any = {}

  if (!allowedMethods.includes(req.method)) {
    logger.send({message: `Wrong method access attempt: ${req.method}` })
    return res.end()
  }

  if (!action) {
    logger.send({message: `Access attempt without action` })
    return res.end()
  }

  if (!actionTypes.includes(action)) {
    logger.send({ message: `Bad request - wrong action: ${action.slice(0, 30)}` })
    return res.status(400).send(br('004', 'Wrong action'))
  }

  if (!isAuthorized(req)) {
    logger.send({ message: `Unauthorized access attempt` })
    return res.end()
  }

  if (!identity || !userType) {
    logger.send({ message: `Access attempt without identity` })
    return res.end()
  }

  let data: any

  try {
    data = JSON.parse(req.body)
  } catch (error) {
    logger.send({ message: 'Bad request - malformed session data', error })
    return res.status(400).send(br('018', 'Malformed session data'))
  }

  if (!data) {
    logger.send({message: `Bad request - missing the data parameter` })
    return res.status(400).send(br('003', 'Missing parameters'))
  }

  email = data.email
  password = data.password

  if (action === 'login') {
    if (!email) {
      logger.send({ message: `Bad request - missing address: ${!email}` })
      return res.end()
    }
  
    if (!email.length || email.length > 100) {
      logger.send({ message: `Bad request - out of bounds email length. Length: ${email.length}. First 30 chars: ${email.slice(0, 30)} - likely a bot or attacker` })
      return res.end()
    }
  
    if (!validEmail(email)) {
      logger.send({ message: `Invalid email address was used: ${email} - likely a bot or attacker` })
      return res.end()
    }
  
    if (isEmailBurner(email)) {
      logger.send({ message: `One time email address was used: ${email}` })
      return res.end()
    }
  
    if (!password.length || password.length > 100) {
      logger.send({ message: `Bad request - out of bounds password length. Length: ${password.length}. First 30 chars: ${password.slice(0, 30)} - likely a bot or attacker` })
      return res.status(400).send((br('020', 'Wrong password')))
    }
  
    const passwordTestResult = validPassword(password)
    if (passwordTestResult?.errors?.length) {
      logger.send({ message: `Invalid password was used: ${password} - hopefully a typo` })
      return res.status(400).send((br('020', 'Wrong password')))
    }
  
    let loginRes: { secret: string, instance: string }
  
    try {
      loginRes = await serverClient.query(
        q.Login(q.Match(q.Index('user_by_email'), email), {
          password,
        })
      )
    } catch (error) {
      // This error type shows that no record with this email is existing yet
      if (error && error.name === 'NotFound') {
        logger.send({ message: `Tried to use an unregistered email address: ${email}` })
        return res.status(400).send(`023 -- Failed to log in`)
      } else {
        logger.send({ message: `DB error while trying to log in the user for: ${email}`, error })
        return res.status(500).send(`022 -- Database error while logging in`)
      }
    }
  
    if (!loginRes.secret) {
      logger.send({ message: `No secret found while logging in the user: ${email}` })
      return res.status(400).send(`024 -- I don't understand yet`)
    } else {
      // https://docs.fauna.com/fauna/current/api/fql/functions/login?lang=javascript
      // needed to later look up the logged in user from the DB
      const user = { isLoggedIn: true, secret: loginRes.secret, ref: loginRes.instance }
      req.session.set("user", user)
      await req.session.save()
      logger.send({ message: `User: ${email} logged in` })
      return res.status(200).send('Logged in')
    }
  } else if (action === 'logout') {
    if (!user?.secret) {
      // Already logged out.
      return res.status(200).end()
    }
    try {
      await sessionClient(user.secret).query(q.Logout(false))

      req.session.destroy()
      logger.send({ message: `User: ${email} logged out` })
      return res.status(200).send('Logged out')
    } catch (error) {
      logger.send({ message: `DB error while trying to log out the user for: ${email}`, error })
      return res.status(500).send(`022 -- Database error while logging out`)
    }
  }
})
