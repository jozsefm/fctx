import { dynamoRenameTeam } from "lib/dynamoDb"
import { faunaRenameTeam, faunaGetTeamByTeamId } from "lib/faunaDb"
import { normalize } from "lib/normalizeString"
import { checkSessionUser, authorizeTeamAdmin, validateTeamDisplayName, validateRequestData, validateTeamId } from "../general"

export const handleRenameTeamRequest = async (req, logger) => {
  let vr //validation result
  const { sessionError, accountId, orgData } = checkSessionUser(req.session?.get('user'), logger)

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

  vr = validateTeamDisplayName(teamDisplayName, logger)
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
    logger.send({ message: `Failed to update`, error, db: 'fauna' })
    return { status: 500, message: '072 -- Database error' }
  }

  try {
    await dynamoRenameTeam(orgHandler, teamHandler, team.data.teamHandler, logger)
  } catch (error) {
    logger.send({ message: `Failed to update`, error, db: 'dynamo' })

    try {
      await faunaRenameTeam(team, team.data.teamDisplayName, team.data.teamHandler)
    } catch (error) {
      logger.send({ message: `Failed roll back fauna team data after failed dynamo db update`, error, db: 'fauna', severity: 'FATAL' })
    }
    
    return { status: 500, message: '072 -- Database error' }
  }

  logger.send({ message: `Success` })
  return { status: 200, message: 'OK' }
}