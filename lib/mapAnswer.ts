export const INVALID = 'INVALID'

export const resultMap = {
  'CORRECT': 'CORRECT',
  'WRONG': 'WRONG'
}

export const messageMap = {
  'SUCCESS': 'SUCCESS',
  'INUSE': 'INUSE',
  'ERROR': 'ERROR'
}

export const errorMap = {
  '001': '',
  '002': '',
  '003': '',
  '004': '',
  '005': '',
  '006': '',
  '007': '',
  '008': '',
  '009': '',
  '010': '',
  '011': '',
  '012': '',
  '013': '',
  '014': ''
}


function mapAnswerResult (serverResult) {
  const clientResult = resultMap[serverResult]
  return clientResult || INVALID
}

function mapAnswerMessage (serverMessage) {
  const clientMessage = messageMap[serverMessage]
  return clientMessage || INVALID
}

export default function mapAnswer ({status, result, message}) {
  if (status !== 200) {
    return true
  } else {
    return {
      result: mapAnswerResult(result),
      status: mapAnswerMessage(message)
    }
  }
}