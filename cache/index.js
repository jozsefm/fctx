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
    if (!isAuthorized(request)) {
      return new Response(null, { status: 403, statusText: 'Forbidden' })
    }

    if (request.method !== 'POST') {
      return new Response(null, { status: 405, statusText: 'Method Not Allowed'});
    }

    const { pageId, pageContent } = await request.json()

    if (!pageId || !pageId.length) {
      return new Response(`Missing request data`, {
        status: 400,
        statusText: 'PAGE'
      })
    }

    if (pageContent) {
      await NOTION.put(pageId, JSON.stringify(pageContent), { expirationTtl: DAY_IN_SECONDS })

      return new Response(null, {
        status: 200,
        statusText: 'STORED'
      })

    } else {
      const cachedPageData = await NOTION.get(pageId, { type: 'json' })

      if (cachedPageData === null) {
        return new Response(null, {
          status: 204,
          statusText: 'UNCACHED'
        })
      } else {
        const json = JSON.stringify(cachedPageData, null, 2)
        
        return new Response(json, {
          status: 200,
          headers: {
            'content-type': 'application/json;charset=UTF-8'
          }
        })
      }

    }

  } catch (error) {
    const stack = JSON.stringify(error.stack)
    return new Response(`Error message: ${error.message}, stack trace: ${stack}`, { status: 400 })
  }
}

function isAuthorized (request) {
  const authorizationHeader = request.headers.get('X-Function-Authorizer')
  return authorizationHeader === FN_AUTH_CODE
}