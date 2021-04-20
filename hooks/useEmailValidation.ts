import { Ref, useCallback, useRef, useState } from 'react'
import { validEmail } from '../lib/emailValidator'

export function useEmailValidation(emailRef) {
  const [isEmailValid, setIsEmailValid] : [boolean, any] = useState(true)
  const [isEmailValidated, setIsEmailValidated] : [boolean, any] = useState(false)

  const setEmailValidity = useCallback(({ reset }) => {
    if (reset) {
      setIsEmailValid(true)
      setIsEmailValidated(false)
    } else {
      const email = emailRef.current?.value
      if (email?.length > 100) {
        setIsEmailValid(false)
      } else {
        setIsEmailValid(validEmail(email))
      }
      setIsEmailValidated(true)
    }
  }, [emailRef])

  const returnValues : [boolean, boolean, (arg?: any) => void ] = [isEmailValid, isEmailValidated, setEmailValidity]

  return returnValues
}