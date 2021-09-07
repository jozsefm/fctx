import { dbDeleteUser, dbQueryUserByAccountId } from 'lib/dynamoDb'
import { faunaGetUserByAccountId, serverClient, sessionClient } from 'lib/faunaDb'
import { checkSessionUser } from '../general'
import { query as q } from 'faunadb'

export const handleDeleteProfileRequest = async (req, logger): Promise<any> => {
  const sessionUser = req.session?.get('user')
  const { sessionError, accountId} = checkSessionUser({ sessionUser, logger })

  if (sessionError) {
    return { status: 400, message: sessionError }
  }

  logger.config({
    by: accountId
  })

  let userToRemove
  try {
    userToRemove = await faunaGetUserByAccountId(accountId)
  } catch (error) {
    if (error && error.name === 'NotFound') {
      logger.send({ message: `The user to delete was not found`, db: 'fauna', severity: 'FATAL' })
      return { status: 400, message: '091 -- Bad request' }
    } else {
      logger.send({ message: `Error while querying the user to delete`, error, db: 'fauna' })
      return { status: 500, message: '092 -- Database error while deleting the user' }
    }
  }
  
  try {
    await sessionClient(sessionUser.secret).query(q.Logout(true))
    req.session.destroy()
  } catch (error) {
    logger.send({ message: `Failed to log out a user`, error, db: 'fauna' })
    return { status: 500, message: '092 -- Database error while deleting the user' }
  }

  try {
    await serverClient.query(
      q.Delete(userToRemove.ref)
    )
  } catch (error) {
    logger.send({ message: `Database error while deleting the user`, error, db: 'fauna', severity: 'FATAL' })
    return { status: 500, message: '092 -- Database error while deleting the user' }
  }

  let dynaUser
  try {
    dynaUser = await dbQueryUserByAccountId(userToRemove.data.email)
    if (!dynaUser.Items[0]) {
      logger.send({ message: `The user to remove exists in FanuaDB but doesn't in Dynamo`, severity: 'FATAL' })
      return { status: 500, message: '092 -- Database error while deleting the user' }
    }
  } catch (error) {
    logger.send({ message: `Error while querying the user to be removed`, error, db: 'dynamo' })
    return { status: 500, message: '092 -- Database error while deleting the user' }
  }

  dynaUser = dynaUser.Items[0]

  try {
    await dbDeleteUser(dynaUser.email.S, dynaUser.groupId.S)
  } catch (error) {
    logger.send({ message: ` Database error while deleting the user`, error, db: 'dynamo', severity: 'FATAL' })
    return  { status: 500, message: '092 -- Database error while deleting the user' }
  }

  logger.send({ message: `Success` })
  return { status: 200, message: 'OK' }
}