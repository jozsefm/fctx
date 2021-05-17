import { SERVER_ERROR } from './commonResponseHelper'
import { mapCheckUniqueResponse, statusMap } from './checkUniqueResponseHelper'

export const checkUniqueTeam = async (teamId, newHandler) => {
  try {
    const result = await fetch(`/api/unique/team`, {
      method: 'POST',
      headers: {
        'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY
      },
      body: JSON.stringify({
        teamId,
        newHandler
      })
    })
    
    const response = await result.json()
    const serverAnswer = {
      status: result.status,
      message: response.message,
      unique: response.unique
    }
    return mapCheckUniqueResponse(serverAnswer)
  } catch (error) {
    console.error(error)
    return {
      status: statusMap.ERROR,
      message: SERVER_ERROR
    }
  } 
}

export const checkUniqueOrg = async (newHandler) => {
  try {
    const result = await fetch(`/api/unique/organization`, {
      method: 'POST',
      headers: {
        'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY
      },
      body: JSON.stringify({
        newHandler
      })
    })
    
    const response = await result.json()
    const serverAnswer = {
      status: result.status,
      message: response.message,
      unique: response.unique
    }
    return mapCheckUniqueResponse(serverAnswer)
  } catch (error) {
    console.error(error)
    return {
      status: statusMap.ERROR,
      message: SERVER_ERROR
    }
  } 
}