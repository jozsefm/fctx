import { clearInvalidationMark, getCacheEntry, markForInvalidation, setCacheEntry } from 'lib/clientCache'
import { SERVER_ERROR } from './commonResponseHelper'

export const statusMap = {
  ERROR: 'ERROR',
  OK: 'OK'
}

const errorResponse = {
  error: SERVER_ERROR
}

export const getProfile = async (force?: boolean): Promise<{ error?: string; email?: string }> => {
  const { cachedValue, invalidate } = getCacheEntry('profile')
  if (!cachedValue || invalidate || force) {
    try {
      const result = await fetch(`/api/profile/get`, {
        method: 'POST',
        headers: {
          'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY
        }
      })
    
      const response = await result.json()
      if (result.status !== 200) {
        setCacheEntry('profile', errorResponse)
      } else {
        setCacheEntry('profile', {
          email: response.email,
          orgName: response.orgDisplayName,
          orgHanlder: response.orgHandler,
          teamName: response.teamDisplayName,
          teamHandler: response.teamHandler
        })
      }
      clearInvalidationMark('profile')
    } catch (error) {
      markForInvalidation('profile')
      console.error(error)
      return errorResponse
    }
  }
  
  return getCacheEntry('profile').cachedValue
}