export const getQuestion = async () => {
  try {
    const result = await fetch(`${process.env.VERCEL_URL}/api/captcha`, { method: 'GET', headers: {
      'x-dev-authorized': 'f60827dc-3043-4b13-9276-e19101c914c7X'
    }})
    return await result.json()
  } catch (error) {
    console.error(error)
    return 'ERROR'
  }
}

export const sendAnswer = async (number, answer, action, data) => {
  try {
    const result = await fetch(`${process.env.VERCEL_URL}/api/captcha`, { body: JSON.stringify({
      number, answer, action, data
    }), method: 'POST', headers: {
      'x-dev-authorized': 'f60827dc-3043-4b13-9276-e19101c914c7'
    }})
    const json = await result.json()
    return json
  } catch (error) {
    console.error(error)
    return { status: 'ERROR' }
  }
}