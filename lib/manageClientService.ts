import { SERVER_ERROR } from './commonResponseHelper'
import { mapManageResponse, statusMap } from './manageResponseHelper'

export const getOrganization = async () => {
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
    return mapManageResponse(serverAnswer)
  } catch (error) {
    console.error(error)
    return {
      status: statusMap.ERROR,
      message: SERVER_ERROR
    }
  }
}

export const InviteTeamMembers = async (teamId: string, members: { name?: string; email: string }[]) => {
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
      failed: response.failed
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