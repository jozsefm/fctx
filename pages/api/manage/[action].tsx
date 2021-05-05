import { query as q } from 'faunadb'
import { v4 as uuidv4 } from 'uuid'
import { isEmailBurner } from 'burner-email-providers'
import withSession from "lib/session"
import isAuthorized from 'lib/devAuthorizer'
import { getLogger } from 'lib/logger'
import { faunaGetOrgbyOrgId, faunaGetTeamByTeamId, faunaGetTeamsbyTeamIds, faunaCreateInvitedUser, serverClient, sessionClient, faunaRollbackTeamMember, faunaGetUserByInviteToken, faunaGetUsersbyAccountIds, faunaGetUserByAccountId, faunaPutTeamMemberBack } from 'lib/faunaDb'
import { CONFIRMED, UNCONFIRMED } from 'constants/registrationStatus'
import br from 'lib/badRequest'
import { validPassword } from 'lib/passwordValidator'
import { isAllowed, resetLimit } from 'lib/rateLimiter'
import { normalize } from 'lib/normalizeString'
import { dbDeleteUser, dbGetUser, dbQueryUserByAccountId, dbQueryUsersByAccountIds, dbRollbackTeamMember, dbSignup } from 'lib/dynamoDb'
import { checkEmailParam, EMAIL_ERRORS } from 'lib/emailUtilsServerOnly'
import { getEmailActionData, sendTeamInvitation, sendTeamUserRemovedNotification } from 'lib/sendEmail'
import { isValidByProEmailValidator } from 'lib/emailValidator'

const actionTypes = ['organization', 'invite', 'user', 'team', 'removeuser']
const allowedMethods = ['GET', 'POST']

export default withSession(async (req, res) => {
  const action = req.query?.action as string // It can be a string[] as well per official type declaration
  const userId = req.session?.get('user')?.accountId
  const userType = userId ? 'registered' : 'anonim'
  const identity = userId
  const sessionId = req.cookies['fcd-session-id']
  // TODO check userType and identity are valid befor setting them
  const logger = getLogger({ worker: 'MANAGEMENT', userType, identity, sessionId })
  let org, teams, admins

  if (!allowedMethods.includes(req.method)) {
    logger.send({message: `Wrong method access attempt: ${req.method}`, severity: 'WARNING' })
    return res.end()
  }

  if (!action) {
    logger.send({message: `Access attempt without action`, severity: 'WARNING' })
    return res.end()
  }

  if (!actionTypes.includes(action)) {
    logger.send({ message: `Bad request - wrong action: ${action.slice(0, 30)}`, severity: 'WARNING' })
    return res.status(400).json({message: br('004', 'Wrong action')})
  }

  logger.config({action})

  if (!isAuthorized(req)) {
    logger.send({ message: `Unauthorized access attempt`, severity: 'WARNING' })
    return res.end()
  }

  if (!sessionId || !userType) {
    logger.send({ message: `Access attempt without sessionId`, severity: 'WARNING' })
    return res.end()
  }

  if (action === 'organization') {
    const { error, accountId, orgData } = checkSessionUser(req.session?.get('user'), logger)
    
    if (error) {
      return res.status(400).json({ message: error })
    }
    
    const { orgId } = orgData
    // TODO maybe check if orgData is valid

    try {
      org = await faunaGetOrgbyOrgId(orgId)
      if (!Object.keys(org?.data?.teams)?.length) {
        logger.send({ message: `Invalid organization data`, db: 'fauna', severity: 'FATAL' })
        return res.status(500).json({ message: `035 -- Invalid org data in FaunaDB` })
      }
    } catch (error) {
      if (error && error.name === 'NotFound') {
        logger.send({ message: `The organization saved in user session was not found in the database`, orgId, accountId, severity: 'FATAL' })
        return res.status(400).json({ message: `042 -- Non existing organization` })
      } else {
        logger.send({ message: `Error while querying organization`, orgId, accountId, error, db: 'fauna' })
        return res.status(500).json({ message: `033 -- Database error while getting organization data` })
      }
    }

    try {
      teams = await faunaGetTeamsbyTeamIds(Object.keys(org.data.teams))
      if (!teams.length) {
        logger.send({ message: `No teams were present on organization admin user`, severity: 'FATAL', db: 'fauna' })
        return res.status(500).json({ message: `035 -- Invalid org data` })
      }
    } catch (error) {
      if (error && error.name === 'NotFound') {
        logger.send({ message: `Some teams were not found in the database`, severity: 'FATAL', db: 'fauna' })
        return res.status(400).json({ message: `034 -- Non existing team` })
      } else {
        logger.send({ message: `Error while querying the teams of the organization`, orgId, accountId, error, db: 'fauna' })
        return res.status(500).json({ message: `043 -- Database error while getting the team data` })
      }
    }

    try {
      admins = await Promise.all(teams.map(team => {
        return Promise.all(Object.keys(team.data.admins).map(adminId => {
          return dbQueryUserByAccountId(adminId)
        }))
      }))
      if (!admins.length || !admins[0][0]?.Items?.length) {
        logger.send({ message: `No users were found in DynamoDB that are stored as team admins in FaunaDB`, severity: 'FATAL' })
        return res.status(500).json({ message: `044 -- Invalid team data` })
      }
      teams = teams.map((team, ti) => {
        return {
          ...team.data,
          admins: Object.keys(team.data.admins).map((_, ai) => { // to replace the ids coming from Fanua with the real email addresses stored in Dynamo
            return admins[ti][ai].Items[0].email.S
          })
        }
      })
    } catch (error) {
      logger.send({ message: `Error while querying the teams of the organization`, orgId, accountId, error, db: 'dynamo' })
      return res.status(500).json({ message: `043 -- Database error while getting the team data` })
    }

    return res.status(200).json({ teams, orgName: org.data.orgDisplayName })
  }

  // invite members to a team
  if (action === 'invite') {
    //TODO reatelimit this call by session user. 
    const { error, accountId, orgData, sender } = checkSessionUser(req.session?.get('user'), logger)
    
    if (error) {
      return res.status(400).json({ message: error })
    }

    let data: any

    try {
      data = JSON.parse(req.body)
    } catch (error) {
      logger.send({ message: 'Bad request - malformed request data', error, severity: 'WARNING' })
      return res.status(400).json({ message: `045 -- Invalid request data` })
    }

    if (!data) {
      logger.send({message: `Bad request - missing the data parameter`, severity: 'WARNING' })
      return res.status(400).json({ message: `003 -- Missing parameters` })
    }

    const teamId = data.teamId
    const members = data.members

    if (!teamId || typeof teamId !== 'string' || teamId.length !== 40) {
      logger.send({ message: 'Bad request - malformed teamId', severity: 'WARNING' })
      return res.status(400).json({ message: `046 -- Invalid request` })
    }

    if (!members || !Array.isArray(members) || !members.length || members.length > 50000 || typeof members[0].email !== 'string') {
      logger.send({ message: 'Bad request - invalid members data', severity: 'WARNING' })
      return res.status(400).json({ message: `047 -- Invalid request` })
    }
    
    const { authorized, error: authError, notFound } = await authorizeTeamAdmin(accountId, teamId, logger)

    if (authError) {
      return res.status(500).json({ message: `051 -- Database error while getting the team data` })
    } else if (notFound) {
      return res.status(400).json({ message: `047 -- Not found` })
    } else if (!authorized) {
      return res.status(400).json({ message: `064 -- Not authorized` })
    }

    let emails
    // TODO check double inclusions again, like on the client side
    try {
      emails = members.reduce((acc, member) => {
        const email = member.email
        const { error } = checkEmailParam(email, logger)
        if (error) {
          if (error === EMAIL_ERRORS.BURNER) {
            acc.burner.push(email)
          } else {
            throw new Error('invalid request')
          }
        } else {
          acc.valid.push(member)
        }
        return acc
      }, {burner: [], valid: []})
    } catch (error) {
      if (error.message === 'invalid request') {
        return res.end() // non burner issues should be caught client side, it's likely an attack attempt
      } else {
        logger.send({ message: 'Unexpected error while validating team invitiation list', error, severity: 'FATAL' })
        return res.status(400).json({ message: `048 -- Invalid request` })
      }
    }

    let team
    try {
      team = await faunaGetTeamByTeamId(teamId)
    } catch (error) {
      if (error && error.name === 'NotFound') {
        logger.send({ message: `The team was not found in the database`, db: 'fauna', severity: 'FATAL' })
        return res.status(400).json({ message: `050 -- Non existing team` })
      } else {
        logger.send({ message: `Error while querying a team`, error, db: 'fauna' })
        return res.status(500).json({ message: `051 -- Database error while getting the team data` })
      }
    }

    const remainingPlaces = team.data.maxMembers - Object.values(team.data.members).length
    if (remainingPlaces < 0) {
      logger.send({ message: `A team has more members than it's max capacity would allow!`, db: 'fauna', severity: 'FATAL' })
      return res.status(400).json({ message: `051 -- Database error while getting the team data` })
    }

    const full = remainingPlaces <= 0
    let exceeding = 0, failed = [], system = [], existing = []

    if (!full) {
      exceeding = emails.valid.length > remainingPlaces ? emails.valid.length - remainingPlaces : 0
      // the client should prevent the exceeding case, so if it happens that's an attack
      if (emails.valid.length && exceeding === 0) {
        const teamData = {
          teamDisplayName: team.data.teamDisplayName,
          teamHandler: team.data.teamHandler,
          teamId: team.data.teamId
        }

        for await (let result of inviteMembers(emails.valid, sender, teamData, orgData, logger)) {
          const { email, error } = result
          if (error) {
            if (error === 'DELIVERY') {
              failed.push(email)
            } else if (error === 'DB') {
              system.push(email)
            } else if (error === 'EXISTS') {
              existing.push(email)
            }
          }
        }
      }
    }

    const delivered = full || (exceeding > 0) ? 0 : members.length - emails.burner.length - failed.length - system.length - existing.length

    return res.status(200).json({ message: 'processed', failed, system, existing, burner: emails.burner, delivered, exceeding, full })
  }

  // Request for user data to display on the invitation acceptance (new password) screen
  if (action === 'user') {
    let data: any

    try {
      data = JSON.parse(req.body)
    } catch (error) {
      logger.send({ message: 'Bad request - malformed request data', error, severity: 'WARNING' })
      return res.status(400).json({ message: `045 -- Invalid request data` })
    }
 
    if (!data) {
      logger.send({ message: `Bad request - missing the data parameter`, severity: 'WARNING' })
      return res.status(400).json({ message: `003 -- Missing parameters` })
    }
 
    const inviteToken = data.inviteToken
    const emailToken = data.token

    if (!inviteToken || !emailToken) {
      logger.send({ message: `Fetching invited user data attempt without inviteToken: ${!inviteToken} and/or emailToken: ${!emailToken}`, severity: 'WARNING' })
      return res.end()
    }
  
    if (!inviteToken.length || inviteToken.length > 36) {
      logger.send({ message: `Fetching invited user data attempt with invalid inviteToken. First 36 characters: ${inviteToken.slice(0, 36)}`, severity: 'WARNING' })
      return res.end()
    }
  
    if (emailToken !== process.env.EMAIL_TOKEN) {
      logger.send({ message: `Fetching invited user data attempt with wrong emailToken`, severity: 'WARNING' })
      return res.end()
    }
    
    let user
    try {
      user = await faunaGetUserByInviteToken(inviteToken)
    } catch (error) {
      if (error && error.name === 'NotFound') {
        logger.send({ message: `The inviteToken used to fetch the user has been used or hasn't existed at all`, db: 'fauna', severity: 'ERROR' })
        return res.status(400).json({ message: `056 -- Bad request` })
      } else {
        logger.send({ message: `Error while querying invited user by inviteToken: ${inviteToken}`, error, db: 'fauna' })
        return res.status(500).json({ message: `057 -- Database error while fetching invited user data` })
      }
    }

    let team
    try {
      team = await faunaGetTeamByTeamId(Object.keys(user.data.teams)[0])
    } catch (error) {
      if (error && error.name === 'NotFound') {
        logger.send({ message: `The team stored for invited user doesn't exists`, db: 'fauna', severity: 'FATAL' })
        return res.status(400).json({ message: `058 -- Internal error` })
      } else {
        logger.send({ message: `Error while querying the team for invited user of inviteToken: ${inviteToken}`, error, db: 'fauna' })
        return res.status(500).json({ message: `059 -- Database error while fetching invited user data` })
      }
    }

    let org
    try {
      org = await faunaGetOrgbyOrgId(team.data.orgId)
    } catch (error) {
      if (error && error.name === 'NotFound') {
        logger.send({ message: `The organization stored for the invited user's team doesn't exists`, db: 'fauna', severity: 'FATAL' })
        return res.status(400).json({ message: `058 -- Internal error` })
      } else {
        logger.send({ message: `Error while querying the organization of the invited user's team by inviteToken: ${inviteToken}`, error, db: 'fauna' })
        return res.status(500).json({ message: `059 -- Database error while fetching invited user data` })
      }
    }

    let dynaUser
    try {
      dynaUser = await dbQueryUserByAccountId(user.data.email)
      if (!dynaUser.Items[0]) {
        logger.send({ message: `The invited user exists in FanuaDB but doesn't in Dynamo`, severity: 'FATAL' })
        return res.status(500).json({ message: `057 -- Database error while fetching invited user data` })
      }
    } catch (error) {
      logger.send({ message: `Error while querying invited user by inviteToken: ${inviteToken}`, error, db: 'dynamo' })
      return res.status(500).json({ message: `057 -- Database error while fetching invited user data` })
    }

    return res.status(200).json({
      message: 'Found user',
      user: {
        email: dynaUser.Items[0].email.S,
        name: dynaUser.Items[0].name.S,
        teamName: team.data.teamDisplayName,
        teamHandler: team.data.teamHandler,
        orgName: org.data.orgDisplayName,
        orgHandler: org.data.orgHandler,
      }
    })
  }

  if (action === 'team') {
    const { error } = checkSessionUser(req.session?.get('user'), logger, 'list team members')
    
    if (error) {
      return res.status(400).json({ message: error })
    }

    let data: any

    try {
      data = JSON.parse(req.body)
    } catch (error) {
      logger.send({ message: 'Bad request - malformed request data', error, severity: 'WARNING' })
      return res.status(400).json({ message: `045 -- Invalid request data` })
    }
 
    if (!data) {
      logger.send({ message: `Bad request - missing the data parameter`, severity: 'WARNING' })
      return res.status(400).json({ message: `003 -- Missing parameters` })
    }
 
    const memberIds = data.memberIds
    const teamId = data.teamId

    if (!memberIds || !Array.isArray(memberIds) || memberIds.length === 0) {
      logger.send({ message: 'Bad request - malformed memberIds', severity: 'WARNING' })
      return res.status(400).json({ message: `046 -- Invalid request` })
    }

    if (!teamId || typeof teamId !== 'string' || teamId.length !== 40) {
      logger.send({ message: 'Bad request - malformed teamId', severity: 'WARNING' })
      return res.status(400).json({ message: `046 -- Invalid request` })
    }

    const areMembersValid = memberIds.reduce((acc, memberId) => {
      if (!memberId || typeof memberId !== 'string' || memberId.length !== 42) {
        return false
      }
      return acc
    }, true)

    if (!areMembersValid) {
      logger.send({ message: 'Bad request - malformed teamId(s) are included', severity: 'WARNING' })
      return res.status(400).json({ message: `046 -- Invalid request` })
    }

    let users
    try {
      users = await faunaGetUsersbyAccountIds(memberIds)
      if (!users?.data?.length) {
        logger.send({ message: `Didn't find any of the included members`, db: 'fauna', severity: 'FATAL' })
        return res.status(400).json({ message: `062 -- Bad request` })
      }
    } catch (error) {
      if (error && error.name === 'NotFound') {
        logger.send({ message: `Didn't find some of the included members`, db: 'fauna', severity: 'ERROR' })
        return res.status(400).json({ message: `062 -- Bad request` })
      } else {
        logger.send({ message: `Error while querying team member data`, error, db: 'fauna' })
        return res.status(500).json({ message: `063 -- Database error while fetching team data` })
      }
    }

    let dynaUsers
    try {
      dynaUsers = await dbQueryUsersByAccountIds(users.data.map(user => user.data.email))
      if (!dynaUsers?.length) {
        logger.send({ message: `All of the team members exists in FanuaDB but doesn't in Dynamo`, severity: 'FATAL' })
        return res.status(500).json({ message: `063 -- Database error while fetching team data` })
      }
    } catch (error) {
      logger.send({ message: `Error while querying team member data`, error, db: 'dynamo' })
      return res.status(500).json({ message: `063 -- Database error while fetching team data` })
    }

    let team
    try {
      const memberStatusById = memberIds.reduce((acc, memberId) => {
        return {
          ...acc,
          [memberId]: {}
        }
      }, {})

      users.data.forEach(user => {
        memberStatusById[user.data.email].status = user.data.status
        memberStatusById[user.data.email].admin = Boolean(user.data.teams[teamId].admin)
        memberStatusById[user.data.email].time = user.data.status === 'invited' ? user.data.inviteExpiryStart : user.data.confirmedAt
      })

      team = dynaUsers.map(dynaUser => {
        const member = dynaUser.Items[0]
        return {
          email: member.email.S,
          name: member.name.S,
          accountId: member.accountId.S,
          status: memberStatusById[member.accountId.S].status,
          admin: memberStatusById[member.accountId.S].admin,
          time: memberStatusById[member.accountId.S].time
        }
      })
    } catch (error) {
      logger.send({ message: `Error while processing team member data`, error, severity: 'FATAL' })
      return res.status(500).json({ message: `063 -- Data integrity error in stored team data` })
    }

    return res.status(200).json({
      message: 'OK',
      team
    })
  }

  if (action === 'removeuser') {
    const { error, accountId, sender } = checkSessionUser(req.session?.get('user'), logger)
    
    if (error) {
      return res.status(400).json({ message: error })
    }

    let data: any

    try {
      data = JSON.parse(req.body)
    } catch (error) {
      logger.send({ message: 'Bad request - malformed request data', error, severity: 'WARNING' })
      return res.status(400).json({ message: `045 -- Invalid request data` })
    }
 
    if (!data) {
      logger.send({ message: `Bad request - missing the data parameter`, severity: 'WARNING' })
      return res.status(400).json({ message: `003 -- Missing parameters` })
    }
 
    const memberId = data.memberId
    const teamId = data.teamId

    if (!memberId || typeof memberId !== 'string' || memberId.length !== 42) {
      logger.send({ message: 'Bad request - malformed memberId', severity: 'WARNING' })
      return res.status(400).json({ message: `046 -- Invalid request` })
    }

    if (!teamId || typeof teamId !== 'string' || teamId.length !== 40) {
      logger.send({ message: 'Bad request - malformed teamId', severity: 'WARNING' })
      return res.status(400).json({ message: `046 -- Invalid request` })
    }
        
    const { authorized, error: authError, notFound } = await authorizeTeamAdmin(accountId, teamId, logger)

    if (authError) {
      return res.status(500).json({ message: `065 -- Database error while removing the user` })
    } else if (notFound) {
      return res.status(400).json({ message: `047 -- Not found` })
    } else if (!authorized) {
      return res.status(400).json({ message: `064 -- Not authorized` })
    }

    let userToRemove
    try {
      userToRemove = await faunaGetUserByAccountId(memberId)
    } catch (error) {
      if (error && error.name === 'NotFound') {
        logger.send({ message: `The user to remove was not found`, db: 'fauna', severity: 'FATAL' })
        return res.status(400).json({ message: `056 -- Bad request` })
      } else {
        logger.send({ message: `Error while querying the user to remove`, error, db: 'fauna' })
        return res.status(500).json({ message: `065 -- Database error while removing the user` })
      }
    }

    let team
    try {
      team = await faunaGetTeamByTeamId(teamId)
    } catch (error) {
      if (error && error.name === 'NotFound') {
        logger.send({ message: `The team to remove the user from doesn't exists`, db: 'fauna', severity: 'FATAL' })
        return res.status(400).json({ message: `058 -- Internal error` })
      } else {
        logger.send({ message: `Error while querying the user to be removed`, error, db: 'fauna' })
        return res.status(500).json({ message: `065 -- Database error while removing the user` })
      }
    }

    let dynaUser
    try {
      dynaUser = await dbQueryUserByAccountId(userToRemove.data.email)
      if (!dynaUser.Items[0]) {
        logger.send({ message: `The user to remove exists in FanuaDB but doesn't in Dynamo`, severity: 'FATAL' })
        return res.status(500).json({ message: `065 -- Database error while removing user` })
      }
    } catch (error) {
      logger.send({ message: `Error while querying the user to be removed`, error, db: 'dynamo' })
      return res.status(500).json({ message: `065 -- Database error while removing the user` })
    }

    dynaUser = dynaUser.Items[0]

    const { error: faunaError } = await faunaRollbackTeamMember(userToRemove, team, logger, 'removing')

    if (faunaError) {
      return res.status(500).json({ message: `065 -- Database error while removing the user` })
    }

    const { error: dynamoError } = await dbRollbackTeamMember(dynaUser.email.S, dynaUser.groupId.S, logger, 'removing')

    if (dynamoError) {
      // try to save the situation
      try {
        const { orgId, email, confirmedAt } = userToRemove.data
        await faunaPutTeamMemberBack({
          orgId,
          teamId,
          accountId: email,
          confirmedAt,
          team
        })
      } catch (error) {
        logger.send({ message: `Failed to put back team member to FaunaDB after failed removal from DynamoDB`, error, db: 'fauna', severity: 'FATAL' })
      }
      return res.status(500).json({ message: `065 -- Database error while removing the user` })
    }

    try {
      await sendTeamUserRemovedNotification(dynaUser.email.S, dynaUser.name.S, sender, team.data.teamHandler)
    } catch (error) {
      logger.send({ message: `Failed to deliver team user removal notification email`, email: dynaUser.email.S, error })
    }

    return res.status(200).json({ message: 'OK' })
  }

  return res.end() // just to make sure it won't hang in some weird an mystical case
})

// -------------------------- HELPER METHODS -----------------------------

const checkSessionUser = (sessionUser, logger, action: string = 'list team members') => {
  if (!sessionUser) {
    logger.send({ message: `Attempt to ${action} without a logged in user`, severity: 'WARNING' })
    return { error: `032 -- Invalid session data` }
  }

  const { secret, accountId, orgData, teamData, userEmail } = sessionUser

  if (!secret) {
    logger.send({ message: `Attempt to ${action} with a logged in user without a secret`, severity: 'WARNING' })
    return { error: `032 -- Invalid session data` }
  }

  if (!accountId) {
    logger.send({ message: `Attempt to ${action} without an accountId`, severity: 'WARNING' })
    return { error: `032 -- Invalid session data` }
  }

  if (!orgData) {
    logger.send({ message: `Attempt to ${action} without organization data`, severity: 'WARNING' })
    return { error: `032 -- Invalid session data` }
  }

  if (userEmail && (typeof userEmail !== 'string' || !userEmail.length || userEmail.length > 100) || !isValidByProEmailValidator(userEmail)) {
    logger.send({ message: 'Bad request - invalid sender email', severity: 'FATAL' })
    return { error: `032 -- Invalid session data` }
  }

  return { accountId, orgData, teamData, sender: userEmail }
}

async function* inviteMembers(members, sender, teamData, orgData, logger) {
  const { orgDisplayName, orgHandler, orgId } = orgData
  const { teamDisplayName, teamHandler, teamId } = teamData
  
  for (let member of members) {
    const email = member.email
    const groupId = orgHandler + '/' + teamHandler
    const { appEnvironment, id: inviteToken, link: invitationLink } = getEmailActionData('invite')
    let accountId, user, team, reason = ''
    
    // to avoid excessive nested if-else statements and dislocated catch clauses needed by handling the 3 different try statements
    // it's much more readable in this linear fashion even if the labeled statement and break is a bit hacky
    // the problem here is that if we yield earlier then the last statement but keep a general yield at the end
    // the yield in the error handling would simply resume exectuing from there in the next turn
    OPERATIONS: {
      try {
        const registered = await dbGetUser(email, groupId)
        if (registered.Item) {
          logger.send({ message: `The invited user already exists in the team`, email, db: 'dynamo' })
          reason = 'EXISTS'
          break OPERATIONS
        }
      } catch (error) {
        logger.send({ message: `Error while checking if invited user already exists`, email, error, db: 'dynamo' })
        reason = 'DB'
        break OPERATIONS
      }

      try {
        accountId = await dbSignup(email, member.name, groupId)
      } catch (error) {
        logger.send({ message: `Error while creating a new invited user`, email, error, db: 'dynamo' })
        reason = 'DB'
        break OPERATIONS
      }

      try {
        const [fUser, fTeam] = await faunaCreateInvitedUser({ appEnvironment, accountId, inviteToken, teamId, orgId })
        user = fUser
        team = fTeam
      } catch (error) {
        logger.send({ message: `Failed to create an invited user`, email, error, db: 'fauna' })
        console.log(error)
        await dbRollbackTeamMember(email, groupId, logger)
        reason = 'DB'
        break OPERATIONS
      }

      try {
        await sendTeamInvitation(member.email, member.name, sender, invitationLink, teamDisplayName, teamHandler, orgDisplayName, orgHandler) //TODO add the rest of the parameters
      } catch (error) {
        logger.send({ message: `Failed to deliver invitation email`, email, error })
        await dbRollbackTeamMember(email, groupId, logger)
        await faunaRollbackTeamMember(user, team, logger)
        reason = 'DELIVERY'
        break OPERATIONS
      }

      logger.send({ message: `Invitation successful`, email })
    }

    yield { email, error: reason }
  }
}

// We need to check the priviliges of the user, not because we can't trust the data stored in the session cookie
// but because their rights might have changed since the setting of the cookie, which we can't update with something
// like a server push, nor even if we could should we trust it happens 100% succesfully all the time.
const authorizeTeamAdmin = async (accountId, teamId, logger) => {
  try {
    const user: any = await faunaGetUserByAccountId(accountId)
    if (!user.data.teams) {
      logger.send({ message: `Corrupted user data found while checking the team admin authorization: no teams`, db: 'fauna', severity: 'FATAL' })
      return { error: true }
    }
    return { authorized: user.data.teams[teamId].admin }
  } catch (error) {
    if (error && error.name === 'NotFound') {
      logger.send({ message: `Didn't find the user in the DB that initiated the request`, db: 'fauna', severity: 'ERROR' })
      return { notFound: true }
    } else {
      logger.send({ message: `Error while querying team admin user data for authorization checking.`, error, db: 'fauna' })
      return { error: true }
    }
  }
}