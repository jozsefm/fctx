import { NextApiRequest, NextApiResponse } from 'next'
import { query as q } from 'faunadb'
import { v4 as uuidv4 } from 'uuid'
import { isEmailBurner } from 'burner-email-providers'
import isAuthorized from '../../../lib/devAuthorizer'
import { getLogger } from '../../../lib/logger'
import { faunaSignUp, faunaDeleteUserRecords, serverClient, faunaCheckIfOrgIsUnique, faunaGetOrgsbyOrgIds, faunaGetTeamsbyTeamIds } from '../../../lib/faunaDb'
import { CONFIRMED, UNCONFIRMED } from '../../../constants/registrationStatus'
import { sendSignUpConfirmation, sendPasswordReset, sendTeamReminder } from '../../../lib/sendEmail'
import br from '../../../lib/badRequest'
import { isValidByProEmailValidator } from '../../../lib/emailValidator'
import { validPassword } from '../../../lib/passwordValidator'
import { dbGetUser, dbSignup, dbDeleteUser, dbDeleteTeam, dbGetTeamUserByEmail } from 'lib/dynamoDb'
import { MAX_REQUESTS, requestLevelLimitMap } from 'constants/rateLimiting'
import { isAllowed, resetLimit } from 'lib/rateLimiter'
import { normalize } from 'lib/normalizeString'
import { DEFAULT_GROUP_ID, DEFAULT_GROUP_NAME, USER_TYPES } from 'constants/generic'

const actionTypes = ['signup', 'resend', 'reset', 'team']
const accountTypes = ['personal', 'team']

export default async (req: NextApiRequest, res: NextApiResponse) => {
  const action = req.query?.action as string // It can be a string[] as well per official type declaration
  let email, name, password, accountType, teamDisplayName, members, orgDisplayName, orgHandler, teamHandler, groupId, dynaUser, user, org, team
  const userType = req.cookies['userType']
  const identity = req.cookies['identity']
  // TODO check userType and identity are valid befor setting them
  const logger = getLogger({ worker: 'ACCOUNT', userType, identity })

  if (req.method !== 'POST') {
    logger.send({ message: `Wrong method access attempt: ${req.method}`, severity: 'WARNING' })
    return res.end()
  }

  if (!action) {
    logger.send({ message: `Access attempt without action`, severity: 'WARNING' })
    return res.end()
  }

  if (!actionTypes.includes(action)) {
    logger.send({ message: `Bad request - wrong action. First 30 characters: ${action.slice(0, 30)}`, severity: 'WARNING' })
    return res.status(400).send(br('004', 'Wrong action'))
  }

  logger.config({ action })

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
    logger.send({ message: `Bad request - missing the data parameter`, severity: 'WARNING' })
    return res.status(400).send(br('003', 'Missing parameters'))
  }

  email = data.email
  name = data.name
  password = data.password
  accountType = data.accountType
  teamDisplayName = data.teamName
  teamHandler = data.teamHandler
  members = data.members
  orgDisplayName = data.organizationName
  orgHandler = data.orgHandler

  if (action === 'signup') {
    if (!name || !email || !password || !accountType) {
      logger.send({ message: `Bad request - missing name: ${!name} and/or address: ${!email} and/or password: ${!password}`, severity: 'WARNING' })
      return res.status(400).send((br('003', 'Missing signup data')))
    }
    
    if (!email.length || email.length > 100) {
      logger.send({ message: `Bad request - out of bounds email length. Length: ${email.length}. First 30 chars: ${email.slice(0, 30)} - likely a bot or attacker`, severity: 'WARNING' })
      return res.status(400).send((br('019', 'Wrong email')))
    }
    
    if (!isValidByProEmailValidator(email)) {
      logger.send({ message: `Invalid email address was use to sign up: ${email} - likely a bot or attacker`, severity: 'WARNING' })
      return res.status(403).send('015 -- Stop right there criminal scum!')
    }
    
    if (isEmailBurner(email)) {
      logger.send({ message: `One time email address was used to sign up: ${email}`, severity: 'WARNING' })
      return res.status(400).send('016 -- Burner email address detected')
    }

    logger.config({
      email: email
    })
    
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
      if (members || teamDisplayName || orgDisplayName) {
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

      if (!orgDisplayName || typeof orgDisplayName !== 'string' || orgDisplayName.length > 100) {
        logger.send({ message: `Bad request - invalid organizayion name - likely a bot or attacker`, severity: 'WARNING' })
        return res.status(400).send((br('037', 'Wrong request')))
      }
    }
    
    orgHandler = (orgDisplayName && normalize(orgDisplayName)) || DEFAULT_GROUP_NAME
    teamHandler = (teamDisplayName && normalize(teamDisplayName)) || DEFAULT_GROUP_NAME
    groupId = orgHandler + '/' + DEFAULT_GROUP_NAME
    const isTeamAccount = orgHandler !== DEFAULT_GROUP_NAME

    if (isTeamAccount) {
      logger.config({
        accountType: USER_TYPES.TEAM,
        teamHandler,
        orgHandler
      })
      
      try {
        const isUnique = await faunaCheckIfOrgIsUnique(orgHandler)
        if (!isUnique) {
          logger.send({ message: `Tried to re-register the organization` })
          return res.status(400).send('041 -- Existing organization')
        }
      } catch (error) {
        logger.send({ message: `FaunaDB error while checking if the organization is unique` })
        return res.status(500).send('014 -- Database error at signup.')
      }
    }
    
    try {
      dynaUser = await dbGetUser(email, groupId)
      if (dynaUser.Item) {
        logger.send({ message: `Tried to re-register an email address` })
        return res.status(422).send(`${groupId !== DEFAULT_GROUP_ID ? '038' : '011'} -- The email address is already in use`)
      }
    } catch (error) {
      logger.send({ message: `DynamoDB error while checking if the account exists`, error })
      return res.status(500).send('014 -- Database error at signup.')
    }

    let userId, teamId, orgId

    try {
      userId = await dbSignup(email, name, groupId)
      logger.send({ message: `Success creating the DynamoDB record of a new account` })
    } catch (error) {
      logger.send({ message: `DynamoDB error while creating a new account`, error })
      return res.status(500).send('014 -- Database error at signup.')
    }

    const { appEnvironment, id: confirmToken, link: confirmLink } = getEmailStuff('confirm')
    const now = Date.now()

    try {
      const [fUser, fOrg, fTeam] = await await faunaSignUp({
        appEnvironment,
        confirmToken,
        password,
        userId,
        groupId,
        orgId: `oid:${uuidv4()}`,
        orgHandler,
        orgDisplayName,
        teamId: `tid:${uuidv4()}`,
        teamHandler,
        teamDisplayName,
        members,
        identity
      })

      user = fUser
      org = fOrg
      team = fTeam

      logger.send({ message: `Success creating the FaunaDB records of the new account` })
    } catch (error) {
      logger.send({ message: `FaunaDB error while creating the new user`, error })
      // roll back user from DBs
      try {
        await dbDeleteUser(email, groupId)
        logger.send({ message: `Removed the account from DynamoDB belonging to the address that failed FaunaDB creation` })
      } catch (error) {
        logger.send({ // Panic
          message: `Failed to remove the account from DynamoDB belonging to the address that failed FaunaDB creation`,
          error,
          severity: 'FATAL'
        })
      }
      return res.status(500).send('014 -- Database error at signup.')
    }
    
    try {
      await sendSignUpConfirmation({
        email,
        name,
        confirmLink,
        teamDisplayName,
        teamHandler,
        orgDisplayName,
        orgHandler,
        Template: isTeamAccount ? 'TeamConfirm' : 'Confirm'
      })
      logger.send({ message: `Confirm email successfully sent` })
      return res.status(200).send('SUCCESS')
    } catch (error) {
      logger.send({ message: `Error while sending signup confirmation email`, error })
      // roll back user from DBs
      try {
        await dbDeleteUser(email, groupId)
        logger.send({ message: `Removed the account from DynamoDB belonging to the address that failed confirm delivery` })
      } catch (error) {
        logger.send({ // Panic
          message: `Failed to remove the account from DynamoDB belonging to the address that failed confirm delivery`,
          error,
          severity: 'FATAL'
        })
      }

      if (team) {
        try {
          await faunaDeleteUserRecords(identity, 'email delivery', user, org, team)
          logger.send({ message: `Removed the user records from FaunaDB belonging to the address that failed confirm delivery` })
        } catch (error) {
          logger.send({ // Panic
            message: `Failed to remove the user records from FaunaDB belonging to the address that failed confirm delivery`,
            severity: 'ERROR'
          })
        }
      }

      return res.status(500).send(`012 -- Failed to send confirm email`)
    }

    try {
      await resetLimit(email, 'signup', logger)
    } catch (error) {
      logger.send({ // Panic
        message: `Failed to reset signup limit`,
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
  
    if (!isValidByProEmailValidator(email)) {
      logger.send({ message: `Invalid email address was used: ${email} - likely a bot or attacker`, severity: 'WARNING' })
      return res.end()
    }
  
    if (isEmailBurner(email)) {
      logger.send({ message: `One time email address was used: ${email}`, severity: 'WARNING' })
      return res.end()
    }

    logger.config({
      email: email
    })

    //-------------- RATE LIMITING START -----------------

    const { allow } = await isAllowed(email, 'resend', logger)

    if (!allow) {
      return res.status(400).send('027 -- Ratelimit exceeded')
    }

    //-------------- RATE LIMITING END -------------------

    if (typeof teamHandler !== 'undefined' && (typeof teamHandler !== 'string' || teamHandler.length > 100 || teamHandler !== normalize(teamHandler))) {
      logger.send({ message: `Invalid teamHandler was used, hopefully a typo`, severity: 'WARNING' })
      return res.status(400).send(br('039', 'Malformed teamHandler'))
    }

    if (typeof orgHandler !== 'undefined' && (typeof orgHandler !== 'string' || orgHandler.length > 100 || orgHandler !== normalize(orgHandler))) {
      logger.send({ message: `Invalid orgHandler was used, hopefully a typo`, severity: 'WARNING' })
      return res.status(400).send(br('04ö', 'Malformed orgHandler'))
    }

    orgHandler = orgHandler || DEFAULT_GROUP_NAME
    teamHandler = teamHandler || DEFAULT_GROUP_NAME
    const isTeamAccount = orgHandler !== DEFAULT_GROUP_NAME

    if (isTeamAccount) {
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

    groupId = orgHandler + '/' + teamHandler

    try {
      dynaUser = await dbGetUser(email, groupId)
      if (!dynaUser.Item) {
        logger.send({ message: `Tried to use an unregistered email address` })
        return res.end()
      }
    } catch (error) {
      logger.send({ message: `DynamoDB error while checking if an account exists`, error })
      return res.status(500).send('014 -- Database error at signup.')
    }

    try {
      user = await serverClient.query(q.Get(q.Match(q.Index('user_by_email'), dynaUser.Item.accountId.S)))
    } catch (error) {
        logger.send({ message: `FaunaDB error while querying the user`, error })
        return res.end()
    }

    if (user.data.status !== UNCONFIRMED) {
      logger.send({ message: `Requested confirmation resend to an already activated account` })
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
        await sendSignUpConfirmation({
          email,
          name,
          confirmLink,
          teamHandler,
          orgHandler,
          Template: isTeamAccount ? 'TeamConfirmResend' : 'ConfirmResend'
        })
        logger.send({ message: `Confirm email successfully resent` })
      } catch (error) {
        logger.send({ message: `Error while resending signup confirmation email`, error })
      }
    } catch (error) {
      logger.send({
        message: `Failed to update the confirmation resend data`,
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
  
    if (!isValidByProEmailValidator(email)) {
      logger.send({ message: `Invalid email address was used: ${email} - likely a bot or attacker`, severity: 'WARNING' })
      return res.end()
    }
  
    if (isEmailBurner(email)) {
      logger.send({ message: `One time email address was used: ${email}`, severity: 'WARNING' })
      return res.end()
    }

    logger.config({
      email: email
    })

    //-------------- RATE LIMITING START -----------------

    const { allow } = await isAllowed(email, 'forgot', logger)

    if (!allow) {
      return res.status(400).send('027 -- Ratelimit exceeded')
    }

    //-------------- RATE LIMITING END -------------------

    if (typeof teamHandler !== 'undefined' && (typeof teamHandler !== 'string' || teamHandler.length > 100 || teamHandler !== normalize(teamHandler))) {
      logger.send({ message: `Invalid teamHandler was used, hopefully a typo`, severity: 'WARNING' })
      return res.status(400).send(br('039', 'Malformed teamHandler'))
    }

    if (typeof orgHandler !== 'undefined' && (typeof orgHandler !== 'string' || orgHandler.length > 100 || orgHandler !== normalize(orgHandler))) {
      logger.send({ message: `Invalid orgHandler was used, hopefully a typo`, severity: 'WARNING' })
      return res.status(400).send(br('040', 'Malformed orgHandler'))
    }

    orgHandler = orgHandler || DEFAULT_GROUP_NAME
    teamHandler = teamHandler || DEFAULT_GROUP_NAME

    if (orgHandler !== DEFAULT_GROUP_NAME) {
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

    groupId = orgHandler + '/' + teamHandler

    try {
      dynaUser = await dbGetUser(email, groupId)
      if (!dynaUser.Item) {
        logger.send({ message: `Tried to use an unregistered email address`, groupId })
        return res.end()
      }
    } catch (error) {
      logger.send({ message: `DynamoDB error while checking if an account exists`, error })
      return res.status(500).send('014 -- Database error at reset password.')
    }

    try {
      user = await serverClient.query(q.Get(q.Match(q.Index('user_by_email'), dynaUser.Item.accountId.S)))
    } catch (error) {
        logger.send({ message: `FaunaDB error while querying the user`, error })
        return res.end()
    }

    if (user.data.status === UNCONFIRMED) {
      logger.send({ message: `Requested password reset for an unconfirmed account` })
      return res.status(400).send('026 -- Tried to reset an unconfirmed accounts')
    }

    const { appEnvironment, id: resetToken, link: resetLink } = getEmailStuff('reset')
    
    try {
      // try to update the user in the db before sending an email 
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
    } catch (error) {
      logger.send({
        message: `FaunaDB error while updating the password reset data`,
        error
      })
    }
    
    try {
      await sendPasswordReset(email, dynaUser.Item.name.S, resetLink, teamHandler, orgHandler)
      logger.send({ message: `Reset password email successfully sent` })
    } catch (error) {
      logger.send({ message: `Error while sending password reset email`, error })
    }
    
    return res.end()
  } else if (action === 'team') {
    if (!email) {
      logger.send({ message: `Bad request - missing address: ${!email}`, severity: 'WARNING' })
      return res.end()
    }
  
    if (!email.length || email.length > 100) {
      logger.send({ message: `Bad request - out of bounds email length. Length: ${email.length}. First 30 chars: ${email.slice(0, 30)} - likely a bot or attacker`, severity: 'WARNING' })
      return res.end()
    }
  
    if (!isValidByProEmailValidator(email)) {
      logger.send({ message: `Invalid email address was used: ${email} - likely a bot or attacker`, severity: 'WARNING' })
      return res.end()
    }
  
    if (isEmailBurner(email)) {
      logger.send({ message: `One time email address was used: ${email}`, severity: 'WARNING' })
      return res.end()
    }

    logger.config({
      email: email,
      accountType: USER_TYPES.TEAM
    })

    //-------------- RATE LIMITING START -----------------

    const { allow } = await isAllowed(email, 'team', logger)

    if (!allow) {
      return res.status(400).send('027 -- Ratelimit exceeded')
    }

    //-------------- RATE LIMITING END -------------------

    let collection, teams, orgs, userName

    try {
      collection = await dbGetTeamUserByEmail(email)
      if (!collection.Count) {
        logger.send({ message: `Tried to use an unregistered or email address` })
        return res.end()
      }
    } catch (error) {
      logger.send({ message: `DynamoDB error while getting the teams`, error })
      return res.status(500).send('040 -- Database error at team reminder.')
    }

    const groups = collection.Items.reduce((acc, user) => {
      acc.orgIds.push(user.orgId.S)
      acc.teamIds.push(user.teamId.S)
      return acc
    }, { orgIds: [], teamIds: [] })

    try {
      orgs = await faunaGetOrgsbyOrgIds(groups.orgIds)
      orgs = orgs.reduce((acc, org) => {
        const { orgId, orgDisplayName, orgHandler } = org.data
        acc[orgId] = { orgDisplayName, orgHandler }
        return acc
      }, {})
    } catch (error) {
      if (error && error.name === 'NotFound') {
        logger.send({ message: `Organization(s) not found in FaunaDB that exists in DynamoDB`, error })
      } else {
        logger.send({ message: `FaunaDB error while getting the organizations`, error })
      }
      return res.status(500).send('040 -- Database error at team reminder.')
    }

    try {
      teams = await faunaGetTeamsbyTeamIds(groups.teamIds)
      teams = teams.map(team => team.data)
    } catch (error) {
      if (error && error.name === 'NotFound') {
        logger.send({ message: `Team(s) not found in FaunaDB that exists in DynamoDB`, error })
      } else {
        logger.send({ message: `FaunaDB error while getting the teams`, error })
      }
      return res.status(500).send('040 -- Database error at team reminder.')
    }

    let groupList
    try {
      groupList = teams.map(team => {
        return {
          org: orgs[team.organization].orgDisplayName,
          orgHandler: orgs[team.organization].orgHandler,
          team: team.teamDisplayName,
          teamHandler: team.teamHandler
        }
      })
    } catch (error) {
      logger.send({ message: `Invalid data from DynamoDB while getting the teams`, error })
      return res.status(500).send('040 -- Database error at team reminder.')
    }

    try {
      await sendTeamReminder(email, collection.Items[0].name.S, groupList)
      logger.send({ message: `Team reminder email successfully sent` })
    } catch (error) {
      logger.send({ message: `Error while resending team reminder email`, error })
    } finally {
      return res.end()
    }
  }

  return res.end() // just to make sure it won't hang in some weird an mystical case
}


function getEmailStuff(action) {
  const appEnvironment = process.env.VERCEL_URL
  const id = uuidv4()
  const baseUrl = `${process.env.NODE_ENV === 'development' ? 'http://' : 'https://'}${appEnvironment}`
  const link = action === 'reset'
    ? `${baseUrl}/new-password/?resetToken=${id}&token=${process.env.EMAIL_TOKEN}`
    : `${baseUrl}/api/${action}/${id}?token=${process.env.EMAIL_TOKEN}`
  return { appEnvironment, id, link }
}

function isTeam(teamHandler) {
  return teamHandler && teamHandler !== DEFAULT_GROUP_NAME
}