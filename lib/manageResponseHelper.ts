import { CLIENT_ERROR, errorMap, SERVER_ERROR } from "./commonResponseHelper"

export const INVALID = 'INVALID'
export const statusMap = {
  'ERROR': 'ERROR'
}

function mapServerMessage (serverMessage) {
  const clientMessage = statusMap[serverMessage]
  return clientMessage || INVALID
}

function mapMembers (teamMembers: SessionResponse['members']) {
  return teamMembers.map(member => member)
}

type SessionResponse = {
  status?: number;
  message?: string;
  name?: string;
  // members?: Array<{name: string, email: string, status: string, lastModified: string}>;
  members?: Array<string>;
}

export function mapManageResponse({ status, message, name, members }: SessionResponse) {
  if (status !== 200) {
    const errorCode = message.split(' -- ')[0]
    const errorMessage = errorMap[errorCode]
    if (!errorMessage) {
      console.error(`Unknown error received from the backend, OMG! - ${message}`)
    }

    return {
      status: statusMap.ERROR,
      message: errorMessage || CLIENT_ERROR
    }
  } else {
    return {
      name,
      members: mapMembers(members)
    }
  }
}