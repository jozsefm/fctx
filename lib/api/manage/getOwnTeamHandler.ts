import { faunaGetTeamByTeamId } from "lib/server/faunaDb"
import { checkSessionUser, authorizeTeamAdmin } from "../general"
import { getDetailedTeamData } from "./general"

export const handleGetOwnTeamRequest = async (req, logger) => {
  let vr //validation result
  const { sessionError, accountId, teamData } = checkSessionUser({ sessionUser: req.session?.get('user'), logger, checkTeam: true })
  
  if (sessionError) {
    return { status: 400, message: sessionError }
  }

  const { teamId } = teamData

  vr = await authorizeTeamAdmin(accountId, teamId, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  logger.config({
    teamId,
    by: accountId
  })

  let dbTeam
  try {
    dbTeam = await faunaGetTeamByTeamId(teamId)
  } catch (error) {
    if (error && error.name === 'NotFound') {
      logger.send({ message: `The team stored for team admin user doesn't exists`, db: 'fauna', severity: 'FATAL' })
      return { status: 400, message: `069 -- Internal error` }
    } else {
      logger.send({ message: `Error while querying the team for team admin`, error, db: 'fauna' })
      return { status: 500, message: `070 -- Database error while fetching team data` }
    }
  }

  let memberIds
  try {
    memberIds = Object.keys(dbTeam.data.members)
  } catch (error) {
    logger.send({ message: `Error while processing team member data`, error, severity: 'FATAL' })
    return { status: 500, message: `063 -- Data integrity error in stored team data` }
  }

  const { status, message, team } = await getDetailedTeamData(memberIds, teamId, logger)
  if (status) {
    return { status, message }
  }

  logger.send({ message: `Success` })
  return {
    status: 200, message: 'OK', ownTeam: {
      teamDisplayName: dbTeam.data.teamDisplayName,
      maxMembers: dbTeam.data.maxMembers,
      members: team,
      teamId,
  } }
}