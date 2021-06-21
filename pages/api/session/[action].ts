import { query as q } from 'faunadb'
import { isEmailBurner } from 'burner-email-providers'
import withSession from "lib/session"
import { faunaGetOrgByOrgId, faunaGetSessionsByRef, faunaGetTeamByTeamId, serverClient, sessionClient } from 'lib/faunaDb'
import { BLOCKED, CONFIRMED, INVITED, UNCONFIRMED } from 'constants/registrationStatus'
import br from 'lib/badRequest'
import { isValidByProEmailValidator } from 'lib/emailValidator'
import { validPassword } from 'lib/passwordValidator'
import { dynamoGetUser } from 'lib/dynamoDb'
import { isAllowed, resetLimit } from 'lib/rateLimiter'
import { normalize } from 'lib/normalizeString'
import { DEFAULT_GROUP_ID, DEFAULT_GROUP_NAME, USER_TYPES } from 'constants/generic'
import { generalRequestHandler } from 'lib/api/general'

const actionTypes = ['login', 'logout']
const allowedMethods = ['POST', 'GET']

export default withSession(async (req, res) => {
  let email, password, teamHandler, orgHandler, dynaUser, user: any = {}
  const { end, status, message, action, logger } = generalRequestHandler({
    req,
    actionTypes,
    allowedMethods,
    worker: 'SESSION'
  })

  if (end) {
    return res.end()
  }

  if (status) {
    return res.status(status).json({ message })
  }

  if (action === 'login') {
    let data: any

    try {
      data = JSON.parse(req.body)
    } catch (error) {
      await logger.send({ message: 'Bad request - malformed session data', error, severity: 'WARNING' })
      return res.status(400).json({ message: br('018', 'Malformed session data') })
    }

    if (!data) {
      await logger.send({ message: `Bad request - missing the data parameter`, severity: 'WARNING' })
      return res.status(400).json({ message: br('003', 'Missing parameters') })
    }

    email = data.email
    password = data.password
    teamHandler = data.teamHandler
    orgHandler = data.orgHandler
    
    if (!email) {
      await logger.send({ message: `Bad request - missing address: ${!email}`, severity: 'WARNING' })
      return res.end()
    }
  
    if (!email.length || email.length > 100) {
      await logger.send({ message: `Bad request - out of bounds email length. Length: ${email.length}. First 30 chars: ${email.slice(0, 30)} - likely a bot or attacker`, severity: 'WARNING' })
      return res.end()
    }
  
    if (!isValidByProEmailValidator(email)) {
      await logger.send({ message: `Invalid email address was used: ${email} - likely a bot or attacker`, severity: 'WARNING' })
      return res.end()
    }
  
    if (isEmailBurner(email)) {
      await logger.send({ message: `One time email address was used: ${email}`, severity: 'WARNING' })
      return res.end()
    }
    
    logger.config({
      email: email
    })

    //-------------- RATE LIMITING START -----------------

    const rateLimitStatus = await isAllowed(email, 'login', logger)
    let remaining, period

    if (!rateLimitStatus.allow) {
      const result: { message: string; period?: string; } = { message: '027 -- Ratelimit exceeded' }
      if (rateLimitStatus.period) {
        result.period = rateLimitStatus.period
      }
      return res.status(400).json(result)
    }

    remaining = rateLimitStatus.remaining
    period = rateLimitStatus.period

    const loginLimits = remaining ? { remaining, period } : null

    //-------------- RATE LIMITING END -------------------
  
    if (!password.length || password.length > 100) {
      await logger.send({ message: `Bad request - out of bounds password length. Length: ${password.length}. - likely a bot or attacker`, severity: 'WARNING' })
      return res.status(400).json({ message: br('020', 'Malformed password'), ...loginLimits })
    }
  
    const passwordTestResult = validPassword(password)
    if (passwordTestResult?.errors?.length) {
      await logger.send({ message: `Invalid password was used, hopefully a typo`, severity: 'WARNING' })
      return res.status(400).json({ message: br('020', 'Malformed password'), ...loginLimits })
    }

    if (typeof teamHandler !== 'undefined' && (typeof teamHandler !== 'string' || teamHandler.length > 100 || teamHandler !== normalize(teamHandler))) {
      await logger.send({ message: `Invalid teamHandler was used, hopefully a typo`, severity: 'WARNING' })
      return res.status(400).json({ message: br('039', 'Malformed teamHandler'), ...loginLimits })
    }

    if (typeof orgHandler !== 'undefined' && (typeof orgHandler !== 'string' || orgHandler.length > 100 || orgHandler !== normalize(orgHandler))) {
      await logger.send({ message: `Invalid orgHandler was used, hopefully a typo`, severity: 'WARNING' })
      return res.status(400).json({ message: br('039', 'Malformed orgHandler'), ...loginLimits })
    }

    orgHandler = orgHandler || DEFAULT_GROUP_NAME
    teamHandler = teamHandler || DEFAULT_GROUP_NAME

    const groupId = orgHandler + '/' + teamHandler
    const isInOrg = groupId !== DEFAULT_GROUP_ID
    const isInTeam = teamHandler !== DEFAULT_GROUP_NAME

    if (isInOrg) {
      logger.config({
        accountType: USER_TYPES.TEAM,
        teamHandler,
        orgHandler
      })
    } else {
      logger.config({
        accountType: USER_TYPES.PERSONAL
      })
    }

    try {
      dynaUser = await dynamoGetUser(email, groupId)
      if (!dynaUser.Item) {
        await logger.send({ message: `Tried to use an unregistered email address` })
        return res.status(400).json({ message: `023 -- Failed to log in`, ...loginLimits })
      }
    } catch (error) {
      await logger.send({ message: `DynamoDB error while checking if an account exists`, error })
      return res.status(500).json({ message: `022 -- Database error while logging in`, ...loginLimits })
    }
  
    let loginRes: { secret: string, instance: string }
  
    try {
      user = await serverClient.query(q.Get(q.Match(q.Index('user_by_email'), dynaUser.Item.accountId.S)))
      if (user.data?.status === UNCONFIRMED) {
        let result
        try {
          result = await fetch(`https://${process.env.PADDLE_DEV ? 'sandbox-' : ''}checkout.paddle.com/api/1.0/order?checkout_id=${dynaUser.Item.checkoutId.S}`, {
           method: 'GET'
          })
        } catch (error) {
          await logger.send({ message: `Failed to fetch checkout data from Paddle`, error })
          return res.status(500).json({ message: `022 -- Database error while logging in`, ...loginLimits })
        }

        let response
        try {
          response = await result.json()
        } catch (error) {
          await logger.send({ message: `Failed to parse checkout data from Paddle`, error })
          return res.status(500).json({ message: `022 -- Database error while logging in`, ...loginLimits })
        }

        if (response?.order?.customer?.email === dynaUser.Item.email.S) {
          try {
            await serverClient.query(
              q.Update(
                user.ref,
                {
                  data: {
                    status: CONFIRMED,
                    confirmToken: null
                  }
                }
              )
            )
            user.data.status = CONFIRMED // to work around my last check
            await logger.send({ message: `Validated user at login time` })
          } catch (error) {
            await logger.send({ message: `Error while updating user status to confirmed`, error, db: 'fauna' })
            return res.status(500).json({ message: `022 -- Database error while logging in`, ...loginLimits })
          }
        } else {
          return res.status(400).json({ message: `023 -- Failed to log in`, ...loginLimits })
        }
      }

      if (user.data?.status === INVITED) {
        await logger.send({ message: `Tried to use an invited account before accepting the invitation` })
        return res.status(400).json({ message: `023 -- Failed to log in`, ...loginLimits })
      }

      if (user.data?.status === BLOCKED) {
        await logger.send({ message: `Tried to log in using a blocked account` })
        return res.status(400).json({ message: `066 -- Blocked user`, ...loginLimits })
      }

      if (user.data?.status !== CONFIRMED) {
        await logger.send({ message: `I missed adding a new registration status check to the login process`, severity: 'FATAL' })
        return res.status(400).json({ message: `023 -- Failed to log in`, ...loginLimits })
      }

      let sessions: any = await faunaGetSessionsByRef(user.ref)
      if (sessions?.data?.length >= 4) {
        await logger.send({ message: `Tried to log in to the account from more than 4 devices.` })
        return res.status(400).json({ message: `023 -- Failed to log in`, ...loginLimits })
      }

      // TODO create a session tracking table with login times and user id-s to do statistics and update it here
      loginRes = await serverClient.query(
        q.Login(user.ref, {
          password,
          ttl: q.TimeAdd(q.Now(), 15, 'day') // 15 because that's the defailt iron-session ttl
        })
      )
    } catch (error) {
      if (error.name === 'BadRequest' && error.message === 'authentication failed') {
        await logger.send({ message: `Attempt to log in to account with a wrong password` })
        return res.status(400).json({ message: `023 -- Failed to log in`, ...loginLimits })
      } else {
        await logger.send({ message: `FaunaDB error while trying to log in the user`, error })
        return res.status(500).json({ message: `022 -- Database error while logging in`, ...loginLimits })
      }
    }
  
    if (!loginRes.secret) {
      await logger.send({ message: `No secret returned from FaunaDB while logging in the user` })
      return res.status(400).json({ message: `024 -- I don't understand yet`, ...loginLimits })
    } else {
      const isTeam = isInTeam && Boolean(Object.keys(user.data.teams).length)
      // @ts-ignore
      const isTeamAdmin = isInOrg && (user.data.isOrgAdmin || Object.values(user.data.teams)[0].admin)
      // https://docs.fauna.com/fauna/current/api/fql/functions/login?lang=javascript
      // needed to later authorize and look up the logged in user from the DB
      const sessionUser: {
        secret: string;
        ref: string;
        accountId: string;
        type: 'personal' | 'team';
        userEmail: string;
        newEmail: string | null;
        name: string;
        orgData?: {
          orgId?: string;
          isOrgAdmin?: boolean;
          orgDisplayName?: string;
          orgHandler?: string;
        }
        teamData?: {
          teamId?: string[];
          isTeamAdmin?: boolean;
          teamDisplayName?: string;
          teamHandler?: string;
        }
      } = {
        secret: loginRes.secret,
        ref: loginRes.instance,
        type: isInOrg ? 'team' : 'personal',
        accountId: dynaUser.Item.accountId.S,
        userEmail: email,
        newEmail: dynaUser.Item.newEmail?.S || null,
        name: dynaUser.Item.name.S,
      }

      if (isTeam) {
        let dbTeam
        try {
          dbTeam = await faunaGetTeamByTeamId(Object.keys(user.data.teams)[0])
        } catch (error) {
          if (error && error.name === 'NotFound') {
            await logger.send({ message: `The team was not found in the database`, severity: 'FATAL' })
            return res.status(400).json({ message: `052 -- Non existing team` })
          } else {
            await logger.send({ message: `FaunaDB error while querying a team`, error })
            return res.status(500).json({ message: `051 -- Database error while getting the team data` })
          }
        }

        sessionUser.teamData = {
          isTeamAdmin,
          teamId: dbTeam.data.teamId,
          teamHandler: dbTeam.data.teamHandler,
          teamDisplayName: dbTeam.data.teamDisplayName
        }
      }

      if (isInOrg) {
        let dbOrg
        try {
          dbOrg = await faunaGetOrgByOrgId(user.data.orgId)
        } catch (error) {
          if (error && error.name === 'NotFound') {
            await logger.send({ message: `The organization was not found in the database`, db: 'fauna', severity: 'FATAL' })
            return res.status(400).json({ message: `053 -- Non existing organization` })
          } else {
            await logger.send({ message: `Error while querying an organization`, db: 'fauna', error })
            return res.status(500).json({ message: `054 -- Database error while getting the organization data` })
          }
        }

        sessionUser.orgData = {
          isOrgAdmin: user.data.isOrgAdmin,
          orgId: dbOrg.data.orgId,
          orgHandler: dbOrg.data.orgHandler,
          orgDisplayName: dbOrg.data.orgDisplayName
        }
      }

      req.session.set("user", sessionUser)
      await req.session.save()
      await resetLimit(email, 'login', logger)
      await logger.send({ message: `Success`, email })
      return res.status(200).json({
        message: 'LOGGEDIN',
        accountId: dynaUser.Item.accountId.S,
        name: dynaUser.Item.name.S,
        isOrgAdmin: user.data.isOrgAdmin,
        isTeamAdmin,
        type: sessionUser.type
      })
    }
  } else if (action === 'logout') {
    user = req.session?.get('user')
    
    if (!user) {
      await logger.send({ message: `Attempt to log out without user in the session data`, severity: 'WARNING' })
      return res.status(200).end()
    }
    
    let id
    if (user) {
      id = user.ref['@ref']?.id
      if (!id || !user.secret) {
        await logger.send({ message: `Attempt to log out a user without valid data`, severity: 'WARNING' })
        return res.status(200).end()
      }
    }

    //-------------- RATE LIMITING START -----------------

    const { allow } = await isAllowed(id, 'logout', logger)

    if (!allow) {
      return res.status(400).send('027 -- Ratelimit exceeded')
    }

    //-------------- RATE LIMITING END -------------------

    try {
      // TODO create a session tracking table with login times and user id-s to do statistics and update it here
      await sessionClient(user.secret).query(q.Logout(false))
      req.session.destroy()
      await resetLimit(email, 'logout', logger)
      await logger.send({ message: `Success`, refId: id })
      return res.status(200).send('LOGGEDOUT')
    } catch (error) {
      await logger.send({ message: `FaunaDB error while trying to log out a user`, accountId: id, error })
      return res.status(500).send(`022 -- Database error while logging out`)
    }
  }

  return res.end() // just to make sure it won't hang in some weird and mystical case
})
