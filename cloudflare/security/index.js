addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request))
})

const HEADERS = [
  "content-security-policy-report-only",
  "content-security-policy",
  "feature-policy",
  "nel",
  "report-to",
  "accept-ch",
  "referrer-policy",
  "strict-transport-security",
  "link"
]


/**
 * Remove unnecessary headers from static assets
 * @param {Request} request
 */
async function handleRequest(request) {
  let response = await fetch(request.url)
  let ct = response.headers.get('content-type')
  if (typeof(ct) === "string" && !ct.includes("text/html")) {
    response = new Response(response.body,response)
    HEADERS.forEach(h => response.headers.delete(h))
  }
  return response
}
