import { CLIENT_ERROR, errorMap, SERVER_ERROR } from "./commonResponseHelper"

export const INVALID = 'INVALID'
export const statusMap = {
  ERROR: 'ERROR',
  OK: 'OK'
}

function mapServerMessage (serverMessage) {
  const clientMessage = statusMap[serverMessage]
  return clientMessage || INVALID
}

type ManageResponse = {
  status?: number;
  message?: string;
  teams?: any
  orgName?: string
  failed?: string[]
  burner?: string[]
  system?: string[]
  existing?: string[]
  delivered?: number
  user?: {
    name?: any
    teamName?: string
    teamHandler?: string
    orgName?: string
    orgHandler?: string
  }
  accepted?: boolean
}
  export function mapManageResponse({ status, message, teams, orgName, failed, system, existing, burner, delivered, user, accepted }: ManageResponse) {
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
    let response
    if (teams) {
      response = {
        teams,
        orgName
      }
    } else if (user) {
      response = {
        user
      }
    } else if (accepted) {
      response = {
        status: statusMap.OK,
        message
      }
    } else {
      response = {
        burner,
        failed,
        system,
        existing,
        delivered
      }
    }
    return response
  }
}