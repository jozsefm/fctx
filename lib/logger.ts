export async function sendLog({worker, message, type, error}: any) {
  console.log(`log: ${message} - in: ${worker} API${error ? '. Error: ' + error : ''}`)
  try {
    const log: any = {
      message,
      worker,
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