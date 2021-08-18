const DAY_IN_SECONDS = 60 * 60 * 24

addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request))
})
/**
 * Respond with hello worker text
 * @param {Request} request
 */
async function handleRequest(request) {
  try {
    if (request.method !== 'POST') {
      return new Response(null, { status: 405, statusText: 'Method Not Allowed'});
    }

    const { data } = await request.json()
    
    if (!data) {
      return new Response(`Missing request data`, {
        status: 400,
        statusText: 'DATA'
      });
    }

    const { pageId, pageContent } = data

    if (!pageId || !pageId.length) {
      return new Response(`Missing request data`, {
        status: 400,
        statusText: 'PAGE'
      })
    }

    if (pageContent) {
      await NOTION.put(pageId, pageContent, { expirationTtl: DAY_IN_SECONDS })
      console.log(`cached data stored for page: ${pageId}`)
    } else {
      const cachedPageData = await NOTION.get(pageId)
      if (cachedPageData === null) {
        throw new Error(`The cached value for page: ${pageId} is null`)
        console.log('cached data is null')
      } else {
        console.log(`cached data for page: ${pageId} is returned`)
        const json = JSON.stringify(cachedPageData, null, 2)
        return new Response(json, {
          headers: {
            'content-type': 'application/json;charset=UTF-8'
          }
        })
      }

    }

    // just in case
    return new Response(null, {
      status: 200,
      statusText: 'SUCCESS'
    })

  } catch (error) {
    const stack = JSON.stringify(error.stack)
    return new Response(`Error message: ${error.message}, stack trace: ${stack}`, { status: 400 })
  }
}
