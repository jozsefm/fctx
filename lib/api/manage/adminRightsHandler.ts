import { dbQueryUserByAccountId } from "lib/dynamoDb"
import { faunaGetUserByAccountId, faunaCreateInvitedUser, faunaUpdateInvitedUser, faunaChangeTeamAdminStatus } from "lib/faunaDb"
import { normalize } from "lib/normalizeString"
import { getEmailActionData, sendTeamInvitation } from "lib/sendEmail"
import { authorizeOrgAdmin, authorizeTeamAdmin, checkSessionUser, validateMemberId, validatePromoteParam, validateRequestData, validateTeamDisplayName, validateTeamId } from "./general"

export const handleChangeAdminRightsRequest = async (req, logger) => {
  let vr //validation result
  const { sessionError, accountId, sender, orgData } = checkSessionUser(req.session?.get('user'), logger)
  
  if (sessionError) {
    return { status: 400, message: sessionError }
  }

  vr = validateRequestData(req, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  const { data } = vr
  const memberId = data.memberId
  const teamId = data.teamId
  const promote = data.promote

  vr = validateMemberId(memberId, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  vr = validateTeamId(teamId, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  vr = validatePromoteParam(promote, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }
  
  vr = await authorizeOrgAdmin(accountId, orgData.orgId, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  vr = await authorizeTeamAdmin(accountId, teamId, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  logger.config({
    action: (promote ? 'give ' : 'remove ') + 'team admin rights',
    teamId,
    on: memberId,
    by: accountId
  })

  let user
  try {
    user = await faunaGetUserByAccountId(memberId)
  } catch (error) {
    if (error && error.name === 'NotFound') {
      logger.send({ message: `The user to invite was not found`, db: 'fauna', severity: 'FATAL' })
      return { status: 400, message: `056 -- Bad request` }
    } else {
      logger.send({ message: `Error while querying the user to invite`, error, db: 'fauna' })
      return { status: 500, message: `068 -- Database error` }
    }
  }

  try {
    await faunaChangeTeamAdminStatus({ user, teamId, isAdmin: promote })
  } catch (error) {
    logger.send({ message: `Failed to update the user`, error, db: 'fauna' })
    return { status: 500, message: `068 -- Database error` }
  }

  logger.send({ message: `Success` })
  return { status: 200, message: 'OK' }
}