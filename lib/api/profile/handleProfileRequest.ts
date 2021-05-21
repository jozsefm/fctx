import { checkSessionUser } from '../general'

export const handleProfileRequest = async (req, logger): Promise<any> => {
  const { sessionError, accountId, userEmail, orgData, teamData } = checkSessionUser({ sessionUser: req.session?.get('user'), logger })

  if (sessionError) {
    return { status: 400, message: sessionError }
  }

  logger.config({
    by: accountId
  })

  const response = { status: 200, message: 'OK', email: userEmail }

  if (orgData) {
    response['orgDisplayName'] = orgData.orgDisplayName
    response['orgHandler'] = orgData.orgHandler
  }

  if (teamData) {
    response['teamDisplayName'] = teamData.teamDisplayName
    response['teamHandler'] = teamData.teamHandler
  }

  logger.send({ message: `Success` })
  return response
}