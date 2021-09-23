import { authorizeOwnUser, checkSessionUser } from '../general'
import { query as q } from 'faunadb'
import { dynamoGetUser, dynamoSetNewEmail } from 'lib/server/dynamoDb'
import { faunaRemoveEmailUpdateData } from 'lib/server/faunaDb'
import { DEFAULT_GROUP_NAME } from 'constants/generic'

export const handleCancelEmailChangeRequest = async (req, logger): Promise<any> => {
  let vr //validation result
  const sessionUser = req.session?.get('user')
  const { sessionError, accountId, userEmail, orgData, teamData, ref } = checkSessionUser({ sessionUser, logger })

  if (sessionError) {
    return { status: 400, message: sessionError }
  }
  vr = await authorizeOwnUser({ accountId, email: userEmail, ref: q.Ref(q.Collection('Users'), ref['@ref'].id), logger })
  if (!vr.OK) return { status: vr.status, message: vr.message }

  const { dynaUser, faunaUser } = vr

  logger.config({
    by: accountId
  })

  let orgHandler = DEFAULT_GROUP_NAME, teamHandler = DEFAULT_GROUP_NAME
  
  if (orgData) {
    orgHandler = orgData.orgHandler
  }

  if (teamData) {
    teamHandler = teamData.teamHandler
  }

  let existingUser
  try {
    existingUser = await dynamoGetUser(userEmail, orgHandler + '/' + teamHandler)
  } catch (error) {
    logger.send({ message: `Failed to update`, error, db: 'dynamo' })
    return { status: 500, message: '079 -- Database error' }
  }

  if (!existingUser.Item) {
    logger.send({ message: `Tried the operation on non existent user`, severity: 'ATTACK' })
    return { status: 403, message: 'Stop right there, criminal scum!' }
  }

  try {
    await dynamoSetNewEmail({ dynaUser, remove: true })
  } catch (error) {
    logger.send({ message: `Failed to update`, error, db: 'dynamo' })
    return { status: 500, message: '079 -- Database error' }
  }
 
  try {
    await faunaRemoveEmailUpdateData(faunaUser)
  } catch (error) {
    logger.send({ message: `Error while removing email update token of a user`, error, db: 'fauna' })
    return { status: 500, message: '079 -- Database error' }
  }

  const { newEmail, ...updatedSessionUser } = sessionUser

  req.session.set('user', updatedSessionUser)
  await req.session.save()

  logger.send({ message: `Success` })
  return { status: 200, message: 'OK'}
}