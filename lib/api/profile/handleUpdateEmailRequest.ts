import { authorizeOwnUser, checkSessionUser, validateRequestData, validateEmail } from '../general'
import { query as q } from 'faunadb'
import { dynamoGetUser, dynamoSetNewEmail } from 'lib/server/dynamoDb'
import { faunaStoreEmailUpdateData, faunaRemoveEmailUpdateData } from 'lib/server/faunaDb'
import { getEmailActionData, sendUpdateEmailConfirmation } from 'lib/server/sendEmail'
import { DEFAULT_GROUP_NAME } from 'constants/generic'

export const handleUpdateEmailRequest = async (req, logger): Promise<any> => {
  let vr //validation result
  const sessionUser = req.session?.get('user')
  const { sessionError, accountId, userEmail, orgData, teamData, ref } = checkSessionUser({ sessionUser, logger })

  if (sessionError) {
    return { status: 400, message: sessionError }
  }
  vr = await authorizeOwnUser({ accountId, email: userEmail, ref: q.Ref(q.Collection('Users'), ref['@ref'].id), logger })
  if (!vr.OK) return { status: vr.status, message: vr.message }

  const { dynaUser, faunaUser } = vr

  logger.config({
    by: accountId
  })

  vr = validateRequestData(req, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  const { data } = vr
  const email = data.email

  vr = validateEmail(email, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  let orgHandler = DEFAULT_GROUP_NAME, teamHandler = DEFAULT_GROUP_NAME
  
  if (orgData) {
    orgHandler = orgData.orgHandler
  }

  if (teamData) {
    teamHandler = teamData.teamHandler
  }

  let existingUser
  try {
    existingUser = await dynamoGetUser(email, orgHandler + '/' + teamHandler)
  } catch (error) {
    logger.send({ message: `Failed to update`, error, db: 'dynamo' })
    return { status: 500, message: '079 -- Database error' }
  }

  if (existingUser.Item) {
    return { status: 400, message: '081 -- In use' }
  }

  try {
    await dynamoSetNewEmail({ email, dynaUser })
  } catch (error) {
    logger.send({ message: `Failed to update`, error, db: 'dynamo' })
    return { status: 500, message: '079 -- Database error' }
  }

  const { appEnvironment, id: updateEmailToken, link: updateEmailLink } = getEmailActionData('update-email')
  
  try {
    await faunaStoreEmailUpdateData({ appEnvironment, user: faunaUser, updateEmailToken })
  } catch (error) {
    logger.send({ message: `Failed to update the user email address`, error, db: 'fauna' })
    return { status: 500, message: '079 -- Database error' }
  }

  try {
    await sendUpdateEmailConfirmation(email, dynaUser.name.S, updateEmailLink)
  } catch (error) {
    logger.send({ message: `Failed to deliver the confirmation email`, error })

    // Try to roll back every change
    try {
      await faunaRemoveEmailUpdateData(faunaUser)
      await dynamoSetNewEmail({ dynaUser, remove: true })
    } catch(error) {
      logger.send({ message: `Failed to roll back the email update data from DB's`, error, severity: 'FATAL' })
    }

    return { status: 500, message: `080 -- Delivery failed` }
  }

  req.session.set('user', {
    ...sessionUser,
    newEmail: email
  })
  await req.session.save()

  logger.send({ message: `Success` })
  return { status: 200, message: 'OK'}
}