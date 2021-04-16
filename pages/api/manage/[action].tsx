import { query as q } from 'faunadb'
import { v4 as uuidv4 } from 'uuid'
import { isEmailBurner } from 'burner-email-providers'
import withSession from "../../../lib/session"
import isAuthorized from '../../../lib/devAuthorizer'
import { getLogger } from '../../../lib/logger'
import { faunaGetOrgbyOrgId, faunaGetTeambyTeamId, faunaGetTeamsbyTeamIds, serverClient, sessionClient } from '../../../lib/faunaDb'
import { CONFIRMED, UNCONFIRMED } from '../../../constants/registrationStatus'
import br from '../../../lib/badRequest'
import { validEmail } from '../../../lib/emailValidator'
import { validPassword } from '../../../lib/passwordValidator'
import { isAllowed, resetLimit } from 'lib/rateLimiter'
import { normalize } from 'lib/normalizeString'
import { dbQueryUserByAccountId } from 'lib/dynamoDb'

const actionTypes = ['team']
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

  if (action === 'team') {
    const sessionUser = req.session?.get('user')

    if (!sessionUser) {
      logger.send({ message: `Attempt to list team members without a logged in user`, severity: 'WARNING' })
      return res.status(400).json({ message: `032 -- Invalid session data` })
    }

    const { secret, accountId, orgId } = sessionUser
    
    if (!secret) {
      logger.send({ message: `Attempt to list team members with a logged in user without a secret`, severity: 'WARNING' })
      return res.status(400).json({ message: `032 -- Invalid session data` })
    }

    if (!accountId) {
      logger.send({ message: `Attempt to list team members without an accountId`, severity: 'WARNING' })
      return res.status(400).json({ message: `032 -- Invalid session data` })
    }

    if (!orgId) {
      logger.send({ message: `Attempt to list team members without a orgId`, severity: 'WARNING' })
      return res.status(400).json({ message: `032 -- Invalid session data` })
    }

    try {
      org = await faunaGetOrgbyOrgId(orgId)
      if (!org?.data?.teams?.length) {
        return res.status(500).json({ message: `035 -- Invalid org data in FaunaDB`, severity: 'FATAL' })
      }
    } catch (error) {
      if (error && error.name === 'NotFound') {
        logger.send({ message: `The organization: ${orgId} saved in user session for account: ${accountId} was not found in the database`, severity: 'FATAL' })
        return res.status(400).json({ message: `042 -- Non existing organization` })
      } else {
        logger.send({ message: `FaunaDB error while querying organization by orgId: ${orgId}, using accountId: ${accountId}`, error })
        return res.status(500).json({ message: `033 -- Database error while getting organization data` })
      }
    }

    try {
      teams = await faunaGetTeamsbyTeamIds(org.data.teams)
      if (!teams.length) {
        return res.status(500).json({ message: `035 -- Invalid org data in FaunaDB`, severity: 'FATAL' })
      }
    } catch (error) {
      if (error && error.name === 'NotFound') {
        logger.send({ message: `Some teams were not found in the database`, severity: 'FATAL' })
        return res.status(400).json({ message: `034 -- Non existing team` })
      } else {
        logger.send({ message: `FaunaDB error while querying the teams of the organization: ${orgId}, using accountId: ${accountId}`, error })
        return res.status(500).json({ message: `043 -- Database error while getting the team data` })
      }
    }

    try {
      admins = await Promise.all(teams.map(team => {
        return Promise.all(team.data.admins.map(adminId => {
          return dbQueryUserByAccountId(adminId)
        }))
      }))
      if (!admins.length) {
        return res.status(500).json({ message: `044 -- Invalid team data in FaunaDB`, severity: 'FATAL' })
      }
      teams = teams.map((team, ti) => {
        const adminEmails = []
        return {
          ...team.data,
          admins: team.data.admins.map((_, ai) => {
            return admins[ti][ai].Items[0].email.S
          })
        }
      })
    } catch (error) {
      if (error && error.name === 'NotFound') {
        logger.send({ message: `Some teams were not found in the database`, severity: 'FATAL' })
        return res.status(400).json({ message: `034 -- Non existing team` })
      } else {
        logger.send({ message: `FaunaDB error while querying the teams of the organization: ${orgId}, using accountId: ${accountId}`, error })
        return res.status(500).json({ message: `043 -- Database error while getting the team data` })
      }
    }

    return res.status(200).json({ teams, orgName: org.data.orgDisplayName })

    // return res.end() // just to make sure it won't hang in some weird an mystical case
  }
})