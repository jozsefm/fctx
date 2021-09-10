import { NextApiRequest, NextApiResponse } from 'next'
import { query as q } from 'faunadb'
import { v4 as uuidv4 } from 'uuid'
import { isEmailBurner } from 'burner-email-providers'
import isAuthorized from 'lib/devAuthorizer'
import { getLogger } from 'lib/logger'
import { faunaSignUp, serverClient, faunaCheckIfOrgIsUnique, faunaGetOrgsbyOrgIds, faunaGetTeamsByTeamIds, faunaGetUsersbyAccountIds } from 'lib/faunaDb'
import { INVITED, UNCONFIRMED } from 'constants/registrationStatus'
import { sendPasswordReset, sendTeamReminder, getEmailActionData } from 'lib/sendEmail'
import br from 'lib/badRequest'
import { isValidByProEmailValidator } from 'lib/emailValidator'
import { validPassword } from 'lib/passwordValidator'
import { dynamoGetUser, dbSignup, dbDeleteUser, dbGetTeamUserByEmail } from 'lib/dynamoDb'
import { isAllowed } from 'lib/rateLimiter'
import { normalize } from 'lib/normalizeString'
import { DEFAULT_GROUP_ID, DEFAULT_GROUP_NAME, USER_TYPES } from 'constants/generic'
import { checkEmailParam } from 'lib/emailUtilsServerOnly'
import { createDiscordInvite } from 'lib/api/discord'
import { checkRateLimit } from 'lib/rateLimiter'
import { getServerFingerprint } from 'lib/serverFingerprint'

const actionTypes = ['signup', 'reset', 'team', 'check']
const accountTypes = ['personal', 'team']

export default async (req: NextApiRequest, res: NextApiResponse) => {
  let email, name, password, accountType, teamDisplayName, members, orgDisplayName, orgHandler, teamHandler, groupId, dynaUser, user, org, team, checkoutId
  const action = req.query?.action as string // It can be a string[] as well per official type declaration
  const userType = req.cookies['userType'] || 'anonim' // the second option is for signup which is called from the client and doesn't follow the structure of the internal calls from the Captcha API 
  const sessionId = req.cookies['sessionId'] || req.cookies['fcd-session-id']  // the second option is for signup which is called from the client and doesn't follow the structure of the internal calls from the Captcha API
  const deviceId = req.cookies['fcd-device-id']
  // TODO check userType and sessionId are valid befor setting them
  const logger = getLogger({ worker: 'ACCOUNT', userType, sessionId })
  const rateLimitConfig = {
    shortTermLimit: 15,
    longTermLimit: 20,
    shortTermTTL: 60,
    longTermTTL: 24 * 60 * 60,
    logger
  }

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
    logger.send({ message: `Unauthorized access attempt`, severity: 'ATTACK' })
    return res.end()
  }

  if (!sessionId || !userType) {
    logger.send({ message: `Access attempt without sessionId`, severity: 'ATTACK' })
    return res.end()
  }

  if (!deviceId) {
    logger.send({ message: `Access attempt without deviceId`, severity: 'ATTACK' })
    return res.end()
  }

  const serverFingerPrint = getServerFingerprint(req.headers)

  const id = deviceId + serverFingerPrint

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
  checkoutId = data.checkoutId

  if (action === 'signup') {
    const { allow } = await checkRateLimit({
      id,
      type: 'signup',
      ...rateLimitConfig
    })

    if (!allow) {
      return res.status(400).send('027 -- Ratelimit exceeded')
    }

    if (!name || !email || !password || !accountType) {
      logger.send({ message: `Bad request - missing name: ${!name} and/or address: ${!email} and/or password: ${!password} and/or account type: ${!accountType}`, severity: 'ATTACK' })
      return res.status(403).send('015 -- Stop right there criminal scum!')
    }
    
    if (!email.length || email.length > 100) {
      logger.send({ message: `Bad request - out of bounds email length. Length: ${email.length}. First 30 chars attached.`, email: `${email.slice(0, 30)}`, severity: 'ATTACK' })
      return res.status(403).send('015 -- Stop right there criminal scum!')
    }
    
    if (!isValidByProEmailValidator(email)) {
      logger.send({ message: `Invalid email address was use to check sign up data`, email, severity: 'ATTACK' })
      return res.status(403).send('015 -- Stop right there criminal scum!')
    }
    
    if (isEmailBurner(email)) {
      logger.send({ message: `One time email address was used to sign up`, email, severity: 'WARNING' })
      return res.status(403).send('015 -- Stop right there criminal scum!')
    }

    logger.config({
      email: email
    })
    
    if (!name.length || name.length > 100) {
      logger.send({ message: `Bad request - out of bounds name length. Length: ${name.length}. First 30 chars: ${name.slice(0, 30)}`, severity: 'ATTACK' })
      return res.status(400).send((br('021', 'Wrong name')))
    }

    if (!accountTypes.includes(accountType)) {
      logger.send({ message: `Bad request - invalid account type. First 30 chars: ${accountType.slice(0, 30)}`, severity: 'ATTACK' })
      return res.status(400).send((br('033', 'Wrong accountType')))
    }

    if (!password.length || password.length > 100) {
      logger.send({ message: `Bad request - out of bounds password length. Length: ${password.length}`, severity: 'ATTACK' })
      return res.status(400).send((br('020', 'Wrong password')))
    }
    
    const passwordTestResult = validPassword(password)
    if (passwordTestResult?.errors?.length) {
      logger.send({ message: `Invalid password was used`, severity: 'ATTACK' })
      return res.status(403).send('015 -- Stop right there criminal scum!')
    }

    if (accountType === USER_TYPES.PERSONAL) {
      if (members || teamDisplayName || orgDisplayName) {
        logger.send({ message: `Bad request - team data sent with personal account type`, severity: 'ATTACK' })
        return res.status(400).send((br('034', 'Wrong request')))
      }
      logger.config({
        accountType: USER_TYPES.PERSONAL
      })
    }

    if (accountType === USER_TYPES.TEAM) {
      if (!members || typeof members !== 'number' || members < 3 || members > 50000) {
        logger.send({ message: `Bad request - invalid mebmers number`, severity: 'ATTACK' })
        return res.status(400).send((br('036', 'Wrong request')))
      }

      if (!teamDisplayName || typeof teamDisplayName !== 'string' || teamDisplayName.length > 100) {
        logger.send({ message: `Bad request - invalid team name`, severity: 'ATTACK' })
        return res.status(400).send((br('037', 'Wrong request')))
      }

      if (!orgDisplayName || typeof orgDisplayName !== 'string' || orgDisplayName.length > 100) {
        logger.send({ message: `Bad request - invalid organization name`, severity: 'ATTACK' })
        return res.status(400).send((br('037', 'Wrong request')))
      }
    }
    
    orgHandler = accountType === USER_TYPES.PERSONAL ? DEFAULT_GROUP_NAME : (orgDisplayName && normalize(orgDisplayName))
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
      dynaUser = await dynamoGetUser(email, groupId)
      if (dynaUser.Item) {
        logger.send({ message: `Tried to re-register an email address` })
        return res.status(422).send(`${groupId !== DEFAULT_GROUP_ID ? '038' : '011'} -- The email address is already in use`)
      }
    } catch (error) {
      logger.send({ message: `DynamoDB error while checking if the account exists`, error })
      return res.status(500).send('014 -- Database error at signup.')
    }

    let userId

    try {
      userId = await dbSignup(email, name, groupId, checkoutId)
      logger.send({ message: `Success creating the DynamoDB record of a new account` })
    } catch (error) {
      logger.send({ message: `DynamoDB error while creating a new account`, error })
      return res.status(500).send('014 -- Database error at signup.')
    }

    let discordInvite
    if (!isTeamAccount) {
      try {
        discordInvite = await createDiscordInvite()
      } catch (error) {
        logger.send({message: `error while generating Discord invite for user by inviteToken`, db: 'fauna', error})
        return res.status(500).send('061 -- DB error while updating status')
      }
    }

    try {
      const [fUser, fOrg, fTeam] = await await faunaSignUp({
        discordInvite,
        confirmToken: checkoutId,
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
        sessionId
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

    return res.status(200).send('SUCCESS')
  } else if (action === 'check') {

    const { allow } = await checkRateLimit({
      id,
      type: 'check',
      ...rateLimitConfig
    })

    if (!allow) {
      return res.status(400).json({ message: '027 -- Ratelimit exceeded' })
    }

    const errors = {}
    if (!email || !accountType) {
      logger.send({ message: `Bad request - address: ${!email} and/or account type: ${!accountType}`, severity: 'ATTACK' })
      return res.status(403).send('015 -- Stop right there criminal scum!')
    }
    
    if (!email.length || email.length > 100) {
      logger.send({ message: `Bad request - out of bounds email length. Length: ${email.length}. First 30 chars attached.`, email: `${email.slice(0, 30)}`, severity: 'ATTACK' })
      return res.status(403).send('015 -- Stop right there criminal scum!')
    }
    
    if (!isValidByProEmailValidator(email)) {
      logger.send({ message: `Invalid email address was use to check sign up data`, email, severity: 'ATTACK' })
      return res.status(403).send('015 -- Stop right there criminal scum!')
    }
    
    if (isEmailBurner(email)) {
      errors['burner'] = true
    }

    logger.config({
      email: email
    })
    
    //-------------- RATE LIMITING START -----------------
    
    const rateLimitStatus = await isAllowed(email, 'signup', logger)
    
    if (!rateLimitStatus.allow) {
      errors['limited'] = true
      return res.status(400).send(`082 -- ${JSON.stringify(errors)}`)
    }
    
    //-------------- RATE LIMITING END -------------------
    
    if (!accountTypes.includes(accountType)) {
      logger.send({ message: `Bad request - invalid account type. First 30 chars: ${accountType.slice(0, 30)}`, severity: 'ATTACK' })
      return res.status(400).send((br('033', 'Wrong accountType')))
    }

    if (accountType === USER_TYPES.PERSONAL) {
      logger.config({
        accountType: USER_TYPES.PERSONAL
      })
    }

    if (accountType === USER_TYPES.TEAM) {
      if (!orgDisplayName || typeof orgDisplayName !== 'string' || orgDisplayName.length > 100) {
        logger.send({ message: `Bad request - invalid organization name`, severity: 'ATTACK' })
        return res.status(400).send((br('037', 'Wrong request')))
      }
    }
    
    orgHandler = accountType === USER_TYPES.PERSONAL ? DEFAULT_GROUP_NAME : (orgDisplayName && normalize(orgDisplayName))
    groupId = orgHandler + '/' + DEFAULT_GROUP_NAME
    const isTeamAccount = orgHandler !== DEFAULT_GROUP_NAME

    if (isTeamAccount) {
      logger.config({
        accountType: USER_TYPES.TEAM,
        orgHandler
      })
      
      try {
        const isUnique = await faunaCheckIfOrgIsUnique(orgHandler)
        if (!isUnique) {
          errors['org'] = true
        }
      } catch (error) {
        logger.send({ message: `Error while checking if the organization is unique`, db: 'fauna' })
        return res.status(500).send('014 -- Database error at check.')
      }
    }
    
    try {
      dynaUser = await dynamoGetUser(email, groupId)
      if (dynaUser.Item) {
        errors['email'] = groupId !== DEFAULT_GROUP_ID ? 'team' : 'personal'
      }
    } catch (error) {
      logger.send({ message: `Error while checking if the account exists`, error, db: 'dynamo' })
      return res.status(500).send('014 -- Database error at check.')
    }

    const noIssues = !Object.keys(errors).length
    return res.status(noIssues ? 200 : 400).send(`${noIssues ? '' : '082 -- ' + JSON.stringify(errors)}`)
  } else if (action === 'reset') {

    const { allow } = await checkRateLimit({
      id,
      type: 'forgot',
      ...rateLimitConfig
    })

    if (!allow) {
      return res.status(400).send('027 -- Ratelimit exceeded' )
    }


    const { error } = checkEmailParam(email, logger)

    if (error) {
      return res.end()
    }

    logger.config({
      email: email
    })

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
      dynaUser = await dynamoGetUser(email, groupId)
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
      return res.status(400).send('026 -- Tried to reset an unconfirmed account')
    }

    if (user.data.status === INVITED) {
      logger.send({ message: `Requested password reset for an account that didn't accept the invitation yet` })
      return res.status(400).send(`055 -- Tried to reset an account that didn't accept the invitation yet`)
    }

    const { appEnvironment, id: resetToken, link: resetLink } = getEmailActionData('reset')
    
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
      await sendPasswordReset({ address: email, name: dynaUser.Item.name.S, resetLink, teamHandler, orgHandler })
      logger.send({ message: `Reset password email successfully sent` })
    } catch (error) {
      logger.send({ message: `Error while sending password reset email`, error })
    }
    
    return res.end()
  } else if (action === 'team') {
    const { allow } = await checkRateLimit({
      id,
      type: 'team',
      ...rateLimitConfig
    })

    if (!allow) {
      return res.status(400).send('027 -- Ratelimit exceeded')
    }

    if (!email) {
      logger.send({ message: `Bad request - missing address: ${!email}`, severity: 'WARNING' })
      return res.end()
    }
  
    if (!email.length || email.length > 100) {
      logger.send({ message: `Bad request - out of bounds email length. Length: ${email.length}. First 30 chars: ${email.slice(0, 30)}`, severity: 'ATTACK' })
      return res.end()
    }
  
    if (!isValidByProEmailValidator(email)) {
      logger.send({ message: `Invalid email address was used: ${email}`, severity: 'ATTACK' })
      return res.end()
    }
  
    if (isEmailBurner(email)) {
      logger.send({ message: `One time email address was used: ${email}`, severity: 'WARNING' })
      return res.end()
    }

    logger.config({
      email,
      accountType: USER_TYPES.TEAM
    })

    let collection, teams, orgs

    try {
      collection = await dbGetTeamUserByEmail(email)
      if (!collection.Count) {
        logger.send({ message: `Tried to use an unregistered or email address` })
        return res.end()
      }
    } catch (error) {
      logger.send({ message: `Error while getting the teams`, db: 'dynamo', error })
      return res.status(500).send('040 -- Database error at team reminder.')
    }

    const accountIds = collection.Items.map(user => user.accountId.S)

    let faunaUsers
    try {
      faunaUsers = await faunaGetUsersbyAccountIds(accountIds)
    } catch (error) {
      logger.send({ message: `Error while getting the teams`, db: 'fauna', error })
      return res.status(500).send('040 -- Database error at team reminder.')
    }

    const groups = faunaUsers.data.reduce((acc, user) => {
      acc.orgIds.push(user.data.orgId)
      acc.teamIds = [...acc.teamIds, ...Object.keys(user.data.teams)]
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
      teams = await faunaGetTeamsByTeamIds(groups.teamIds)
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
          org: orgs[team.orgId].orgDisplayName,
          orgHandler: orgs[team.orgId].orgHandler,
          team: team.teamDisplayName,
          teamHandler: team.teamHandler
        }
      })
    } catch (error) {
      logger.send({ message: `Invalid data from DynamoDB while getting the teams`, error })
      return res.status(500).send('040 -- Database error at team reminder.')
    }

    try {
      await sendTeamReminder(email, collection.Items[0].name?.S, groupList)
      logger.send({ message: `Team reminder email successfully sent` })
    } catch (error) {
      logger.send({ message: `Error while resending team reminder email`, error })
    } finally {
      return res.end()
    }
  }

  return res.end() // just to make sure it won't hang in some weird and mystical case
}