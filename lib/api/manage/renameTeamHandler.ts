import { faunaRenameTeam } from "lib/faunaDb"
import { normalize } from "lib/normalizeString"
import { checkSessionUser, authorizeTeamAdmin, validateTeamDisplayName, validateRequestData, validateTeamId } from "../general"

export const handleRenameTeamRequest = async (req, logger) => {
  let vr //validation result
  const { sessionError, accountId } = checkSessionUser(req.session?.get('user'), logger)

  if (sessionError) {
    return { status: 400, message: sessionError }
  }

  vr = validateRequestData(req, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  const { data } = vr
  const { teamDisplayName, teamId } = data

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

  try {
    await faunaRenameTeam(teamId, teamDisplayName, normalize(teamDisplayName))
  } catch (error) {
    logger.send({ message: `Failed to update`, error, db: 'fauna' })
    return { status: 500, message: '072 -- Database error' }
  }

  logger.send({ message: `Success` })
  return { status: 200, message: 'OK' }
}