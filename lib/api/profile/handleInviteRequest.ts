import { checkSessionUser } from '../general'
import { query as q } from 'faunadb'
import { faunaGetUserByRef } from 'lib/server/faunaDb'

export const handleInviteRequest = async (req, logger): Promise<any> => {
  const { sessionError, accountId, ref } = checkSessionUser({ sessionUser: req.session?.get('user'), logger })

  if (sessionError) {
    return { status: 400, message: sessionError }
  }

  logger.config({
    by: accountId
  })

  let user
  try {
    user = await faunaGetUserByRef(q.Ref(q.Collection('Users'), ref['@ref'].id))
  } catch (error) {
    if (error && error.name === 'NotFound') {
      logger.send({ message: `Didn't find the user in the DB that initiated the request`, db: 'fauna', severity: 'ERROR' })
      return { status: 400, message: `088 -- Not found` }
    } else {
      logger.send({ message: `Error while querying user data`, error, db: 'fauna' })
      return { status: 500, message: `089 -- Database error` }
    }
  }

  const response = { status: 200, message: 'OK' }
  const invite = user.data.discordInvite

  if (invite) {
    response['invite'] = invite
  }

  logger.send({ message: `Success` })
  return response
}