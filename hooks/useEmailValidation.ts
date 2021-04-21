import { Ref, useCallback, useRef, useState } from 'react'
import { validEmail } from '../lib/emailValidator'

export function useEmailValidation(emailRef) {
  const [isEmailValid, setIsEmailValid] : [boolean, any] = useState(true)
  const [isEmailValidated, setIsEmailValidated] : [boolean, any] = useState(false)

  const setEmailValidity = useCallback(({ reset, multiple }) => {
    if (reset) {
      setIsEmailValid(true)
      setIsEmailValidated(false)
    } else {
      if (multiple) {
        if (emailRef.current?.value === '') {
          setIsEmailValid(true)
          setIsEmailValidated(false)
        } else {
          const emails = emailRef.current?.value?.replace(/\s+/g, '')?.split(';')
          const isValid = emails
            ?.map(email => setValidity({ email, skipSetting: true }))
            ?.reduce((answer, isValid) => answer && isValid, true)
          setIsEmailValid(isValid)
          setIsEmailValidated(true)
        }
      } else {
        const email = emailRef.current?.value
        setValidity({ email, setValid: setIsEmailValid, setValidated: setIsEmailValidated })
      }
    }
  }, [emailRef])

  const returnValues : [boolean, boolean, (arg?: any) => void ] = [isEmailValid, isEmailValidated, setEmailValidity]

  return returnValues
}

type SetValidityParams = {
  email: string;
  setValid?: any;
  setValidated?: any
  skipSetting?: boolean
}
const setValidity = ({email, setValid, setValidated, skipSetting} : SetValidityParams) => {
  let isValid
  if (email?.length > 100) {
    isValid = false
  } else {
    isValid = validEmail(email)
  }
  if (!skipSetting) {
    setValid(isValid)
    setValidated(true)
  }
  return isValid
}