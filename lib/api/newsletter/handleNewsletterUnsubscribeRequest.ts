import { unsubscribeFromNewsletter } from 'lib/dynamoDb'
import {validateEmail, validateRequestData } from '../general'

export const handleNewsletterUnsubscribeRequest = async (req, logger) => {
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
    result = await unsubscribeFromNewsletter(email)
  } catch (error) {
    logger.send({ message: `Failed to unsubscribe from the newsletter`, error, db: 'dynamo' })
    return { status: 500, message: '084 -- Database error' }
  }

  if (result.notSubscribed) {
    logger.send({ message: `Tried to unsubscribe an email that's not subscribed`, severity: 'WARNING' })
  } else {
    logger.send({ message: `Success` })
  }
  return { status: 200, message: 'OK' }  
}