import { dbDeleteUser, dbQueryUserByUnsubToken } from 'lib/dynamoDb'
import { validateRequestData, validateToken } from '../general'

export const handleNewsletterUnsubscribeRequest = async (req, logger) => {
  let vr //validation result
  
  vr = validateRequestData(req, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }
  
  const { data } = vr
  const { unsubToken, token } = data

  vr = validateToken(unsubToken, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  vr = validateToken(token, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  if (token !== process.env.EMAIL_TOKEN) {
    return { status: 400, message: '086 -- Invalid token' }
  }

  logger.config({
    unsubToken
  })

  let dynaUser
  try {
    const result = await dbQueryUserByUnsubToken(unsubToken)
    dynaUser = result.Items[0]
    if (!dynaUser) {
      await logger.send({ message: `Tried to unsubscribe with a non existing token`, severity: 'WARNING' })
      return { status: 400, message: '087 -- Error' }
    }
  } catch (error) {
    await logger.send({ message: `Failed to check if the unsub token exists`, error, db: 'dynamo' })
    return { status: 500, message: '085 -- Database error' }
  }

  try {
    await dbDeleteUser(dynaUser.email.S, 'NEWSLETTER')
  } catch (error) {
    await logger.send({ message: `Failed to unsubscribe from the newsletter`, error, db: 'dynamo' })
    return { status: 500, message: '085 -- Database error' }
  }
  
  await logger.send({ message: `Success` })
  return { status: 200, message: 'OK' }
}