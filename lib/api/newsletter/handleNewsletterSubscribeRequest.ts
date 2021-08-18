import { dbDeleteUser, subscribeToNewsletter } from 'lib/dynamoDb'
import { getEmailActionData, sendNewsletterSignupConfirmation } from 'lib/sendEmail'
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
    await logger.send({ message: `Failed to subscribe to the newsletter`, error, db: 'dynamo' })
    return { status: 500, message: '084 -- Database error' }
  }

  if (result.status) {
    await logger.send({ message: `Tried to sign up with a registered address`, })
    return { status: 200, message: 'OK' } // To not enable them to know if an email is alread signed up or not
  }

  const { confirmToken, unsubToken } = result
  const { link: clink } = getEmailActionData('confirmSubscribe', confirmToken)
  const { link: ulink } = getEmailActionData('unsubscribe', unsubToken)
  try {
    await sendNewsletterSignupConfirmation(email, clink, ulink)
  } catch (error) {
    try {
      await dbDeleteUser(email, 'NEWSLETTER')
    } catch (error) {
      await logger.send({ message: `Failed to roll back newsletter subscriber from DB after failed confirm deliver`, error, db: 'dynamo', severity: 'FATAL' })
      return { status: 500, message: '085 -- Failed email delivery' }
    }
    await logger.send({ message: `Failed confirm email delivery`, error })
    return { status: 500, message: '085 -- Failed email delivery' }
  }
  
  await logger.send({ message: `Success` })
  return { status: 200, message: 'OK' }  
}