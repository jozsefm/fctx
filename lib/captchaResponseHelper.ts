export const INVALID = 'INVALID'

export const resultMap = {
  'CORRECT': 'CORRECT',
  'WRONG': 'WRONG'
}

export const statusMap = {
  'SUCCESS': 'SUCCESS',
  'INUSE': 'INUSE',
  'ERROR': 'ERROR',
  'INITIAL': 'INITIAL',
  'SUBMITTING': 'SUBMITTING'
}

export const CLIENT_ERROR = `Something happened that shouldn't be possible! Please contact support if the problem persist.`
export const SERVER_ERROR = `An unexpected issue happened on the backend system! Please contact support if the problem persist.`
export const errorMap = {
  '001': CLIENT_ERROR,
  '002': CLIENT_ERROR,
  '003': CLIENT_ERROR,
  '004': CLIENT_ERROR,
  '005': CLIENT_ERROR,
  '006': CLIENT_ERROR,
  '007': CLIENT_ERROR,
  '008': SERVER_ERROR,
  '009': CLIENT_ERROR,
  '010': SERVER_ERROR,
  '011': `This email address is already in use. Please choose an other one. If you didn't receive the confirmation email request a new one from the login menu.`,
  '012': SERVER_ERROR,
  '013': SERVER_ERROR,
  '014': SERVER_ERROR,
  '015': CLIENT_ERROR,
  '016': `You can't use a burner email address to sign up.`,
  '017': CLIENT_ERROR,
  '018': CLIENT_ERROR,
  '019': CLIENT_ERROR,
  '020': CLIENT_ERROR,
  '021': CLIENT_ERROR,
  '026': `Please first confirm your account by using the email we sent. If you didn't receive one try to resend it from the login menu.`,
  '027': `Too many attempts were made using this email address. Please wait before trying again.`,
  '028': `The link you used has already expired, please request a new one from the login menu.`,
  '029': SERVER_ERROR,
  '030': 'You tried to use an already used password reset link. Please request a new one or in case of issues contact support.',
}


function mapAnswerResult (serverResult) {
  const clientResult = resultMap[serverResult]
  return clientResult || INVALID
}

function mapAnswerMessage (serverMessage) {
  const clientMessage = statusMap[serverMessage]
  return clientMessage || INVALID
}

export function mapAnswer({ status, result, message }: { status: number; result: string; message: string}) {
  if (status !== 200) {
    const errorCode = message.split(' -- ')[0]
    const errorMessage = errorMap[errorCode]
    if (!errorMessage) {
      console.error(`Unknown error received from the backend, OMG! - ${message}`)
    }
    return {
      status: statusMap.ERROR,
      result: mapAnswerResult(result),
      message: errorMessage || CLIENT_ERROR
    }
  } else {
    return {
      status: mapAnswerMessage(message),
      result: mapAnswerResult(result),
      message: null
    }
  }
}