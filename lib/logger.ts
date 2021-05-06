export function sendLog({
  worker, message, type = 'event', error, userType, identity, sessionId, action, orgId, accountId,
  severity, accountType, email, teamHandler, orgHandler, groupId, db, inviteToken, refId
}: any) {
  console.log(`log: ${message} - in: ${worker} API${action ? ', action: ' + action : ''}${error ? '. Error: ' + (Boolean(error.stack) ? error.stack : error) : ''}`)
  
  const log: any = {
    message,
    worker,
    '@timestamp': new Date(Date.now()).toISOString()
  }

  if (email) {
    log.email = email
  }

  if (teamHandler) {
    log.teamHandler = teamHandler
  }

  if (orgHandler) {
    log.orgHandler = orgHandler
  }

  if (groupId) {
    log.groupId = groupId
  }

  if (orgId) {
    log.orgId = orgId
  }

  if (accountId) {
    log.accountId = accountId
  }

  if (refId) {
    log.refId = refId
  }

  if (userType) {
    log.userType = userType
  }

  if (accountType) {
    log.accountType = accountType
  }

  if (identity) {
    log.identity = identity
  }

  if (sessionId) {
    log.sessionId = sessionId
  }

  if (inviteToken) {
    log.inviteToken = inviteToken
  }

  if (db) {
    log.db = db
  }
  
  if (error) {
    log.error = error.message
    log.severity = severity || 'ERROR',
    log.stack = error.stack?.slice(0, 300)
  }

  if (action) {
    log.action = action
  }

  if (severity) {
    log.severity = severity
  }

  return fetch(`https://logsene-receiver.eu.sematext.com:443/${process.env.SEMATEXT_LOG}/${type}`, {
    method: 'POST',
    body: JSON.stringify(log)
  })
}

export function getLogger(config) {
  let _config = { ...config }

  const logger = {
    send: async params => {
      try {
        await sendLog({
          ..._config,
          ...params
        })
      } catch (e) {
        // TODO maybe let me know somehow
        console.error('logging failed with: ', e)
      }
    },
    config: newConfig => {
      _config = {
        ..._config,
        ...newConfig
      }
    }
  }

  return logger
}