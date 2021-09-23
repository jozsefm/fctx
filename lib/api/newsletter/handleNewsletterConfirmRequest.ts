import { confirmNewsletterSubscription, dbQueryUserByConfirmToken } from 'lib/server/dynamoDb'
import { validateRequestData, validateToken } from '../general'

export const handleNewsletterConfirmRequest = async (req, logger) => {
  let vr //validation result
  
  vr = validateRequestData(req, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }
  
  const { data } = vr
  const { confirmToken, token } = data

  vr = validateToken(confirmToken, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  vr = validateToken(token, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  if (token !== process.env.EMAIL_TOKEN) {
    logger.send({ message: `Confirm email with incorrect EMAIL_TOKEN`, severity: 'ATTACK'})
    return { status: 400, message: '086 -- Invalid token' }
  }

  logger.config({
    confirmToken
  })

  let result, dynaUser
  try {
    result = await dbQueryUserByConfirmToken(confirmToken)
    dynaUser = result.Items[0]
    if (!dynaUser) {
      return { status: 400, message: '087 -- Error' }
    }
  } catch (error) {
    logger.send({ message: `Failed to check if the confirm token exists`, error, db: 'dynamo' })
    return { status: 500, message: '084 -- Database error' }
  }

  try {
    await confirmNewsletterSubscription(dynaUser)
  } catch (error) {
    logger.send({ message: `Failed to subscribe to the newsletter`, error, db: 'dynamo' })
    return { status: 500, message: '084 -- Database error' }
  }
  
  logger.send({ message: `Success` })
  return { status: 200, message: 'OK' }  
}