import { CLIENT_ERROR, errorMap } from "./commonResponseHelper"

export const statusMap = {
  ERROR: 'ERROR',
  OK: 'OK'
}

type CheckUniqueResponse = {
  status?: number
  message?: string
  unique?: boolean
}
export function mapCheckUniqueResponse({ status, message, unique }: CheckUniqueResponse) {
  if (status !== 200) {
    const errorCode = message.split(' -- ')[0]
    const errorMessage = errorMap[errorCode]

    if (!errorMessage) {
      console.error(`Unknown error received from the backend, OMG! - ${message}`)
    }

    return {
      status: statusMap.ERROR,
      message: errorMessage || CLIENT_ERROR
    }
  } else {
    return {
      unique
    }
  }
}