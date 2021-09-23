import { dbQueryUserByAccountId } from "lib/server/dynamoDb"
import { faunaGetUserByAccountId, faunaUpdateInvitedUser } from "lib/server/faunaDb"
import { normalize } from "lib/normalizeString"
import { getEmailActionData, sendTeamInvitation } from "lib/server/sendEmail"
import { authorizeTeamAdmin, checkSessionUser, validateMemberId, validateRequestData, validateDisplayName, validateTeamId } from "../general"

export const handleResendInvitationRequest = async (req, logger) => {
  let vr //validation result
  const { sessionError, accountId, userEmail, orgData } = checkSessionUser({ sessionUser: req.session?.get('user'), logger })
  
  if (sessionError) {
    return { status: 400, message: sessionError }
  }

  vr = validateRequestData(req, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  const { data } = vr
  const memberId = data.memberId
  const teamId = data.teamId
  const teamDisplayName = data.teamName

  vr = validateMemberId(memberId, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  vr = validateTeamId(teamId, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  vr = validateDisplayName(teamDisplayName, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }
  
  vr = await authorizeTeamAdmin(accountId, teamId, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  const teamHandler = normalize(teamDisplayName)

  let user
  try {
    user = await faunaGetUserByAccountId(memberId)
  } catch (error) {
    if (error && error.name === 'NotFound') {
      logger.send({ message: `The user to invite was not found`, db: 'fauna', severity: 'FATAL' })
      return { status: 400, message: `056 -- Bad request` }
    } else {
      logger.send({ message: `Error while querying the user to invite`, error, db: 'fauna' })
      return { status: 500, message: `065 -- Database error while inviting the user` }
    }
  }

  let dynaUser
  try {
    dynaUser = await dbQueryUserByAccountId(memberId)
    if (!dynaUser.Items[0]) {
      logger.send({ message: `The user to invite exists in FanuaDB but doesn't in Dynamo`, severity: 'FATAL' })
      return { status: 500, message: `065 -- Database error while inviting user` }
    }
  } catch (error) {
    logger.send({ message: `Error while querying the user to be invited`, error, db: 'dynamo' })
    return { status: 500, message: `065 -- Database error while inviting the user` }
  }

  dynaUser = dynaUser.Items[0]
  
  const { appEnvironment, id: inviteToken, link: invitationLink } = getEmailActionData('invite')
  const { orgDisplayName, orgHandler } = orgData

  try {
    await faunaUpdateInvitedUser({ appEnvironment, user, inviteToken })
  } catch (error) {
    logger.send({ message: `Failed to update the user`, email: dynaUser.email.S, error, db: 'fauna', teamHandler, orgHandler, accountId })
    return { status: 500, message: `065 -- Database error while inviting the user` }
  }

  try {
    sendTeamInvitation(dynaUser.email.S, dynaUser.name.S, userEmail, invitationLink, teamDisplayName, teamHandler, orgDisplayName, orgHandler)
  } catch (error) {
    logger.send({ message: `Failed to deliver the invitation email`, email: dynaUser.email.S, error, teamHandler, orgHandler, accountId })
    return { status: 500, message: `068 -- Delivery failed` }
  }

  logger.send({ message: `Success`, email: dynaUser.email.S, teamHandler, orgHandler, accountId })
  return { status: 200, message: 'OK' }
}