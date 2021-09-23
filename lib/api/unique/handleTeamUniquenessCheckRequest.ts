import { faunaCheckIfTeamHandlerIsUnique } from 'lib/server/faunaDb'
import { authorizeTeamAdmin, checkSessionUser, validateHandler, validateRequestData, validateTeamId } from '../general'

export const handleTeamUniquenessCheckRequest = async (req, logger) => {
  let vr //validation result
  const { sessionError, accountId, orgData } = checkSessionUser({ sessionUser: req.session?.get('user'), logger })
  
  if (sessionError) {
    return { status: 400, message: sessionError }
  }

  vr = validateRequestData(req, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }
  
  const { data } = vr
  const { teamId, newHandler } = data

  vr = validateTeamId(teamId, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }
  
  vr = await authorizeTeamAdmin(accountId, teamId, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }
  
  vr = validateHandler(newHandler, 'team', logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  const { orgId } = orgData

  logger.config({
    teamId,
    orgId,
    newHandler,
    by: accountId
  })

  let isUnique
  try {
    isUnique = await faunaCheckIfTeamHandlerIsUnique(orgId, newHandler)
  } catch (error) {
    logger.send({ message: `Failed to check if the team handler is unique`, error, db: 'fauna' })
    return { status: 500, message: '071 -- Database error' }
  }
  
  logger.send({ message: `Success` })
  return { status: 200, message: 'OK', unique: isUnique }
}