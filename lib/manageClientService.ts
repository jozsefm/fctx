import { SERVER_ERROR } from './commonResponseHelper'
import { mapManageResponse, statusMap } from './manageResponseHelper'

export const getTeams = async () => {
  try {
    const result = await fetch(`/api/manage/team`, {method: 'GET', headers: {
      'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY
    }})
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