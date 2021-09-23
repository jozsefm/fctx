import { authorizeOwnUser, checkSessionUser, validateRequestData, validateName } from '../general'
import { query as q } from 'faunadb'
import { dynamoUpdateUserName } from 'lib/server/dynamoDb'

export const handleUpdateUserNameRequest = async (req, logger): Promise<any> => {
  let vr //validation result
  const sessionUser = req.session?.get('user')
  const { sessionError, accountId, userEmail, ref } = checkSessionUser({ sessionUser, logger })

  if (sessionError) {
    return { status: 400, message: sessionError }
  }
  vr = await authorizeOwnUser({ accountId, email: userEmail, ref: q.Ref(q.Collection('Users'), ref['@ref'].id), logger })
  if (!vr.OK) return { status: vr.status, message: vr.message }

  const { dynaUser } = vr

  logger.config({
    by: accountId
  })

  vr = validateRequestData(req, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  const { data } = vr
  const name = data.name

  vr = validateName(name, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  try {
    await dynamoUpdateUserName(name, dynaUser)
  } catch (error) {
    logger.send({ message: `Failed to update`, error, db: 'dynamo' })
    return { status: 500, message: '079 -- Database error' }
  }

  req.session.set('user', {
    ...sessionUser,
    name
  })
  await req.session.save()

  logger.send({ message: `Success` })
  return { status: 200, message: 'OK'}
}