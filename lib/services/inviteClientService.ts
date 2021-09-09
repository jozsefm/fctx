import { SERVER_ERROR } from './commonResponseHelper'
import { mapInviteResponse } from './inviteResponseHelper'

export const statusMap = {
  ERROR: 'ERROR',
  OK: 'OK'
}

const errorResponse = {
  message: SERVER_ERROR
}

export const acceptInvite = async (password, inviteToken, token): Promise<any> => {
  try {
    const options = {
      method: 'POST',
      body: JSON.stringify({
        password, inviteToken, token
      }) 
    }

    if (process.env.NEXT_PUBLIC_DEV) {
      options['headers'] = { 'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY }
    }

    const result = await fetch(`/api/invite`, options)
  
    const response = await result.json()
    const serverAnswer = {
      status: result.status,
      message: response.message,
    }
    return mapInviteResponse(serverAnswer)
  } catch (error) {
    console.error(error)
    return errorResponse
  }
}