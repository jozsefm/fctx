import { query as q } from 'faunadb'
import { v4 as uuidv4 } from 'uuid'
import { isEmailBurner } from 'burner-email-providers'
import withSession from "lib/session"
import isAuthorized from 'lib/devAuthorizer'
import { getLogger } from 'lib/logger'
import { faunaGetOrgbyOrgId, faunaGetTeambyTeamId, faunaGetTeamsbyTeamIds, faunaCreateInvitedUser, serverClient, sessionClient, faunaRollbackInvitation } from 'lib/faunaDb'
import { CONFIRMED, UNCONFIRMED } from 'constants/registrationStatus'
import br from 'lib/badRequest'
import { validPassword } from 'lib/passwordValidator'
import { isAllowed, resetLimit } from 'lib/rateLimiter'
import { normalize } from 'lib/normalizeString'
import { dbDeleteUser, dbGetUser, dbQueryUserByAccountId, dbRollbackInvitedUser, dbSignup } from 'lib/dynamoDb'
import { checkEmailParam, EMAIL_ERRORS } from 'lib/emailUtilsServerOnly'
import { getEmailActionData, sendTeamInvitation } from 'lib/sendEmail'
import { isValidByProEmailValidator } from 'lib/emailValidator'

const actionTypes = ['organization', 'invite']
const allowedMethods = ['GET', 'POST']

export default withSession(async (req, res) => {
  const action = req.query?.action as string // It can be a string[] as well per official type declaration
  const userId = req.session?.get('user')?.id
  const userType = userId ? 'registered' : 'anonim'
  const identity = userId || req.cookies['fcd-session-id']
  // TODO check userType and identity are valid befor setting them
  const logger = getLogger({ worker: 'MANAGEMENT', userType, identity })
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

  if (!identity || !userType) {
    logger.send({ message: `Access attempt without identity`, severity: 'WARNING' })
    return res.end()
  }

  if (action === 'organization') {
    const { error, accountId, orgData } = checkSessionUser(req.session?.get('user'), logger)
    const { orgId } = orgData
    // TODO maybe check if orgData is valid
    
    if (error) {
      return res.status(400).json({ message: error })
    }

    try {
      org = await faunaGetOrgbyOrgId(orgId)
      if (!Object.keys(org?.data?.teams)?.length) {
        logger.send({ message: `Invalid organization data`, db: 'fauna', severity: 'FATAL' })
        return res.status(500).json({ message: `035 -- Invalid org data in FaunaDB` })
      }
    } catch (error) {
      if (error && error.name === 'NotFound') {
        logger.send({ message: `The organization: ${orgId} saved in user session for account: ${accountId} was not found in the database`, severity: 'FATAL' })
        return res.status(400).json({ message: `042 -- Non existing organization` })
      } else {
        logger.send({ message: `Error while querying organization by orgId: ${orgId}, using accountId: ${accountId}`, error, db: 'fauna' })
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
        logger.send({ message: `Error while querying the teams of the organization: ${orgId}, using accountId: ${accountId}`, error, db: 'fauna' })
        return res.status(500).json({ message: `043 -- Database error while getting the team data` })
      }
    }

    try {
      admins = await Promise.all(teams.map(team => {
        return Promise.all(Object.keys(team.data.admins).map(adminId => {
          return dbQueryUserByAccountId(adminId)
        }))
      }))
      if (!admins.length) {
        logger.send({ message: `No users were found in DynamoDB that are stored as team admins in FaunaDB`, severity: 'FATAL' })
        return res.status(500).json({ message: `044 -- Invalid team data` })
      }
      teams = teams.map((team, ti) => {
        return {
          ...team.data,
          admins: Object.keys(team.data.admins).map((_, ai) => { // to replace the ids coming from Fanua with the real addresses stored in Dynamo
            return admins[ti][ai].Items[0].email.S
          })
        }
      })
    } catch (error) {
      logger.send({ message: `Error while querying the teams of the organization: ${orgId}, using accountId: ${accountId}`, error, db: 'dynamo' })
      return res.status(500).json({ message: `043 -- Database error while getting the team data` })
    }

    return res.status(200).json({ teams, orgName: org.data.orgDisplayName })
  }

  if (action === 'invite') {
    //TODO reatelimit this call by session user. 
    const { error, orgData, sender } = checkSessionUser(req.session?.get('user'), logger)
    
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
      return res.status(400).send(br('003', 'Missing parameters'))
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
      team = await faunaGetTeambyTeamId(teamId)
    } catch (error) {
      if (error && error.name === 'NotFound') {
        logger.send({ message: `The team was not found in the database`, severity: 'FATAL' })
        return res.status(400).json({ message: `050 -- Non existing team` })
      } else {
        logger.send({ message: `FaunaDB error while querying a team`, error })
        return res.status(500).json({ message: `051 -- Database error while getting the team data` })
      }
    }

    let failed = [], system = [], existing = []
    if (emails.valid.length) {
      const teamData = {
        teamDisplayName: team.data.teamDisplayName,
        teamHandler: team.data.teamHandler,
        teamId: team.data.teamId
      }
      for await (let result of inviteMembers(emails.valid, sender, teamData, orgData, logger)) {
        const { email, error } = result
        if (error) {
          const category = error === 'DELIVERY' ? failed : error === 'DB' ? system : existing
          category.push(email)
        }
      }
    }

    const delivered = members.length - emails.burner.length - failed.length - system.length - existing.length

    return res.status(200).json({ message: 'processed', failed, system, existing, burner: emails.burner, delivered })
  }
  
  return res.end() // just to make sure it won't hang in some weird an mystical case
})

// -------------------------- HELPER METHODS -----------------------------

const checkSessionUser = (sessionUser, logger) => {
  if (!sessionUser) {
    logger.send({ message: `Attempt to list team members without a logged in user`, severity: 'WARNING' })
    return { error: `032 -- Invalid session data` }
  }

  const { secret, accountId, orgData, teamData, userEmail } = sessionUser

  if (!secret) {
    logger.send({ message: `Attempt to list team members with a logged in user without a secret`, severity: 'WARNING' })
    return { error: `032 -- Invalid session data` }
  }

  if (!accountId) {
    logger.send({ message: `Attempt to list team members without an accountId`, severity: 'WARNING' })
    return { error: `032 -- Invalid session data` }
  }

  if (!orgData) {
    logger.send({ message: `Attempt to list team members without organization data`, severity: 'WARNING' })
    return { error: `032 -- Invalid session data` }
  }

  if (userEmail && (typeof userEmail !== 'string' || !userEmail.length || userEmail.length > 100) || !isValidByProEmailValidator(userEmail)) {
    logger.send({ message: 'Bad request - invalid sender email', severity: 'FATAL' })
    return { error: `032 -- Invalid session data` }
  }

  return { accountId, orgData, teamData, sender: userEmail }
}

async function* inviteMembers(members, sender, teamData, orgData, logger) {
  const { orgDisplayName, orgHandler } = orgData
  const { teamDisplayName, teamHandler, teamId } = teamData
  
  for (let member of members) {
    const email = member.email
    const groupId = orgHandler + '/' + teamHandler
    const { appEnvironment, id: inviteToken, link: invitationLink } = getEmailActionData('invite')
    let accountId, user, team, error = ''
    
    // to avoid excessive nested if-else statements and dislocated catch clauses needed by handling the 3 different try statements
    // it's much more readable in this linear fashion even if the labeled statement and break is a bit hacky
    // the problem here is that if we yield earlier then the last statement but keep a general yield at the end
    // the yield in the error handling would simply resume exectuing from there in the next turn
    OPERATIONS: {
      try {
        const registered = await dbGetUser(email, groupId)
        if (registered.Item) {
          logger.send({ message: `The invited user already exists in the team`, email, error, db: 'dynamo' })
          error = 'EXISTS'
          break OPERATIONS
        }
      } catch (error) {
        logger.send({ message: `Error while checking if invited user already exists`, email, error, db: 'dynamo' })
        error = 'DB'
        break OPERATIONS
      }

      try {
        accountId = await dbSignup(email, member.name, groupId)
      } catch (error) {
        logger.send({ message: `Error while creating a new invited user`, email, error, db: 'dynamo' })
        error = 'DB'
        break OPERATIONS
      }

      try {
        const [fUser, fTeam] = await faunaCreateInvitedUser({ appEnvironment, accountId, inviteToken, teamId, teamHandler })
        user = fUser
        team = fTeam
      } catch (error) {
        logger.send({ message: `Failed to create an invited user`, email, error, db: 'fauna' })
        console.log(error)
        await dbRollbackInvitedUser(email, groupId, logger)
        error = 'DB'
        break OPERATIONS
      }

      try {
        await sendTeamInvitation(member.email, member.name, sender, invitationLink, teamDisplayName, teamHandler, orgDisplayName, orgHandler) //TODO add the rest of the parameters
      } catch (error) {
        logger.send({ message: `Failed to deliver invitation email`, email, error })
        await dbRollbackInvitedUser(email, groupId, logger)
        await faunaRollbackInvitation(user, team, logger)
        error = 'DELIVERY'
        break OPERATIONS
      }

      logger.send({ message: `Invitation successful`, email })
    }

    yield { email, error }
  }
}