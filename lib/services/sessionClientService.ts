import { SERVER_ERROR } from './commonResponseHelper'
import { mapHeartbeatResponse, mapSessionResponse, statusMap } from './sessionResponseHelper'

type LoginParams = { hash: string }
export const login = async ({ hash } : LoginParams ) => {
  try {
    const requestBody = {
      hash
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

export const heartbeat = async () => {
  try {
    const options = {
      method: 'POST'
    }

    if (process.env.NEXT_PUBLIC_DEV) {
      options['headers'] = { 'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY }
    }

    const result = await fetch(`/api/heartbeat`, options)
    const response = await result.json()
    const serverAnswer = {
      status: result.status,
      message: response.message,
      loggedIn: response.loggedIn
    }

    return mapHeartbeatResponse(serverAnswer)
  } catch (error) {
    console.error(error)
    return {
      status: statusMap.ERROR,
      message: SERVER_ERROR,
      loggedIn: 'keep'
    }
  }
}