export const sendRating = async ({ rating, chapter }): Promise<any> => {
  try {
    const options = {
      method: 'POST',
      body: JSON.stringify({
        rating, chapter
      }) 
    }

    if (process.env.NEXT_PUBLIC_DEV !== 'false') {
      options['headers'] = { 'x-dev-authorized': process.env.NEXT_PUBLIC_DEV_API_KEY }
    }

    fetch(`/api/feedback`, options)

  } catch (error) {
    console.error(error)
  }
}