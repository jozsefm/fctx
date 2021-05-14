import { CLIENT_ERROR, errorMap } from "./commonResponseHelper"

export const INVALID = 'INVALID'
export const statusMap = {
  ERROR: 'ERROR',
  OK: 'OK'
}

type ManageResponse = {
  status?: number;
  message?: string;
  teams?: any
  team?: any
  orgName?: string
  failed?: string[]
  burner?: string[]
  system?: string[]
  existing?: string[]
  delivered?: number
  exceeding?: number
  full?: boolean
  user?: {
    name?: any
    teamName?: string
    teamHandler?: string
    orgName?: string
    orgHandler?: string
  },
  ownTeam?: {
    teamDisplayName: string
    members: any[]
    maxMembers: number
  }
}
export function mapManageResponse({ status, message, teams, team, orgName, failed, system, existing, burner, delivered, exceeding, full, user, ownTeam }: ManageResponse) {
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
    } else if (team) {
      response = {
        teamMembers: team
      }
    } else if (ownTeam) {
      response = {
        team: ownTeam
      }
    } else if (user) {
      response = {
        user
      }
    } else if (typeof delivered !== 'undefined' || typeof exceeding !== 'undefined' || typeof full !== 'undefined' || burner || failed || system || existing) {
      response = {
        burner,
        failed,
        system,
        existing,
        delivered,
        exceeding,
        full
      }
    } else {
      // user successfully removed - no extra response content is sent
      // same goes for succesful team renaming
      response = {
        message
      }
    }
    return response
  }
}