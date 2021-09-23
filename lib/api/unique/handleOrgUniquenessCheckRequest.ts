import { faunaCheckIfOrgIsUnique } from 'lib/server/faunaDb'
import { authorizeOrgAdmin, checkSessionUser, validateHandler, validateRequestData } from '../general'

export const handleOrgUniquenessCheckRequest = async (req, logger) => {
  let vr //validation result
  const { sessionError, accountId, orgData } = checkSessionUser({ sessionUser: req.session?.get('user'), logger })
  
  if (sessionError) {
    return { status: 400, message: sessionError }
  }

  vr = validateRequestData(req, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }
  
  const { data } = vr
  const { newHandler } = data
  const { orgId } = orgData

  vr = await authorizeOrgAdmin(accountId, orgId, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }
  
  vr = validateHandler(newHandler, 'organization', logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  logger.config({
    orgId,
    newHandler,
    by: accountId
  })

  let isUnique
  try {
    isUnique = await faunaCheckIfOrgIsUnique(newHandler)
  } catch (error) {
    logger.send({ message: `Failed to check if the org handler is unique`, error, db: 'fauna' })
    return { status: 500, message: '071 -- Database error' }
  }
  
  logger.send({ message: `Success` })
  return { status: 200, message: 'OK', unique: isUnique }
}