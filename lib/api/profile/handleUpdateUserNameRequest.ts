import { authorizeOwnUser, checkSessionUser, validateRequestData, validateName } from '../general'
import { query as q } from 'faunadb'

export const handleUpdateUserNameRequest = async (req, logger): Promise<any> => {
  let vr //validation result
  const { sessionError, accountId, userEmail, ref } = checkSessionUser(req.session?.get('user'), logger)

  if (sessionError) {
    return { status: 400, message: sessionError }
  }
  vr = await authorizeOwnUser({ accountId, email: userEmail, ref: q.Ref(q.Collection('Users'), ref['@ref'].id), logger })
  if (!vr.OK) return { status: vr.status, message: vr.message }

  const { dynamoUser } = vr

  logger.config({
    by: accountId
  })

  vr = validateRequestData(req, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  const { data } = vr
  const name = data.name

  vr = validateName(name, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  

  logger.send({ message: `Success` })
  return { status: 200, message: 'OK'}
}