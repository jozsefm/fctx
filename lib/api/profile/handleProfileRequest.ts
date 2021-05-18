import { checkSessionUser } from '../general'

export const handleProfileRequest = async (req, logger) => {
  const { sessionError, accountId, userEmail } = checkSessionUser(req.session?.get('user'), logger)
  
  if (sessionError) {
    return { status: 400, message: sessionError }
  }

  logger.config({
    by: accountId
  })

  logger.send({ message: `Success` })
  return { status: 200, message: 'OK', email: userEmail }
}