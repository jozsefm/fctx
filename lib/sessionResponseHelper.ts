export const INVALID = 'INVALID'
export const statusMap = {
  'ERROR': 'ERROR',
  'LOGGEDIN': 'LOGGEDIN',
  'LOGGEDOUT': 'LOGGEDOUT'
}

export const CLIENT_ERROR = `The email address or password is incorrect. Please try again!`
export const SERVER_ERROR = `An unexpected issue happened on the backend system! Please contact support if the problem persist.`
export const errorMap = {
  '020': CLIENT_ERROR,
  '022': SERVER_ERROR,
  '023': CLIENT_ERROR,
  '024': SERVER_ERROR,
  '025': 'Please confirm your account before logging in by using the link we sent to your email address.'
}

function mapSessionMessage (serverMessage) {
  const clientMessage = statusMap[serverMessage]
  return clientMessage || INVALID
}

//TODO display the messages somehow
export function mapSessionResponse({ status, message, userName }: { status: number; message: string; userName?: string }) {
  if (status !== 200) {
    const errorCode = message.split(' -- ')[0]
    const errorMessage = errorMap[errorCode]
    if (!errorMessage) {
      console.error(`Unknown error received from the backend, OMG! - ${message}`)
    }

    console.log({status, message})

    return {
      status: statusMap.ERROR,
      message: errorMessage || CLIENT_ERROR
    }
  } else {
    return {
      status: mapSessionMessage(message),
      message: null,
      userName,
    }
  }
}