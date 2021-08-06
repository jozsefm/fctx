import { subscribeToNewsletter } from 'lib/dynamoDb'
import {validateEmail, validateRequestData } from '../general'

export const handleNewsletterSubscribeRequest = async (req, logger) => {
  let vr //validation result
  
  vr = validateRequestData(req, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }
  
  const { data } = vr
  const { email } = data

  vr = validateEmail(email, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  logger.config({
    email
  })

  let result
  try {
    result = await subscribeToNewsletter(email)
  } catch (error) {
    logger.send({ message: `Failed to subscribe to the newsletter`, error, db: 'dynamo' })
    return { status: 500, message: '084 -- Database error' }
  }

  if (result.OK) {
    logger.send({ message: `Success` })
    return { status: 200, message: 'OK' }  
  } else {
    return { status: result.status, message: result.message }  
  }
}