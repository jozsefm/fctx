import { query as q } from 'faunadb'
import { faunaGetTeamByTeamId, serverClient } from 'lib/faunaDb'
import { getLogger } from 'lib/logger'
import { CONFIRMED, INVITE_TIME_LIMIT } from 'constants/registrationStatus'
import { isAllowed, resetLimit } from 'lib/rateLimiter'
import isAuthorized from 'lib/devAuthorizer'
import br from 'lib/badRequest'
import { validPassword } from 'lib/passwordValidator'
import { createDiscordInvite } from 'lib/api/discord'

export default async (req, res) => {
  const userType = req.cookies['userType']
  const sessionId = req.cookies['sessionId']
  const logger = getLogger({ worker: 'INVITE' })

  logger.config({action: 'acceptinvite'})

  if (req.method !== 'POST') {
    logger.send({message: `Wrong method access attempt: ${req.method}`, severity: 'WARNING' })
    return res.end()
  }

  if (!isAuthorized(req)) {
    logger.send({ message: `Unauthorized access attempt`, severity: 'WARNING' })
    return res.end()
  }

  if (!sessionId || !userType) {
    logger.send({ message: `Access attempt without sessionId`, severity: 'WARNING' })
    return res.end()
  }

  let data: any

  try {
    data = JSON.parse(req.body).data
  } catch (error) {
    logger.send({ message: 'Bad request - malformed action data', error, severity: 'WARNING' })
    return res.status(400).send(br('018', 'Malformed action data'))
  }

  if (!data) {
    logger.send({message: `Bad request - missing the data parameter`, severity: 'WARNING' })
    return res.status(400).send(br('003', 'Missing parameters'))
  }

  const inviteToken = data.inviteToken
  const emailToken = data.token
  const password = data.password

  // TODO no logging for these event for now - it might overwhelm the logger service
  if (!inviteToken || !emailToken) {
    logger.send({ message: `Creating invited user attempt without inviteToken: ${!inviteToken} and/or emailToken: ${!emailToken}`, severity: 'WARNING'})
    return res.end()
  }

  if (!inviteToken.length || inviteToken.length > 36) {
    logger.send({ message: `Creating invited user attempt with invalid inviteToken. First 36 characters: ${inviteToken.slice(0, 36)}`, severity: 'WARNING'})
    return res.end()
  }

  if (emailToken !== process.env.EMAIL_TOKEN) {
    logger.send({ message: `Creating invited user attempt with wrong emailToken`, severity: 'WARNING'})
    return res.end()
  }

  logger.config({
    by: inviteToken
  })

  //-------------- RATE LIMITING START -----------------

  const { allow } = await isAllowed(inviteToken, 'invite', logger)

  if (!allow) {
    return res.status(400).send('027 -- Ratelimit exceeded')
  }

  //-------------- RATE LIMITING END -------------------

  if (!password.length || password.length > 100) {
    logger.send({ message: `Bad request - out of bounds password length. Length: ${password.length} - likely a bot or attacker`, severity: 'WARNING' })
    return res.status(400).send((br('020', 'Wrong password')))
  }
  
  const passwordTestResult = validPassword(password)
  if (passwordTestResult?.errors?.length) {
    logger.send({ message: `Invalid password was used - likely a bot or attacker`, severity: 'WARNING' })
    return res.status(403).send('015 -- Stop right there criminal scum!')
  }

  let user: any
  try {
    user = await serverClient.query(q.Get(q.Match(q.Index('user_by_inviteToken'), inviteToken)))
  } catch (error) {
    if (error && error.name === 'NotFound') {
      // TODO inform the user that the invitation has been already used
      logger.send({message: `Attempt to accept an invitation using a non-existent inviteToken`, severity: 'ERROR'})
      return res.status(400).send('030 -- Incorrect token')
    } else {
      logger.send({message: `FaunaDB error while querying the user by inviteToken`, db: 'fauna', error})
      return res.status(500).send('057 -- Database error while fetching invited user data')
    }
  }

  const expiryStart = user.data?.inviteExpiryStart
  const now = Date.now()
  const expired = (now - expiryStart) > INVITE_TIME_LIMIT
  if (expired) {
    // Display a message on the UI so the users would know what's the case
    logger.send({message: `The user: ${user?.data?.email} tried to accept their invitation using an expired link with start time: ${expiryStart} - by inviteToken`})
    return res.status(400).send(`060 -- Invite link expired`)
  }

  let discordInvite
  try {
    discordInvite = await createDiscordInvite()
  } catch (error) {
    logger.send({message: `error while generating Discord invite for user by inviteToken`, db: 'fauna', error})
    return res.status(500).send('061 -- DB error while updating status')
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
    logger.send({message: `Error while storing the acceptance of an invitation by inviteToken`, db: 'fauna', error})
    return res.status(500).send('061 -- DB error while updating status')
  }

  let team
  try {
    team = await faunaGetTeamByTeamId(Object.keys(user.data.teams)[0])
  } catch (error) {
    if (error && error.name === 'NotFound') {
      logger.send({ message: `The team stored for invited user doesn't exists`, db: 'fauna', severity: 'FATAL' })
      return res.status(400).json({ message: `058 -- Internal error` })
    } else {
      logger.send({ message: `Error while querying the team for invited user of inviteToken`, error, db: 'fauna' })
      return res.status(500).json({ message: `059 -- Database error while fetching invited user data` })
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
    logger.send({message: `Error while storing the acceptance of an invitation by inviteToken`, db: 'fauna', error})
    return res.status(500).send('061 -- DB error while updating status')
  }

  await resetLimit(inviteToken, 'invite', logger)
  logger.send({message: `Success`, email: user.data.email, inviteToken})
  return res.status(200).end()
  
}