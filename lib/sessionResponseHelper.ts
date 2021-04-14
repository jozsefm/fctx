import { errorMap, SERVER_ERROR } from "./commonResponseHelper"

export const INVALID = 'INVALID'
export const statusMap = {
  'ERROR': 'ERROR',
  'LOGGEDIN': 'LOGGEDIN',
  'LOGGEDOUT': 'LOGGEDOUT'
}

export const SESSION_ERROR = `The email address or password is incorrect. Please try again!`

function mapSessionMessage (serverMessage) {
  const clientMessage = statusMap[serverMessage]
  return clientMessage || INVALID
}

type SessionResponse = {
  status: number;
  message: string;
  userName?: string;
  remaining?: number;
  isOrgAdmin?: boolean;
  isTeamAdmin?: boolean;
  type?: 'personal' | 'team'
  period?: string;
}

//TODO display the messages somehow
export function mapSessionResponse({ status, message, userName, isOrgAdmin, isTeamAdmin, type, remaining, period }: SessionResponse) {
  if (status !== 200) {
    const errorCode = message.split(' -- ')[0]
    const errorMessage = mapError(errorCode, remaining, period)
    if (!errorMessage) {
      console.error(`Unknown error received from the backend, OMG! - ${message}`)
    }

    return {
      status: statusMap.ERROR,
      message: errorMessage || SESSION_ERROR
    }
  } else {
    return {
      status: mapSessionMessage(message),
      message: null,
      data: {
        userName,
        isOrgAdmin,
        isTeamAdmin,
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