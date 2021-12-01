import { createSession } from 'lib/db/createSession'
import { getSessionCount } from 'lib/db/getSessionCount'
import { getUser } from 'lib/db/getUser'

export const authHandler = async (hash, logger) => {
  let res
  res = await getUser({ hash })

  if (res.error) {
    await logger.send({ message: 'Problem getting the user', db: 'supabase', error: res.error})
    return { status: 500, message: '014 -- Database error while authenticating.' }
  }

  const { user } = res

  if (!user) {
    await logger.send({ message: 'Login attempt for non-existent user', severity: 'WARNING'})
    return { status: 500, message: '001 -- Auth error' }
  }

  const { sessionLimit, confirmed } = user
  if (typeof sessionLimit === 'undefined' || typeof confirmed === 'undefined') {
    return { status: 500, message: '014 -- Database error while authenticating.' }
  }

  if (!confirmed) {
    // TODO confirm user otherwise block access.
  }

  res = await getSessionCount({ hash })

  if (res.error) {
    await logger.send({ message: 'Problem counting the sessions', db: 'supabase', error: res.error})
    return { status: 500, message: '014 -- Database error while authenticating.' }
  }

  const { sessions } = res
  if (sessions < sessionLimit) {
    const { session, error } = await createSession({ hash })
    if (error) {
      await logger.send({ message: 'Problem creating new session', db: 'supabase', error: res.error})
      return { status: 500, message: '014 -- Database error while authenticating.' }
    }
    if (session) {
      return { OK: true, id: session.sessionId }
    } else {
      return { status: 500, message: '014 -- Database error while authenticating.' }
    }
  } else {
    // TODO maybe redirect to a description page about too many logins.
    return { status: 400, message: '093 -- Max sessions reached' }
  }
}

