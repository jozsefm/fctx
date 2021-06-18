import withSession from 'lib/session'
import { query as q } from 'faunadb'
import { faunaRemoveEmailUpdateData, serverClient } from '../../../lib/faunaDb'
import { getLogger } from '../../../lib/logger'
import {  TIME_LIMIT } from '../../../constants/registrationStatus'
import { isAllowed, resetLimit } from 'lib/rateLimiter'
import { checkSessionUser } from 'lib/api/general'
import { dbQueryUserByAccountId, dynamoUpdateEmailAddress } from 'lib/dynamoDb'

export default withSession(async (req, res) => {
  const updateToken = req.query?.updateToken
  const emailToken = req.query?.token
  const logger = getLogger({ worker: 'UPDATE_EMAIL' })
  const sessionUser = req.session?.get('user')
  const { sessionError } = checkSessionUser({ sessionUser, logger, noAttack: true })

  if (sessionError) {
    return res.redirect(`../../error/update-email-session`)
  }

  if (req.method !== 'GET') {
    await logger.send({message: `Wrong method access attempt: ${req.method}`, severity: 'ATTACK' })
    return res.end()
  }

  if (!updateToken || !emailToken) {
    await logger.send({ message: `Confirm email update attempt without updateEmailToken: ${!updateToken} and/or emailToken: ${!emailToken}`, severity: 'ATTACK'})
    return res.end()
  }

  if (!updateToken.length || updateToken.length > 36) {
    await logger.send({ message: `UpdateToken doesn't match the format`, severity: 'ATTACK'})
    return res.end()
  }

  logger.config({
    updateToken
  })

  if (emailToken !== process.env.EMAIL_TOKEN) {
    await logger.send({ message: `Confirm email update attempt with wrong emailToken`, severity: 'ATTACK'})
    return res.end()
  }

  //-------------- RATE LIMITING START -----------------

  const { allow } = await isAllowed(updateToken, 'updateEmail', logger)
  
  if (!allow) {
    return res.redirect(`../../error/update-email-limit-exceeded`)
  }

  //-------------- RATE LIMITING END -------------------

  let user: any
  try {
    user = await serverClient.query(q.Get(q.Match(q.Index('user_by_updateEmailToken'), updateToken)))

    if (user?.data?.email) { 
      logger.config({
        by: user.data.email
      })
    }

    const expiryStart = user.data?.updateEmailExpiryStart
    const now = Date.now()
    const expired = (now - expiryStart) > TIME_LIMIT
    if (expired) {
      // TODO on that page offer to resend a confirm email
      await logger.send({message: `The user: ${user?.data?.email} tried to change their email address using an expired link`, expiryStart})
      return res.redirect(`../../error/update-email-expired`)
    }
  } catch (error) {
    if (error && error.name === 'NotFound') {
      await logger.send({message: `Attempt to confirm an email update using a non-existent updateEmailToken`, error})
      return res.redirect('../../error/update-emai')
    } else {
      await logger.send({message: `Error while querying the user by updateEmailToken`, error, db: 'fauna'})
      return res.redirect('../../error/update-emai')
    }
  }

  let dynamoUser
  try {
    dynamoUser = await dbQueryUserByAccountId(user.data.email)
    if (!dynamoUser?.Items?.[0]) {
      await logger.send({ message: `Didn't find the user in Dynamo that is stored in Fanuna`, severity: 'FATAL' })
      return res.redirect('../../error/update-emai')
    }
    dynamoUser = dynamoUser.Items[0]
  } catch (error) {
    await logger.send({ message: `Error while querying user data for email address update.`, error, db: 'dynamo' })
    return res.redirect('../../error/update-emai')
  }

  try {
    await dynamoUpdateEmailAddress(dynamoUser)
  } catch (error) {
    await logger.send({ message: `Failed to update`, error, db: 'dynamo' })
    return res.redirect('../../error/update-emai')
  }

  try {
    await faunaRemoveEmailUpdateData(user)
  } catch (error) {
    await logger.send({ message: `Error while removing email update token of a user`, error, db: 'fauna' })
    
    // try to restore DyanmoDB state
    try {
      await dynamoUpdateEmailAddress(dynamoUser, dynamoUser.newEmail.S)
    } catch (error) {
      await logger.send({ message: `Error while restoring updated email address`, error, db: 'dynamo', severity: 'FATAL' })
    }

    return res.redirect('../../error/update-emai')
  }

  const { newEmail, ...userData } = sessionUser

  req.session.set('user', {
    ...userData,
    userEmail: dynamoUser.newEmail.S
  })

  await req.session.save()
  await resetLimit(updateToken, 'updateEmail', logger)

  await logger.send({ message: `Success changing user email address` })
  
  return res.redirect(`../../account?action=updated-email`) //TODO give some feedback

})