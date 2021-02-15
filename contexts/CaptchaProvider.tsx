
import { createContext, useCallback, useState } from 'react'
import { statusMap } from '../lib/captchaResponseHelper'
export const questionInit = { status: '', message: '', question: '', tip: '', link: '', number: -1 }
export const answerInit: { status: string; message: string; result?: string } = { status: statusMap.INITIAL, message: '', result: '' }

export const defaultCaptchaState: any = {
  question: questionInit,
  answer: answerInit
}

export const CaptchaContext = createContext(defaultCaptchaState)
export const CaptchaProvider = ({ children }) => {
  const [captchaState, setCaptchaState] = useState(defaultCaptchaState)

  const updateCaptchaState = useCallback((state) => {
    setCaptchaState({
      question: { ...captchaState.question, ...state.question },
      answer: { ...captchaState.answer, ...state.answer }
    })
  }, [captchaState, setCaptchaState])

  return (
    <CaptchaContext.Provider value={{ captchaState, updateCaptchaState }}>
      {children}
    </CaptchaContext.Provider>
  )
}