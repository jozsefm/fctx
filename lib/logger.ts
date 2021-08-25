const type = 'event'
export function sendLog({ worker, message, action, error, severity, ...rest }: any) {
  if (process.env.NEXT_PUBLIC_DEV) {
    console.log(`log: ${message} - in: ${worker} API${action ? ', action: ' + action : ''}${error ? '. Error: ' + (Boolean(error.stack) ? error.stack : error) : ''}`)
  }

  let log: any = {
    message: `${message} - ${action} - ${worker} API`,
    service: worker,
    timestamp: Date.now(),
    hostname: process.env.VERCEL_URL,
  }

  let attributes: any = {
    ...rest
  }

  if (error) {
    attributes.error = error.message
    log.logtype = 'ERROR',
    attributes.stack = error.stack?.slice(0, 300)
  }

  // severity might be manually set to something other than ERROR, even if there was an error so we need to apply the override.
  if (severity) {
    log.logtype = severity
  }


  if (action) {
    attributes.action = action
  }
  
  log = {
    ...log,
    attributes
  }

  return fetch(`https://log-api.eu.newrelic.com/log/v1`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Api-Key': process.env.NEW_RELIC,
    },
    body: JSON.stringify(log)
  })
}

export function getLogger(config) {
  let _config = { ...config }

  const logger = {
    send: params => {
      return sendLog({
        ..._config,
        ...params
      }).catch((e) => console.log('Logging failed: ', e))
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