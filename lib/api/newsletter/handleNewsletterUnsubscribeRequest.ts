import { unsubscribeFromNewsletter } from 'lib/dynamoDb'

export const handleNewsletterUnsubscribeRequest = async (req, logger) => {
  const { id, token } = req.query

  logger.config({
    unsubscribeToken: id
  })

  let result
  try {
    result = await unsubscribeFromNewsletter(id)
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