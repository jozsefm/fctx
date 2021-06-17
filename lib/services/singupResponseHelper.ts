import { CLIENT_ERROR, errorMap } from "./commonResponseHelper"

type SignupResponse = {
  status: number
  message: string
}

export function mapSignupResponse({ status, message }: SignupResponse) {
  if (status !== 200) {
    const errorCode = message.split(' -- ')[0]
    const errorMessage = errorMap[errorCode]
    if (!errorMessage) {
      console.error(`Unknown error received from the backend, OMG! - ${message}`)
    }

    return {
      message: errorMessage || CLIENT_ERROR
    }
  } else {
    return {}
  }
}