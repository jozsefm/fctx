import isAuthorized from 'lib/server/devAuthorizer'
import { isValidByProEmailValidator } from 'lib/emailValidator'
import { faunaGetSessionsByRef, faunaGetUserByAccountId, faunaGetUserByRef } from 'lib/server/faunaDb'
import { dbQueryUserByAccountId } from 'lib/server/dynamoDb'
import { getLogger } from 'lib/server/logger'
import { normalize } from 'lib/normalizeString'
import { isEmailBurner } from 'burner-email-providers'
import { pageIds } from 'constants/pageIds'
import { getServerFingerprint } from 'lib/server/serverFingerprint'

type CheckSessionUserParams = {
  sessionUser, logger, checkTeam?, noAttack?
}

export const checkSessionUser = ({ sessionUser, logger, checkTeam, noAttack } : CheckSessionUserParams) => {
  if (!sessionUser) {
    logger.send({ message: `Attempt without a logged in user`, severity: noAttack ? 'WARNING' : 'ATTACK' })
    return { sessionError: `032 -- Invalid session data` }
  }

  const { secret, accountId, orgData, teamData, userEmail, type, ref } = sessionUser

  if (!secret) {
    logger.send({ message: `Attempt with a logged in user without a secret`, severity: 'ATTACK' })
    return { sessionError: `032 -- Invalid session data` }
  }

  if (!accountId) {
    logger.send({ message: `Attempt without an accountId`, severity: 'ATTACK' })
    return { sessionError: `032 -- Invalid session data` }
  }

  if (type === 'team' && !orgData) {
    logger.send({ message: `Attempt without organization data`, severity: 'ATTACK' })
    return { sessionError: `032 -- Invalid session data` }
  }

  if (checkTeam && type === 'team' && !teamData) {
    logger.send({ message: `Attempt without team data`, severity: 'ATTACK' })
    return { sessionError: `032 -- Invalid session data` }
  }

  if (userEmail && (typeof userEmail !== 'string' || !userEmail.length || userEmail.length > 100) || !isValidByProEmailValidator(userEmail)) {
    logger.send({ message: 'Bad request - invalid user email', severity: 'ATTACK' })
    return { sessionError: `032 -- Invalid session data` }
  }

  return { accountId, orgData, teamData, userEmail, ref }
}

// We need to check the priviliges of the user, not because we can't trust the data stored in the session cookie
// but because their rights might have changed since the setting of the cookie, which we can't update with something
// like a server push, nor even if we could should we trust it happens 100% succesfully all the time.
export const authorizeTeamAdmin = async (accountId, teamId, logger) => {
  try {
    const user: any = await faunaGetUserByAccountId(accountId)
    if (!user.data.teams) {
      logger.send({ message: `Corrupted user data found while checking the team admin authorization: no teams`, db: 'fauna', severity: 'FATAL' })
      return { status: 500, message: `067 -- Database error` }
    }
    if (!user.data.teams[teamId].admin) {
      return { status: 400, message: `064 -- Not authorized` }
    }
  } catch (error) {
    if (error && error.name === 'NotFound') {
      logger.send({ message: `Didn't find the user in the DB that initiated the request`, db: 'fauna', severity: 'ERROR' })
      return { status: 400, message: `047 -- Not found` }
    } else {
      logger.send({ message: `Error while querying team admin user data for authorization checking.`, error, db: 'fauna' })
      return { status: 500, message: `067 -- Database error` }
    }
  }
  return { OK: true }
}

// We need to check the priviliges of the user, not because we can't trust the data stored in the session cookie
// but because their rights might have changed since the setting of the cookie, which we can't update with something
// like a server push, nor even if we could should we trust it happens 100% succesfully all the time.
export const authorizeOrgAdmin = async (accountId, orgId, logger) => {
  try {
    const user: any = await faunaGetUserByAccountId(accountId)
    if (!user.data.teams) {
      logger.send({ message: `Corrupted user data found while checking the team admin authorization: no teams`, db: 'fauna', severity: 'FATAL' })
      return { status: 500, message: `067 -- Database error` }
    }
    if (!user.data.isOrgAdmin) {
      return { status: 400, message: `064 -- Not authorized` }
    }
    if (user.data.orgId !== orgId) {
      return { status: 400, message: `064 -- Not authorized` }
    }
  } catch (error) {
    if (error && error.name === 'NotFound') {
      logger.send({ message: `Didn't find the user in the DB that initiated the request`, db: 'fauna', severity: 'ERROR' })
      return { status: 400, message: `047 -- Not found` }
    } else {
      logger.send({ message: `Error while querying org admin user data for authorization checking.`, error, db: 'fauna' })
      return { status: 500, message: `067 -- Database error` }
    }
  }
  return { OK: true }
}

export const validateDisplayName = (teamDisplayName, logger) => {
  if (!teamDisplayName || typeof teamDisplayName !== 'string' || teamDisplayName.length > 100) {
    logger.send({ message: `Bad request - invalid team name - likely a bot or attacker`, severity: 'ATTACK' })
    return { status: 400, message: '037 -- Wrong request'}
  }

  return { OK: true }
}

export const validateMemberId = (memberId, logger) => {
  if (!memberId || typeof memberId !== 'string' || memberId.length !== 42) {
    logger.send({ message: 'Bad request - malformed memberId', severity: 'ATTACK' })
    return { status: 400, message: `046 -- Invalid request` }
  }

  return { OK: true }
}

export const validateTeamId = (teamId, logger) => {
  if (!teamId || typeof teamId !== 'string' || teamId.length !== 40) {
    logger.send({ message: 'Bad request - malformed teamId', severity: 'ATTACK' })
    return { status: 400, message: `046 -- Invalid request` }
  }

  return { OK: true }
}

export const validateHash = (req, logger) => {
  let hash
  if (req.method === 'GET') {
    hash = req.query?.hash as string // It can be a string[] as well per official type declaration
  } else if (req.method === 'POST') {
    const vr = validateRequestData(req, logger)
    if (!vr.OK) return { status: vr.status, message: vr.message }
    hash = vr.data.hash
  }
  if (!hash || typeof hash !== 'string' || hash.length !== 64) {
    logger.send({ message: 'Bad request - Invalid hash used', severity: 'ATTACK' })
    return { status: 400, message: '094 -- Wrong request' }
  }

  return { OK: true, hash }
}

export const validateHandler = (handler, type, logger) => {
  if (typeof handler === 'undefined' || typeof handler !== 'string' || handler.length > 100 || handler !== normalize(handler)) {
    logger.send({ message: `Bad request - malformed ${type} handler`, severity: 'ATTACK' })
    return { status: 400, message: `039 -- Malformed ${type} handler` }
  }
  return { OK: true }
}

export const validateRequestData = (req, logger) => {
  let data
  try {
    data = JSON.parse(req.body)
  } catch (error) {
    logger.send({ message: 'Bad request - malformed request data', error, severity: 'ATTACK' })
    return { status: 400, message: `045 -- Invalid request data` }
  }

  if (!data) {
    logger.send({ message: `Bad request - missing the data parameter`, severity: 'ATTACK' })
    return { status: 400, message: `003 -- Missing parameters` }
  }
  
  return { OK: true, data }
}

export const validatePromoteParam = (promote, logger) => {
  if (typeof promote === 'undefined' || typeof promote !== 'boolean') {
    logger.send({ message: 'Bad request - invalid promote parameter', severity: 'ATTACK' })
    return { status: 400, message: `046 -- Invalid request` }
  }

  return { OK: true }
}

type GeneralRequestParams = {
  req,
  allowedMethods,
  actionTypes?,
  worker
}

export const generalRequestHandler = ({
  req,
  allowedMethods,
  actionTypes,
  worker
}: GeneralRequestParams) => {
  const action = req.query?.action as string // It can be a string[] as well per official type declaration
  const userId = req.session?.get('user')?.accountId
  const userType = userId ? 'registered' : 'anonim'
  const identity = userId
  const sessionId = req.cookies['fcd-session-id']
  // TODO check userType and identity are valid befor setting them
  const logger = getLogger({ worker, userType, identity, sessionId })

  if (!allowedMethods.includes(req.method)) {
    logger.send({message: `Wrong method access attempt: ${req.method}`, severity: 'WARNING' })
    return { end: true }
  }

  if (actionTypes && !action) {
    logger.send({message: `Access attempt without action`, severity: 'WARNING' })
    return { end: true }
  }

  if (actionTypes && !actionTypes.includes(action)) {
    logger.send({ message: `Bad request - wrong action: ${action.slice(0, 30)}`, severity: 'WARNING' })
    return { status: 400, message: '004 -- Wrong action'}
  }

  logger.config({action})

  if (!isAuthorized(req)) {
    logger.send({ message: `Unauthorized access attempt`, severity: 'WARNING' })
    return { end: true }
  }

  if (!sessionId || !userType) {
    logger.send({ message: `Access attempt without sessionId`, severity: 'WARNING' })
    return { end: true }
  }

  return { action, logger }
}

export const authorizeOwnUser = async ({ ref, accountId, email, logger }) => {
  try {
    const sessions: any = await faunaGetSessionsByRef(ref)
    if (!sessions?.data?.length) {
      logger.send({ message: `No user session was found in the DB for the ref from request session`, severity: 'ATTACK'})
      return { status: 400, message: `076 -- Invalid data` }
    }
  } catch (error) {
    if (error && error.name === 'NotFound') {
      logger.send({ message: `Didn't find a session in the DB for the user that initiated the request`, db: 'fauna', severity: 'ATTACK' })
      return { status: 400, message: `076 -- Not found` }
    } else {
      logger.send({ message: `Error while querying session data for own user authorization check.`, error, db: 'fauna' })
      return { status: 500, message: `077 -- Database error` }
    }
  }

  let user
  try {
    user = await faunaGetUserByRef(ref)
  } catch (error) {
    if (error && error.name === 'NotFound') {
      logger.send({ message: `Didn't find the user in the DB that initiated the request`, db: 'fauna', severity: 'ERROR' })
      return { status: 400, message: `047 -- Not found` }
    } else {
      logger.send({ message: `Error while querying user data for own user authorization check.`, error, db: 'fauna' })
      return { status: 500, message: `077 -- Database error` }
    }
  }

  if (user.data.email !== accountId) {
    logger.send({ message: `User accountId stored in Fauna doesn't match accountId in session`, severity: 'ATTACK' })
    return { status: 400, message: `078 -- Not found` }
  }

  let dynamoUserData
  try {
    const dynamoUser = await dbQueryUserByAccountId(accountId)
    if (!dynamoUser?.Items?.[0]) {
      logger.send({ message: `Didn't find the user in Dynamo that is stored and verified in Fanuna`, severity: 'FATAL' })
      return { status: 400, message: `078 -- Not found` }
    }

    dynamoUserData = dynamoUser.Items[0]

    if (dynamoUserData.email.S !== email) {
      logger.send({ message: `Email address stored in DynamoDB doesn't match email in session`, severity: 'ATTACK' })
      return { status: 400, message: `078 -- Not found` }
    }
  } catch (error) {
    logger.send({ message: `Error while querying user data for own user authorization check.`, error, db: 'dynamo' })
    return { status: 500, message: `077 -- Database error` }
  }

  return { OK: true, dynaUser: dynamoUserData, faunaUser: user }
}

export const validateName = (name, logger) => {
  if (!name || typeof name !== 'string' || name.length > 100) {
    logger.send({ message: `Bad request - invalid name - likely a bot or attacker`, severity: 'ATTACK' })
    return { status: 400, message: '037 -- Wrong request'}
  }

  return { OK: true }
}

export const validateEmail = (email, logger) => {
  if (typeof email !== 'string') {
    logger.send({ message: `Wrong type of email param: ${typeof email}`, severity: 'ATTACK' })
    return { status: 403, message: '019 -- Stop right there criminal scum!' }
  }

  if (!email.length || email.length > 100) {
    logger.send({ message: `Out of bounds email length. Length: ${email.length}. First 30 chars: ${email.slice(0, 30)}`, severity: 'ATTACK' })
    return { status: 403, message: '019 -- Stop right there criminal scum!' }
  }
  
  if (!isValidByProEmailValidator(email)) {
    logger.send({ message: `Invalid email address was used: ${email}`, severity: 'ATTACK' })
    return { status: 403, message: '015 -- Stop right there criminal scum!' }
  }
  
  if (isEmailBurner(email)) {
    logger.send({ message: `One time email address was used: ${email}`, severity: 'WARNING' })
    return { status: 400, message: '016 -- Burner email address detected' }
  }

  return { OK: true }
}

export const validateToken = (token, logger) => {
  if (typeof token !== 'string') {
    logger.send({ message: `Wrong type of token param: ${typeof token}`, severity: 'ATTACK' })
    return { status: 400, message: '086 -- Invalid token' }
  }

  if (!token.length || token.length > 36) {
    logger.send({ message: `Attempt with invalid inviteToken. First 36 characters: ${token.slice(0, 36)}`, severity: 'ATTACK'})
    return { status: 400, message: '086 -- Invalid token' }
  }

  return { OK: true }
}

export const validateRating = (rating, logger) => {
  if (typeof rating !== 'number') {
    logger.send({ message: `Wrong type of rating param: ${typeof rating}`, severity: 'ATTACK' })
    return {}
  }

  if (rating < 1 || rating > 4) {
    logger.send({ message: `Attempt with invalid rating number.`, severity: 'ATTACK'})
    return {}
  }

  return { OK: true }
}

export const validateChapter = (chapter, logger) => {
  if (typeof chapter !== 'string') {
    logger.send({ message: `Wrong type of chapter param: ${typeof chapter}`, severity: 'ATTACK' })
    return {}
  }

  if (!chapter.length || chapter.length > 20) {
    logger.send({ message: `Attempt with invalid chapter. First 20 characters: ${chapter.slice(0, 20)}`, severity: 'ATTACK'})
    return {}
  }

  if (!Object.keys(pageIds).includes(chapter)) {
    logger.send({ message: `Attempt with invalid chapter.`, severity: 'ATTACK'})
    return {}
  }

  return { OK: true }
}

export const validateAction = (req, allowedActions, logger) => {
  const action = req.query?.action as string // It can be a string[] as well per official type declaration
  if (!action) {
    logger.send({message: `Access attempt without action`, severity: 'ATTACK' })
    return { end: true }
  }
  if (!allowedActions.includes(action)) {
    logger.send({ message: `Bad request - wrong action: ${action.slice(0, 30)}`, severity: 'ATTACK' })
    return { end: true }
  }

  logger.config({ action })

  return { OK: true, action }
}

export const validateRequest = ({
  req,
  allowedMethods,
  worker,
}: GeneralRequestParams) => {
  const sessionId = req.cookies['fcd-session-id']  // the second option is for signup which is called from the client and doesn't follow the structure of the internal calls from the Captcha API
  const deviceId = req.cookies['fcd-device-id']
  // TODO check userType and sessionId are valid befor setting them
  const logger = getLogger({ worker, sessionId, deviceId })

  if (!allowedMethods.includes(req.method)) {
    logger.send({ message: `Wrong method access attempt: ${req.method}`, severity: 'WARNING' })
    return { end: true }
  }

  if (!isAuthorized(req)) {
    logger.send({ message: `Unauthorized access attempt`, severity: 'ATTACK' })
    return { end: true }
  }

  if (!sessionId) {
    logger.send({ message: `Access attempt without sessionId`, severity: 'ATTACK' })
    return { end: true }
  }

  if (!deviceId) {
    logger.send({ message: `Access attempt without deviceId`, severity: 'ATTACK' })
    return { end: true }
  }

  const serverFingerPrint = getServerFingerprint(req.headers)
  const id = deviceId + serverFingerPrint

  logger.config({ serverFingerPrint })
  
  return { OK: true, id, logger }
}

const accountTypes = ['personal', 'team']

export const validateAccountType = (type, logger) => {
  if (typeof type !== 'string') {
    logger.send({ message: `Bad request - account type missing`, severity: 'ATTACK' })
    return { status: 403, message: '015 -- Stop right there criminal scum!' }
  }
  if (!type.length || type.length > 100) {
    logger.send({ message: `Bad request - invalid type is used. length: ${type.length}. First 30 chars: ${type?.slice(0, 30)}`, severity: 'ATTACK' })
    return { status: 403, message: '015 -- Stop right there criminal scum!' }
  }
  if (!accountTypes.includes(type)) {
    logger.send({ message: `Bad request - invalid account type:${type}`, severity: 'ATTACK' })
    return { status: 403, message: '015 -- Stop right there criminal scum!' }
  }

  return { OK: true }
}