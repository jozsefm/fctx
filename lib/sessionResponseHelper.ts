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
  '025': 'Please confirm your account before logging in by using the link we sent to your email address.',
  '032': `You are already logged in on 4 devices, that's the maximum for a single account. Please log out on one of them and try again.` 
}

function mapSessionMessage (serverMessage) {
  const clientMessage = statusMap[serverMessage]
  return clientMessage || INVALID
}

type SessionResponse = {
  status: number;
  message: string;
  userName?: string;
  remaining?: number;
  isAdmin?: boolean;
  isMember?: boolean;
  type?: 'personal' | 'team'
  period?: string;
}

//TODO display the messages somehow
export function mapSessionResponse({ status, message, userName, isAdmin, isMember, type, remaining, period }: SessionResponse) {
  if (status !== 200) {
    const errorCode = message.split(' -- ')[0]
    const errorMessage = mapError(errorCode, remaining, period)
    if (!errorMessage) {
      console.error(`Unknown error received from the backend, OMG! - ${message}`)
    }

    return {
      status: statusMap.ERROR,
      message: errorMessage || CLIENT_ERROR
    }
  } else {
    return {
      status: mapSessionMessage(message),
      message: null,
      data: {
        userName,
        isAdmin,
        isMember,
        type
      }
    }
  }
}

function mapError(errorCode, remaining, period) {
  if (remaining === undefined && period === undefined) {
    return errorMap[errorCode]
  }
  if (remaining === undefined) {
    if (period) {
      return `You have exceeded the allowed number of failed login attempts. Please wait ${period} before trying again!`
    }
  }
  return `The email address or password is incorrect. You have ${remaining} more tries before temporarily restricting login for the account.`
}