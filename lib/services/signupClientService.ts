import { SERVER_ERROR } from './commonResponseHelper'
import { mapSignupResponse } from './singupResponseHelper'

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

    const response = await result.json()
    const serverAnswer = {
      status: result.status,
      message: response.message,
    }
    return mapSignupResponse(serverAnswer)
  } catch (error) {
    console.error(error)
    return errorResponse
  }
}