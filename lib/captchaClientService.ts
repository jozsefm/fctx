import { mapAnswer, statusMap, SERVER_ERROR } from './captchaResponseHelper'

export const getQuestion = async () => {
  try {
    const result = await fetch(`/api/captcha`, { method: 'GET', headers: {
      'x-dev-authorized': 'f60827dc-3043-4b13-9276-e19101c914c7'
    }})
    return await result.json()
  } catch (error) {
    console.error(error)
    return {
      status: statusMap.ERROR,
      message: SERVER_ERROR
    }
  }
}

export const sendAnswer = async (number, answer, action, data) => {
  try {
    const result = await fetch(`/api/captcha`, { body: JSON.stringify({
      number, answer, action, data
    }), method: 'POST', headers: {
      'x-dev-authorized': 'f60827dc-3043-4b13-9276-e19101c914c7'
    }})
    const json = await result.json()
    const serverAnswer = {
      status: result.status,
      ...json
    }
    return mapAnswer(serverAnswer)
  } catch (error) {
    console.error('Error sending answer: ', error)
    return {
      status: statusMap.ERROR,
      message: SERVER_ERROR
    }
  }
}