import { isValidByProEmailValidator } from "lib/emailValidator"
import { faunaGetUserByAccountId } from "lib/faunaDb"
import { normalize } from "lib/normalizeString"

export const checkSessionUser = (sessionUser, logger, checkTeam?) => {
  if (!sessionUser) {
    logger.send({ message: `Attempt without a logged in user`, severity: 'WARNING' })
    return { sessionError: `032 -- Invalid session data` }
  }

  const { secret, accountId, orgData, teamData, userEmail } = sessionUser

  if (!secret) {
    logger.send({ message: `Attempt with a logged in user without a secret`, severity: 'WARNING' })
    return { sessionError: `032 -- Invalid session data` }
  }

  if (!accountId) {
    logger.send({ message: `Attempt without an accountId`, severity: 'WARNING' })
    return { sessionError: `032 -- Invalid session data` }
  }

  if (!orgData) {
    logger.send({ message: `Attempt without organization data`, severity: 'WARNING' })
    return { sessionError: `032 -- Invalid session data` }
  }

  if (checkTeam && !teamData) {
    logger.send({ message: `Attempt without team data`, severity: 'WARNING' })
    return { sessionError: `032 -- Invalid session data` }
  }

  if (userEmail && (typeof userEmail !== 'string' || !userEmail.length || userEmail.length > 100) || !isValidByProEmailValidator(userEmail)) {
    logger.send({ message: 'Bad request - invalid sender email', severity: 'FATAL' })
    return { sessionError: `032 -- Invalid session data` }
  }

  return { accountId, orgData, teamData, sender: userEmail }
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

export const validateTeamDisplayName = (teamDisplayName, logger) => {
  if (!teamDisplayName || typeof teamDisplayName !== 'string' || teamDisplayName.length > 100) {
    logger.send({ message: `Bad request - invalid team name - likely a bot or attacker`, severity: 'WARNING' })
    return { status: 400, message: '037 -- Wrong request'}
  }

  return { OK: true }
}

export const validateMemberId = (memberId, logger) => {
  if (!memberId || typeof memberId !== 'string' || memberId.length !== 42) {
    logger.send({ message: 'Bad request - malformed memberId', severity: 'WARNING' })
    return { status: 400, message: `046 -- Invalid request` }
  }

  return { OK: true }
}

export const validateTeamId = (teamId, logger) => {
  if (!teamId || typeof teamId !== 'string' || teamId.length !== 40) {
    logger.send({ message: 'Bad request - malformed teamId', severity: 'WARNING' })
    return { status: 400, message: `046 -- Invalid request` }
  }

  return { OK: true }
}

export const validateHandler = (handler, type, logger) => {
  if (typeof handler === 'undefined' || typeof handler !== 'string' || handler.length > 100 || handler !== normalize(handler)) {
    logger.send({ message: `Bad request - malformed ${type} handler`, severity: 'WARNING' })
    return { status: 400, message: `039 -- Malformed ${type} handler` }
  }
  return { OK: true }
}

export const validateRequestData = (req, logger) => {
  let data
  try {
    data = JSON.parse(req.body)
  } catch (error) {
    logger.send({ message: 'Bad request - malformed request data', error, severity: 'WARNING' })
    return { status: 400, message: `045 -- Invalid request data` }
  }

  if (!data) {
    logger.send({ message: `Bad request - missing the data parameter`, severity: 'WARNING' })
    return { status: 400, message: `003 -- Missing parameters` }
  }
  return { OK: true, data }
}

export const validatePromoteParam = (promote, logger) => {
  if (typeof promote === 'undefined' || typeof promote !== 'boolean') {
    logger.send({ message: 'Bad request - invalid promote parameter', severity: 'WARNING' })
    return { status: 400, message: `046 -- Invalid request` }
  }

  return { OK: true }
}
