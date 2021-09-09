import { SERVER_ERROR } from './commonResponseHelper'
import { mapSessionResponse, statusMap } from './sessionResponseHelper'

type LoginParams = { email: string, password: string, teamHandler?: string, orgHandler?: string }
export const login = async ({ email, password, teamHandler, orgHandler } : LoginParams ) => {
  try {
    const requestBody = {
      email, password
    }

    if (teamHandler) {
      requestBody['teamHandler'] = teamHandler
    }

    if (orgHandler) {
      requestBody['orgHandler'] = orgHandler
    }

    const options = {
      method: 'POST',
      body: JSON.stringify(requestBody) 
    }

    if (process.env.NEXT_PUBLIC_DEV) {
      options['headers'] = { 'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY }
    }

    const result = await fetch(`/api/session/login`, options)
    const response = await result.json()
    const serverAnswer = {
      status: result.status,
      message: response.message,
      userName: response.name,
      isOrgAdmin: response.isOrgAdmin,
      isTeamAdmin: response.isTeamAdmin,
      type: response.type,
      remaining: response.remaining,
      period: response.period,
      accountId: response.accountId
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
    const options = {
      method: 'GET'
    }

    if (process.env.NEXT_PUBLIC_DEV) {
      options['headers'] = { 'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY }
    }

    const result = await fetch(`/api/session/logout`, options)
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