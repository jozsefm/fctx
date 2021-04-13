import { NextApiRequest, NextApiResponse } from 'next'
import { query as q } from 'faunadb'
import { v4 as uuidv4 } from 'uuid'
import { isEmailBurner } from 'burner-email-providers'
import isAuthorized from '../../../lib/devAuthorizer'
import { getLogger } from '../../../lib/logger'
import { serverClient } from '../../../lib/faunaClient'
import { CONFIRMED, UNCONFIRMED } from '../../../constants/registrationStatus'
import { sendSignUpConfirmation, sendPasswordReset, sendTeamReminder } from '../../../lib/sendEmail'
import br from '../../../lib/badRequest'
import { validEmail } from '../../../lib/emailValidator'
import { validPassword } from '../../../lib/passwordValidator'
import { dbGetPersonalUser, dbGetTeamUser, dbSignup, dbDeleteUser, dbDeleteTeam, dbGetTeamByEmail } from 'lib/db'
import { MAX_REQUESTS, requestLevelLimitMap } from 'constants/rateLimiting'
import { isAllowed, resetLimit } from 'lib/rateLimiter'
import { normalize } from 'lib/normalizeString'
import { DEFAULT_TEAM_PLACEHOLDER, USER_TYPES } from 'constants/generic'

const actionTypes = ['signup', 'resend', 'reset', 'team']
const accountTypes = ['personal', 'team']

export default async (req: NextApiRequest, res: NextApiResponse) => {
  const action = req.query?.action as string // It can be a string[] as well per official type declaration
  let email, name, password, accountType, teamDisplayName, members, isMember, teamName, dynaUser, user: any = {}
  const userType = req.cookies['userType']
  const identity = req.cookies['identity']
  // TODO check userType and identity are valid befor setting them
  const logger = getLogger({ worker: 'ACCOUNT', userType, identity })

  if (req.method !== 'POST') {
    logger.send({message: `Wrong method access attempt: ${req.method}`, severity: 'WARNING' })
    return res.end()
  }

  if (!action) {
    logger.send({message: `Access attempt without action`, severity: 'WARNING' })
    return res.end()
  }

  if (!actionTypes.includes(action)) {
    logger.send({ message: `Bad request - wrong action. First 30 characters: ${action.slice(0, 30)}`, severity: 'WARNING' })
    return res.status(400).send(br('004', 'Wrong action'))
  }

  logger.config({action})

  if (!isAuthorized(req)) {
    logger.send({ message: `Unauthorized access attempt`, severity: 'WARNING' })
    return res.end()
  }

  if (!identity || !userType) {
    logger.send({ message: `Access attempt without identity`, severity: 'WARNING' })
    return res.end()
  }

  let data: any

  try {
    data = JSON.parse(req.body).data
  } catch (error) {
    logger.send({ message: 'Bad request - malformed action data', error, severity: 'WARNING' })
    return res.status(400).send(br('018', 'Malformed action data'))
  }

  if (!data) {
    logger.send({message: `Bad request - missing the data parameter`, severity: 'WARNING' })
    return res.status(400).send(br('003', 'Missing parameters'))
  }

  email = data.email
  name = data.name
  password = data.password
  accountType = data.accountType
  teamDisplayName = data.teamDisplayName
  members = data.members
  isMember = data.isMember
  teamName = data.teamName

  if (action === 'signup') {
    if (!name || !email || !password || !accountType) {
      logger.send({ message: `Bad request - missing name: ${!name} and/or address: ${!email} and/or password: ${!password}`, severity: 'WARNING' })
      return res.status(400).send((br('003', 'Missing signup data')))
    }
    
    if (!email.length || email.length > 100) {
      logger.send({ message: `Bad request - out of bounds email length. Length: ${email.length}. First 30 chars: ${email.slice(0, 30)} - likely a bot or attacker`, severity: 'WARNING' })
      return res.status(400).send((br('019', 'Wrong email')))
    }
    
    if (!validEmail(email)) {
      logger.send({ message: `Invalid email address was use to sign up: ${email} - likely a bot or attacker`, severity: 'WARNING' })
      return res.status(403).send('015 -- Stop right there criminal scum!')
    }
    
    if (isEmailBurner(email)) {
      logger.send({ message: `One time email address was used to sign up: ${email}`, severity: 'WARNING' })
      return res.status(400).send('016 -- Burner email address detected')
    }
    
    //-------------- RATE LIMITING START -----------------
    
    const rateLimitStatus = await isAllowed(email, 'signup', logger)
    
    if (!rateLimitStatus.allow) {
      return res.status(400).send('027 -- Ratelimit exceeded')
    }
    
    //-------------- RATE LIMITING END -------------------
    
    if (!name.length || name.length > 100) {
      logger.send({ message: `Bad request - out of bounds name length. Length: ${name.length}. First 30 chars: ${name.slice(0, 30)} - likely a bot or attacker`, severity: 'WARNING' })
      return res.status(400).send((br('021', 'Wrong name')))
    }

    if (!accountTypes.includes(accountType)) {
      logger.send({ message: `Bad request - invalid account type. First 30 chars: ${accountType.slice(0, 30)} - likely a bot or attacker`, severity: 'WARNING' })
      return res.status(400).send((br('033', 'Wrong accountType')))
    }

    if (!password.length || password.length > 100) {
      logger.send({ message: `Bad request - out of bounds password length. Length: ${password.length} - likely a bot or attacker`, severity: 'WARNING' })
      return res.status(400).send((br('020', 'Wrong password')))
    }
    
    const passwordTestResult = validPassword(password)
    if (passwordTestResult?.errors?.length) {
      logger.send({ message: `Invalid password was used - likely a bot or attacker`, severity: 'WARNING' })
      return res.status(403).send('015 -- Stop right there criminal scum!')
    }

    if (accountType === USER_TYPES.PERSONAL) {
      if (members || teamDisplayName || typeof isMember !== 'undefined') {
        logger.send({ message: `Bad request - team data sent with personal account type - likely a bot or attacker`, severity: 'WARNING' })
        return res.status(400).send((br('034', 'Wrong request')))
      }
      logger.config({
        accountType: USER_TYPES.PERSONAL
      })
    }

    if (accountType === USER_TYPES.TEAM) {
      if (!members || typeof members !== 'number' || members < 3 || members > 50000) {
        logger.send({ message: `Bad request - invalid mebmers number - likely a bot or attacker`, severity: 'WARNING' })
        return res.status(400).send((br('036', 'Wrong request')))
      }

      if (!teamDisplayName || typeof teamDisplayName !== 'string' || teamDisplayName.length > 100) {
        logger.send({ message: `Bad request - invalid team name - likely a bot or attacker`, severity: 'WARNING' })
        return res.status(400).send((br('037', 'Wrong request')))
      }

      if (typeof isMember === 'undefined') {
        logger.send({ message: `Bad request - isMember parameter missing - likely a bot or attacker`, severity: 'WARNING' })
        return res.status(400).send((br('038', 'Wrong request')))
      }
      logger.config({
        accountType: USER_TYPES.TEAM
      })
    }

    teamName = (teamDisplayName && normalize(teamDisplayName))
    
    try {
      if (accountType === USER_TYPES.PERSONAL) {
        dynaUser = await dbGetPersonalUser(email)
      } else {
        dynaUser = await dbGetTeamUser(email)
      }
      if (dynaUser.Item) {
        logger.send({ message: `Tried to re-register ${isTeam(teamName) ? 'team' : 'personal'} account with email address: ${email}` })
        return res.status(422).send(`${teamName ? '038' : '011'} -- The email address is already in use`)
      }
    } catch (error) {
      logger.send({ message: `DynamoDB error  while checking if an account exists for: ${email}`, error })
      return res.status(500).send('014 -- Database error at signup.')
    }

    let userId, teamId

    try {
      const [uId, tId] = await dbSignup(email, name, teamDisplayName, teamName, isMember, members)
      userId = uId
      teamId = tId
      logger.send({ message: `Success creating the DynamoDB record(s) of the new account for: ${email}${isTeam(teamName) ? ` in team: ${teamName} as admin` : '' }` })
    } catch (error) {
      logger.send({ message: `DynamoDB error while creating the new user for: ${email}${isTeam(teamName) ? ` in team: ${teamName} as admin` : '' }`, error })
      return res.status(500).send('014 -- Database error at signup.')
    }

    const { appEnvironment, id: confirmToken, link: confirmLink } = getEmailStuff('confirm', teamId)
    const now = Date.now()

    try {
      const userParams = {
        credentials: { password },
        data: {
          status: UNCONFIRMED,
          email: userId,
          confirmToken,
          confirmExpiryStart: now,
          appEnvironment
        },
      }

      user = await serverClient.query(
        q.Create(q.Collection('User'), userParams)
      )

      logger.send({ message: `Success creating the FaunaDB records of the new account for: ${email}${isTeam(teamName) ? ` in team: ${teamName} as admin` : ''}` })
    } catch (error) {
  
      logger.send({ message: `FaunaDB error while creating the new user for: ${email}${isTeam(teamName) ? ` in team: ${teamName} as admin` : ''}`, error })
      // roll back user from DBs
      try {
        await dbDeleteUser(email, teamName)
        logger.send({ message: `Removed the account from DynamoDB belonging to the address that failed FaunaDB creation: ${email} - ${name}${isTeam(teamName) ? ` - admin of team: ${teamName}` : ''}` })
      } catch (error) {
        logger.send({ // Panic
          message: `Failed to remove the account from DynamoDB belonging to the address that failed FaunaDB creation: ${email} - ${name}${isTeam(teamName) ? ` - admin of team: ${teamName}` : ''}`,
          error,
          severity: 'FATAL'
        })
      }
      if (teamId) {
        try {
          await dbDeleteTeam(teamId)
          logger.send({ message: `Removed the team from DynamoDB belonging to the address that failed FaunaDB creation: ${email} - ${name}${isTeam(teamName) ? ` - admin of team: ${teamName}` : ''}` })
        } catch (error) {
          logger.send({ // Panic
            message: `Failed to remove the team from DynamoDB belonging to the address that failed FaunaDB creation: ${email} - ${name}${isTeam(teamName) ? ` - admin of team: ${teamName}` : ''}`,
            error,
            severity: 'FATAL'
          })
        }
      }
      return res.status(500).send('014 -- Database error at signup.')
    }
    
    try {
      await sendSignUpConfirmation(email, name, confirmLink, teamDisplayName, teamName)
      logger.send({ message: `Confirm email successfully sent to: ${email}, name: ${name}${isTeam(teamName) ? `, admin of team: ${teamName}` : ''}` })
      return res.status(200).send('SUCCESS')
    } catch (error) {
      logger.send({ message: `Error while sending signup confirmation email to: ${email} - ${name}${isTeam(teamName) ? ` - admin of team: ${teamName}` : ''}`, error })
      // roll back user from DBs
      try {
        await dbDeleteUser(email, teamName)
        logger.send({ message: `Removed the account from DynamoDB belonging to the address that failed confirm delivery: ${email} - ${name}${isTeam(teamName) ? ` - admin of team: ${teamName}` : ''}` })
      } catch (error) {
        logger.send({ // Panic
          message: `Failed to remove the account from DynamoDB belonging to the address that failed confirm delivery: ${email} - ${name}${isTeam(teamName) ? ` - admin of team: ${teamName}` : ''}`,
          error,
          severity: 'FATAL'
        })
      }

      if (teamId) {
        try {
          await dbDeleteTeam(teamId)
          logger.send({ message: `Removed the team from DynamoDB belonging to the address that failed confirm delivery: ${email} - ${name}${isTeam(teamName) ? ` - admin of team: ${teamName}` : ''}` })
        } catch (error) {
          logger.send({ // Panic
            message: `Failed to remove the team from DynamoDB belonging to the address that failed confirm delivery: ${email} - ${name}${isTeam(teamName) ? ` - admin of team: ${teamName}` : ''}`,
            error,
            severity: 'FATAL'
          })
        }
      }

      try {
        await serverClient.query(
          q.Delete(user.ref)
        )
        
        logger.send({ message: `Removed the account from FaunaDB belonging to the address that failed confirm delivery: ${email} - ${name}${isTeam(teamName) ? ` - admin of team: ${teamName}` : ''}` })
      } catch (error) {
        logger.send({ // Panic
          message: `Failed to remove the account from FaunaDB belonging to the address that failed confirm delivery: ${email} - ${name}${isTeam(teamName) ? ` - admin of team: ${teamName}` : ''}`,
          error,
          severity: 'FATAL'
        })
      }

      return res.status(500).send(`012 -- Failed to send confirm email`)
    }

    try {
      await resetLimit(email, 'signup', logger)
    } catch (error) {
      logger.send({ // Panic
        message: `Failed to reset signup limit for: ${email} - ${name}${isTeam(teamName) ? ` - admin of team: ${teamName}` : ''}`,
        error,
      })
    }
  } else if (action === 'resend') {
    // we do not give feedback to the user about the status of the operation unless a limit is breached,
    // for security reasons and they don't need to know either.
    // They will either receive a confirmation email or need to request a new one after a while.
    if (!email) {
      logger.send({ message: `Bad request - missing address: ${!email}`, severity: 'WARNING' })
      return res.end()
    }
  
    if (!email.length || email.length > 100) {
      logger.send({ message: `Bad request - out of bounds email length. Length: ${email.length}. First 30 chars: ${email.slice(0, 30)} - likely a bot or attacker`, severity: 'WARNING' })
      return res.end()
    }
  
    if (!validEmail(email)) {
      logger.send({ message: `Invalid email address was used: ${email} - likely a bot or attacker`, severity: 'WARNING' })
      return res.end()
    }
  
    if (isEmailBurner(email)) {
      logger.send({ message: `One time email address was used: ${email}`, severity: 'WARNING' })
      return res.end()
    }

    //-------------- RATE LIMITING START -----------------

    const { allow } = await isAllowed(email, 'resend', logger)

    if (!allow) {
      return res.status(400).send('027 -- Ratelimit exceeded')
    }

    //-------------- RATE LIMITING END -------------------

    if (typeof teamName !== 'undefined' && (typeof teamName !== 'string' || teamName.length > 100 || teamName !== normalize(teamName))) {
      logger.send({ message: `Invalid teamName was used, hopefully a typo`, severity: 'WARNING' })
      return res.status(400).send(br('039', 'Malformed teamName'))
    }

    let user: any
    const isInTeam = Boolean(teamName)

    try {
      if (isInTeam) {
        logger.config({
          accountType: USER_TYPES.TEAM
        })
        dynaUser = await dbGetTeamUser(email)
      } else {
        logger.config({
          accountType: USER_TYPES.PERSONAL
        })
        dynaUser = await dbGetPersonalUser(email)
      }
      if (!dynaUser.Item) {
        logger.send({ message: `Tried to use an unregistered email address: ${email}${isTeam(teamName) ? ` with team: ${teamName}` : ''}` })
        return res.end()
      }
    } catch (error) {
      logger.send({ message: `DynamoDB error while checking if an account exists for: ${email}${isTeam(teamName) ? ` with team: ${teamName}` : ''}`, error })
      return res.status(500).send('014 -- Database error at signup.')
    }

    try {
      user = await serverClient.query(q.Get(q.Match(q.Index('user_by_email'), dynaUser.Item.accountId.S)))
    } catch (error) {
        logger.send({ message: `FaunaDB error while querying the user for: ${email}${isTeam(teamName) ? ` with team: ${teamName}` : ''}`, error })
        return res.end()
    }

    if (user.data.status !== UNCONFIRMED) {
      logger.send({ message: `Requested confirmation resend to an already activated account: ${email}${isTeam(teamName) ? ` with team: ${teamName}` : ''}` })
      return res.end()
    }

    const { appEnvironment, id: confirmToken, link: confirmLink } = getEmailStuff('confirm')
    const name = dynaUser.Item.name.S
    
    try {
      // try to update the user in the db before sending an email
      // TODO: I should store the recent resend attempts and block on too many requests 
      await serverClient.query(
        q.Update(
          user.ref,
          {
            data: {
              confirmToken,
              confirmExpiryStart: Date.now(),
              appEnvironment
            }
          }
        )
      )
      try {
        await sendSignUpConfirmation(email, name, confirmLink, dynaUser.Item.teamDisplayName?.S, teamName)
        logger.send({ message: `Confirm email successfully resent to: ${email}, name: ${name}${isTeam(teamName) ? `, team: ${teamName}` : ''}` })
      } catch (error) {
        logger.send({ message: `Error while resending signup confirmation email to: ${email}, name: ${name}${isTeam(teamName) ? `, team: ${teamName}` : ''}`, error })
      }
    } catch (error) {
      logger.send({
        message: `Failed to update the confirmation resend data of the user: ${email}, name: ${name}${isTeam(teamName) ? `, team: ${teamName}` : ''}`,
        error
      })
    } finally {
      return res.end()
    }
  } else if (action === 'reset') {
    if (!email) {
      logger.send({ message: `Bad request - missing address: ${!email}`, severity: 'WARNING' })
      return res.end()
    }
  
    if (!email.length || email.length > 100) {
      logger.send({ message: `Bad request - out of bounds email length. Length: ${email.length}. First 30 chars: ${email.slice(0, 30)} - likely a bot or attacker`, severity: 'WARNING' })
      return res.end()
    }
  
    if (!validEmail(email)) {
      logger.send({ message: `Invalid email address was used: ${email} - likely a bot or attacker`, severity: 'WARNING' })
      return res.end()
    }
  
    if (isEmailBurner(email)) {
      logger.send({ message: `One time email address was used: ${email}`, severity: 'WARNING' })
      return res.end()
    }

    //-------------- RATE LIMITING START -----------------

    const { allow } = await isAllowed(email, 'forgot', logger)

    if (!allow) {
      return res.status(400).send('027 -- Ratelimit exceeded')
    }

    //-------------- RATE LIMITING END -------------------

    if (typeof teamName !== 'undefined' && (typeof teamName !== 'string' || teamName.length > 100 || teamName !== normalize(teamName))) {
      logger.send({ message: `Invalid teamName was used, hopefully a typo`, severity: 'WARNING' })
      return res.status(400).send(br('039', 'Malformed teamName'))
    }

    let user: any
    const isInTeam = Boolean(teamName)

    try {
      if (isInTeam) {
        logger.config({
          accountType: USER_TYPES.TEAM
        })
        dynaUser = await dbGetTeamUser(email)
      } else {
        logger.config({
          accountType: USER_TYPES.PERSONAL
        })
        dynaUser = await dbGetPersonalUser(email)
      }
      if (!dynaUser.Item) {
        logger.send({ message: `Tried to use an unregistered email address: ${email}${isTeam(teamName) ? ` with team: ${teamName}` : ''}` })
        return res.end()
      }
    } catch (error) {
      logger.send({ message: `DynamoDB error while checking if an account exists for: ${email}${isTeam(teamName) ? ` with team: ${teamName}` : ''}`, error })
      return res.status(500).send('014 -- Database error at reset password.')
    }

    try {
      user = await serverClient.query(q.Get(q.Match(q.Index('user_by_email'), dynaUser.Item.accountId.S)))
    } catch (error) {
        logger.send({ message: `FaunaDB error while querying the user for: ${email}${isTeam(teamName) ? ` in team: ${teamName}` : ''}`, error })
        return res.end()
    }

    if (user.data.status === UNCONFIRMED) {
      logger.send({ message: `Requested password reset for an unconfirmed account: ${email}${isTeam(teamName) ? ` in team: ${teamName}` : ''}` })
      return res.status(400).send('026 -- Tried to reset an unconfirmed accounts')
    }

    name = dynaUser.Item.name.S
    const { appEnvironment, id: resetToken, link: resetLink } = getEmailStuff('reset')
    
    try {
      // try to update the user in the db before sending an email
      // TODO: I should store the recent resend attempts and block on too many requests 
      await serverClient.query(
        q.Update(
          user.ref,
          {
            data: {
              resetToken,
              resetExpiryStart: Date.now(),
              appEnvironment
            }
          }
        )
      )
      try {
        await sendPasswordReset(email, name, resetLink, dynaUser.Item.teamDisplayName?.S, dynaUser.Item.teamName?.S)
        logger.send({ message: `Reset password email successfully sent to: ${email}, name: ${name}${isTeam(teamName) ? `, team: ${teamName}` : ''}` })
      } catch (error) {
        logger.send({ message: `Error while resending password reset email to: ${email}, name: ${name}${isTeam(teamName) ? `, team: ${teamName}` : ''}`, error })
      }
    } catch (error) {
      logger.send({
        message: `Failed to update the password reset data of the user: ${email}, name: ${name}${isTeam(teamName) ? `, team: ${teamName}` : ''}`,
        error
      })
    } finally {
      return res.end()
    }
  } else if (action === 'team') {
    if (!email) {
      logger.send({ message: `Bad request - missing address: ${!email}`, severity: 'WARNING' })
      return res.end()
    }
  
    if (!email.length || email.length > 100) {
      logger.send({ message: `Bad request - out of bounds email length. Length: ${email.length}. First 30 chars: ${email.slice(0, 30)} - likely a bot or attacker`, severity: 'WARNING' })
      return res.end()
    }
  
    if (!validEmail(email)) {
      logger.send({ message: `Invalid email address was used: ${email} - likely a bot or attacker`, severity: 'WARNING' })
      return res.end()
    }
  
    if (isEmailBurner(email)) {
      logger.send({ message: `One time email address was used: ${email}`, severity: 'WARNING' })
      return res.end()
    }

    //-------------- RATE LIMITING START -----------------

    const { allow } = await isAllowed(email, 'team', logger)

    if (!allow) {
      return res.status(400).send('027 -- Ratelimit exceeded')
    }

    //-------------- RATE LIMITING END -------------------

    let team, userName
    logger.config({
      accountType: USER_TYPES.TEAM
    })

    try {
      const [ dbTeam, dbUserName ] = await dbGetTeamByEmail(email)
      team = dbTeam
      userName = dbUserName
      if (!team.Item) {
        logger.send({ message: `Tried to use an unregistered or non team member email address: ${email}` })
        return res.end()
      }
    } catch (error) {
      logger.send({ message: `DynamoDB error while getting the teams for: ${email}`, error })
      return res.status(500).send('040 -- Database error at team reminder.')
    }

    try {
      const teamList = [{
        name: team.Item.teamDisplayName.S,
        id: team.Item.teamName.S
      }]

      try {
        await sendTeamReminder(email, userName, teamList)
        logger.send({ message: `Team reminder email successfully sent to: ${email}, name: ${userName}` })
      } catch (error) {
        logger.send({ message: `Error while resending team reminder email to: ${email}, name: ${userName}`, error })
      } finally {
        return res.end()
      }
    } catch (error) {
      logger.send({ message: `Invalid data from DynamoDB while getting the teams for: ${email}`, error })
      return res.status(500).send('040 -- Database error at team reminder.')
    }
  }

  return res.end() // just to make sure it won't hang in some weird an mystical case
}


function getEmailStuff(action, teamId?) {
  const appEnvironment = process.env.VERCEL_URL
  const id = uuidv4()
  const baseUrl = `${process.env.NODE_ENV === 'development' ? 'http://' : 'https://'}${appEnvironment}`
  let link = action === 'reset'
    ? `${baseUrl}/new-password/?resetToken=${id}&token=${process.env.EMAIL_TOKEN}`
    : `${baseUrl}/api/${action}/${id}?token=${process.env.EMAIL_TOKEN}`
  link = teamId ? link + `&tid=${teamId}` : link
  return { appEnvironment, id, link }
}

function isTeam(teamName) {
  return teamName && teamName !== DEFAULT_TEAM_PLACEHOLDER
}