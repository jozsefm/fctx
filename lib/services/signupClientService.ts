import { SERVER_ERROR } from './commonResponseHelper'
import { mapCheckResponse, mapSignupResponse } from './singupResponseHelper'

export const statusMap = {
  ERROR: 'ERROR',
  OK: 'OK'
}

const errorResponse = {
  error: SERVER_ERROR
}

export const clientSignup = async (data): Promise<{ error?: string; message?: string; }> => {
  try {
    const result = await fetch(`/api/account/signup`, {
      body: JSON.stringify({ data }), method: 'POST', headers: {
        'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY
      }
    })

    const response = await result.text()
    const serverAnswer = {
      status: result.status,
      message: response,
    }
    return mapSignupResponse(serverAnswer)
  } catch (error) {
    console.error(error)
    return errorResponse
  }
}

export const checkAccountData = async (data): Promise<{ error?: string; message?: string; issues?: any }> => {
  try {
    const result = await fetch(`/api/account/check`, {
      body: JSON.stringify({ data }), method: 'POST', headers: {
        'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY
      }
    })

    const response = await result.text()
    const serverAnswer = {
      status: result.status,
      message: response,
    }
    return mapCheckResponse(serverAnswer)
  } catch (error) {
    console.error(error)
    return errorResponse
  }
}