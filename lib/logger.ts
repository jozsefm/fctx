export async function sendLog({ worker, message, type = 'event', error, userType, identity}: any) {
  console.log(`log: ${message} - in: ${worker} API, user type: ${userType}, id: ${identity} ${error ? '. Error: ' + error : ''}`)
  try {
    const log: any = {
      message,
      worker,
      userType,
      id: identity
    }
    
    if (error) {
      log.error = error.message
    }

    return fetch(`https://logsene-receiver.eu.sematext.com:443/${process.env.SEMATEXT_LOG}/${type}`, {
      method: 'POST',
      body: JSON.stringify(log)
    })
  } catch (e) {
    console.log(e)
    return true
  }
}

export function getLogger(config) {
  let _config = { ...config }

  const logger = {
    send: (params) => sendLog({
      ..._config,
      ...params
    }),
    config: (newConfig) => {
      _config = {
        ..._config,
        ...newConfig
      }
    }
  }

  return logger
}