import { query as q } from 'faunadb'
import { serverClient, faunaGetTeamByTeamId } from 'lib/server/faunaDb'
import { validPassword } from 'lib/passwordValidator'
import { validateRequestData, validateToken } from './general'
import { CONFIRMED, INVITE_TIME_LIMIT } from 'constants/registrationStatus'
import { createDiscordInvite } from 'lib/api/discord'

export async function handleAcceptInviteRequest(req, logger) {
  let vr //validation result
  
  vr = validateRequestData(req, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }
  
  const { data } = vr
  const { inviteToken, token: emailToken, password } = data

  vr = validateToken(inviteToken, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  vr = validateToken(emailToken, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  if (emailToken !== process.env.EMAIL_TOKEN) {
    logger.send({ message: `Accepting invite with wrong EMAIL_TOKEN`, severity: 'ATTACK'})
    return { status: 403, message: '015 -- Stop right there criminal scum!' }
  }

  logger.config({
    inviteToken
  })

  if (!password.length || password.length > 100) {
    logger.send({ message: `Bad request - out of bounds password length. Length: ${password.length} - likely a bot or attacker`, severity: 'ATTACK' })
    return { status: 400, message: '020 -- Invalid password' }
  }
  
  const passwordTestResult = validPassword(password)
  if (passwordTestResult?.errors?.length) {
    logger.send({ message: `Invalid password was used - likely a bot or attacker`, severity: 'ATTACK' })
    return { status: 403, message: '015 -- Stop right there criminal scum!' }
  }

  let user: any
  try {
    user = await serverClient.query(q.Get(q.Match(q.Index('user_by_inviteToken'), inviteToken)))
  } catch (error) {
    if (error && error.name === 'NotFound') {
      // TODO inform the user that the invitation has been already used
      logger.send({message: `Attempt to accept an invitation using a non-existent inviteToken`, severity: 'ERROR'})
      return { status: 400, message: '030 -- Incorrect token' }
    } else {
      logger.send({message: `Error while querying the user`, db: 'fauna', error})
      return { status: 500, message: '057 -- Database error while fetching invited user data' }
    }
  }

  const expiryStart = user.data?.inviteExpiryStart
  const now = Date.now()
  const expired = (now - expiryStart) > INVITE_TIME_LIMIT
  if (expired) {
    // Display a message on the UI so the users would know what's the case
    logger.send({message: `The user: ${user?.data?.email} tried to accept their invitation using an expired link with start time: ${expiryStart}`})
    return { status: 400, message: '060 -- Invite link expired' }
  }

  let discordInvite
  try {
    discordInvite = await createDiscordInvite()
  } catch (error) {
    logger.send({message: `Error while generating Discord invite for user`, db: 'fauna', error})
    return { status: 500, message: '061 -- DB error while updating status' }
  }

  try {
    await serverClient.query(
      q.Update(
        user.ref,
        {
          data: {
            status: CONFIRMED,
            confirmedAt: Date.now(),
            discordInvite,
            appEnvironment: null,
            inviteToken: null,
            inviteExpiryStart: null
          },
          credentials: { password }
        }
      )
    )
  } catch (error) {
    logger.send({message: `Error while storing the acceptance of an invitation`, db: 'fauna', error})
    return { status: 500, message: '061 -- DB error while updating status' }
  }

  let team
  try {
    team = await faunaGetTeamByTeamId(Object.keys(user.data.teams)[0])
  } catch (error) {
    if (error && error.name === 'NotFound') {
      logger.send({ message: `The team stored for invited user doesn't exists`, db: 'fauna', severity: 'FATAL' })
      return { status: 400, message: '058 -- Internal error' }
    } else {
      logger.send({ message: `Error while querying the team for invited user of inviteToken`, error, db: 'fauna' })
      return { status: 500, message: '059 -- Database error while fetching invited user data' }
    }
  }

  try {
    await serverClient.query(
      q.Update(
        team.ref,
        {
          data: {
            members: {
              [user.data.email]: CONFIRMED
            }
          }
        }
      )
    )
  } catch (error) {
    logger.send({message: `Error while storing the acceptance of an invitation`, db: 'fauna', error})
    return { status: 500, message: '061 -- DB error while updating status' }
  }

  logger.send({message: `Success`, email: user.data.email, inviteToken})
  return { status: 200, message: 'OK' }
}