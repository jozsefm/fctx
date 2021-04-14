import { query as q } from 'faunadb'
import { v4 as uuidv4 } from 'uuid'
import { isEmailBurner } from 'burner-email-providers'
import withSession from "../../../lib/session"
import isAuthorized from '../../../lib/devAuthorizer'
import { getLogger } from '../../../lib/logger'
import { serverClient, sessionClient } from '../../../lib/faunaDb'
import { CONFIRMED, UNCONFIRMED } from '../../../constants/registrationStatus'
import br from '../../../lib/badRequest'
import { validEmail } from '../../../lib/emailValidator'
import { validPassword } from '../../../lib/passwordValidator'
import { isAllowed, resetLimit } from 'lib/rateLimiter'
import { normalize } from 'lib/normalizeString'
import { dbGetTeam } from 'lib/dynamoDb'

const actionTypes = ['team']
const allowedMethods = ['GET', 'POST']

export default withSession(async (req, res) => {
  const action = req.query?.action as string // It can be a string[] as well per official type declaration
  const userId = req.session?.get('user')?.id
  const userType = userId ? 'registered' : 'anonim'
  const identity = userId || req.cookies['fcd-session-id']
  // TODO check userType and identity are valid befor setting them
  const logger = getLogger({ worker: 'MANAGEMENT', userType, identity })
  let team, name, members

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

    const { secret, accountId, teamId } = sessionUser
    
    if (!secret) {
      logger.send({ message: `Attempt to list team members with a logged in user without a secret`, severity: 'WARNING' })
      return res.status(400).json({ message: `032 -- Invalid session data` })
    }

    if (!accountId) {
      logger.send({ message: `Attempt to list team members without an accountId`, severity: 'WARNING' })
      return res.status(400).json({ message: `032 -- Invalid session data` })
    }

    if (!teamId) {
      logger.send({ message: `Attempt to list team members without an teamId`, severity: 'WARNING' })
      return res.status(400).json({ message: `032 -- Invalid session data` })
    }

    try {
      team = await dbGetTeam(teamId)
      if (!team.Item) {
        logger.send({ message: `Tried to get non-existing team by teamId: ${teamId}, with accountId: ${accountId}`, severity: 'FATAL' })
        return res.status(400).json({ message: `034 -- Non existing team` })
      }
      name = team.Item.teamDisplayName
      members = team.Item.members
      if (!name || !members) {
        return res.status(500).json({ message: `035 -- Invalid team data in DB`, severity: 'FATAL' })
      }
      return res.status(200).json({ name, members })
    } catch (error) {
      logger.send({ message: `DynamoDB error while querying team by teamId: ${teamId}, using accountId: ${accountId}`, error })
      return res.status(500).json({ message: `033 -- Database error while getting the team data` })
    }
    return res.end() // just to make sure it won't hang in some weird an mystical case
  }
})