import { SERVER_ERROR } from './commonResponseHelper'
import { mapSessionResponse, statusMap } from './sessionResponseHelper'

type LoginParams = { email: string, password: string, teamName?: string }
export const login = async ({ email, password, teamName } : LoginParams ) => {
  try {
    const requestBody = {
      email, password
    }

    if (teamName) {
      requestBody['teamName'] = teamName
    }

    const result = await fetch(`/api/session/login`, { body: JSON.stringify(requestBody), method: 'POST', headers: {
      'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY
    }})
    const response = await result.json()
    const serverAnswer = {
      status: result.status,
      message: response.message,
      userName: response.name,
      isAdmin: response.isAdmin,
      isMember: response.isMember,
      type: response.type,
      remaining: response.remaining,
      period: response.period
    }

    return mapSessionResponse(serverAnswer)
  } catch (error) {
    console.error(error)
    return {
      status: statusMap.ERROR,
      message: SERVER_ERROR
    }
  }
}

export const logout = async () => {
  try {
    const result = await fetch(`/api/session/logout`, {
      headers: {
        'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY
      }
    })
    const message = await result.text()
    const serverAnswer = {
      status: result.status,
      message
    }

    return mapSessionResponse(serverAnswer)
  } catch (error) {
    console.error(error)
    return {
      status: statusMap.ERROR,
      message: SERVER_ERROR
    }
  }
}