import { dynamoRenameTeam } from 'lib/server/dynamoDb'
import { faunaRenameTeam, faunaGetTeamByTeamId } from 'lib/server/faunaDb'
import { normalize } from 'lib/normalizeString'
import { checkSessionUser, authorizeTeamAdmin, validateDisplayName, validateRequestData, validateTeamId } from '../general'

export const handleRenameTeamRequest = async (req, logger) => {
  let vr //validation result
  const sessionUser = req.session?.get('user')
  const { sessionError, accountId, orgData } = checkSessionUser({ sessionUser, logger })

  if (sessionError) {
    return { status: 400, message: sessionError }
  }

  vr = validateRequestData(req, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  const { data } = vr
  const { teamDisplayName, teamId } = data
  const { orgHandler } = orgData
  const teamHandler = normalize(teamDisplayName)

  vr = validateTeamId(teamId, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  vr = await authorizeTeamAdmin(accountId, teamId, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  vr = validateDisplayName(teamDisplayName, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  logger.config({
    teamId,
    teamDisplayName,
    by: accountId
  })

  let team
  try {
    team = await faunaGetTeamByTeamId(teamId)
    await faunaRenameTeam(team, teamDisplayName, teamHandler)
  } catch (error) {
    logger.send({ message: `Failed to get or update team data`, error, db: 'fauna' })
    return { status: 500, message: '072 -- Database error' }
  }

  try {
    await dynamoRenameTeam(team.data.members, orgHandler, teamHandler)
  } catch (error) {
    logger.send({ message: `Failed to update`, error, db: 'dynamo' })

    try {
      await faunaRenameTeam(team, team.data.teamDisplayName, team.data.teamHandler)
    } catch (error) {
      logger.send({ message: `Failed roll back fauna team data after failed dynamo db update`, error, db: 'fauna', severity: 'FATAL' })
    }

    return { status: 500, message: '072 -- Database error' }
  }

  req.session.set('user', {
    ...sessionUser,
    teamData: {
      ...sessionUser.teamData,
      teamDisplayName,
      teamHandler
    }
  })
  await req.session.save()

  logger.send({ message: `Success` })
  return { status: 200, message: 'OK' }
}