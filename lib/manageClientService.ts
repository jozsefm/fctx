import { SERVER_ERROR } from './commonResponseHelper'
import { mapManageResponse, statusMap } from './manageResponseHelper'

let orgCache = null
let invalidateCache = false
export const getOrganization = async () => {
  if (!orgCache || invalidateCache) {
    try {
      const result = await fetch(`/api/manage/organization`, {
        method: 'GET',
        headers: {
          'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY
        }
      })
      
      const response = await result.json()
      const serverAnswer = {
        status: result.status,
        message: response.message,
        teams: response.teams,
        orgName: response.orgName
      }
      orgCache = mapManageResponse(serverAnswer)
      invalidateCache = false
    } catch (error) {
      console.error(error)
      invalidateCache = true
      return {
        status: statusMap.ERROR,
        message: SERVER_ERROR
      }
    } 
  }
  return orgCache
}

export const inviteTeamMembers = async (teamId: string, members: { name?: string; email: string }[]) => {
  try {
    const result = await fetch(`/api/manage/invite`, {
      method: 'POST',
      headers: {
        'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY
      },
      body: JSON.stringify({
        teamId, members
      })
    })

    const response = await result.json()
    const serverAnswer = {
      status: result.status,
      message: response.message,
      failed: response.failed,
      system: response.system,
      existing: response.existing,
      burner: response.burner,
      delivered: response.delivered
    }
    return mapManageResponse(serverAnswer)
  } catch (error) {
    console.error(error)
    return {
      status: statusMap.ERROR,
      message: SERVER_ERROR
    }
  }
}

export const getInvitedUserData = async (inviteToken, token) => {
  try {
    const result = await fetch(`/api/manage/user`, {
      method: 'POST',
      headers: {
        'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY
      },
      body: JSON.stringify({
        inviteToken, token
      })
    })
    
    const response = await result.json()
    const serverAnswer = {
      status: result.status,
      message: response.message,
      user: response.user
    }
    return  mapManageResponse(serverAnswer)
  } catch (error) {
    console.error(error)
    return {
      status: statusMap.ERROR,
      message: SERVER_ERROR
    }
  } 
}

export const acceptInvitation = async (inviteToken, token, password) => {
  try {
    const result = await fetch(`/api/invite`, {
      method: 'POST',
      headers: {
        'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY
      },
      body: JSON.stringify({
        inviteToken, token, password
      })
    })
    
    const message = await result.text()
    const serverAnswer = {
      status: result.status,
      message: message,
      accepted: true
    }
    return mapManageResponse(serverAnswer)
  } catch (error) {
    console.error(error)
    return {
      status: statusMap.ERROR,
      message: SERVER_ERROR
    }
  } 
}