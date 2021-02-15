
import { createContext } from 'react'
import { statusMap } from '../lib/captchaResponseHelper'
export const questionInit = { status: '', message: '', question: '', tip: '', link: '', number: -1 }
export const answerInit: { status: string; message: string; result?: string } = { status: statusMap.INITIAL, message: '', result: '' }

const state = {
  question: questionInit,
  answer: answerInit
} 
export const captchaState = {
  get questionState(): typeof questionInit {
    return state.question
  },
  
  get answerState() : typeof answerInit {
    return state.answer
  },
  
  updateCaptchaState: ({ question, answer } : { question?: typeof questionInit, answer?: typeof answerInit }) => {
    if (question) {
      state.question = {
        ...state.question,
        ...question
      }
    }
    if (answer) {
      state.answer = {
        ...state.answer,
        ...answer
      }
    }
  }
} 

export const CaptchaContext = createContext(captchaState)