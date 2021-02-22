import { mapAnswer, statusMap, SERVER_ERROR } from './captchaResponseHelper'

type LoginParams = { email: string, password: string }
export const login = async ({ email, password } : LoginParams ) => {
  try {
    const result = await fetch(`/api/session/login`, { body: JSON.stringify({
      email, password
    }), method: 'POST', headers: {
      'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY
    }})
    const text = await result.text()
    const serverAnswer = {
      status: result.status,
      text
    }
    console.log(serverAnswer)
    return serverAnswer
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
    const text = await result.text()
    const serverAnswer = {
      status: result.status,
      text
    }
    console.log(serverAnswer)
    return serverAnswer
  } catch (error) {
    console.error(error)
    return {
      status: statusMap.ERROR,
      message: SERVER_ERROR
    }
  }
}