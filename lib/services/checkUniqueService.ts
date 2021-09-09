import { SERVER_ERROR } from './commonResponseHelper'
import { mapCheckUniqueResponse, statusMap } from './checkUniqueResponseHelper'

export const checkUniqueTeam = async (teamId, newHandler) => {
  try {
    const options = {
      method: 'POST',
      body: JSON.stringify({
        teamId,
        newHandler
      }) 
    }

    if (process.env.NEXT_PUBLIC_DEV) {
      options['headers'] = { 'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY }
    }

    const result = await fetch(`/api/unique/team`, options)
    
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
    const options = {
      method: 'POST',
      body: JSON.stringify({
        newHandler
      }) 
    }

    if (process.env.NEXT_PUBLIC_DEV) {
      options['headers'] = { 'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY }
    }

    const result = await fetch(`/api/unique/organization`, options)
    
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