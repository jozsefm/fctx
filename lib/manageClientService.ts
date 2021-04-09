import { SERVER_ERROR } from './commonResponseHelper'
import { mapManageResponse, statusMap } from './manageResponseHelper'

export const getTeam = async () => {
  try {
    const result = await fetch(`/api/manage/team`, {method: 'GET', headers: {
      'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY
    }})
    const response = await result.json()
    console.log(response)
    const serverAnswer = {
      status: result.status,
      name: response.name,
      members: response.members,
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