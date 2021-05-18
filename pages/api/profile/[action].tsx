import withSession from 'lib/session'
import { handleProfileRequest } from 'lib/api/profile/handleProfileRequest'
import { generalRequestHandler } from 'lib/api/general'

const actionTypes = ['get']
const allowedMethods = ['POST']

export default withSession(async (req, res) => {
  const { end, status, message, action, logger } = generalRequestHandler({
    req,
    actionTypes,
    allowedMethods,
    worker: 'PROFILE'
  })

  if (end) {
    return res.end()
  }

  if (status) {
    return res.status(status).json({ message })
  }

  if (action === 'get') {
    const { status, message, email } = await handleProfileRequest(req, logger)
    return res.status(status).json({ message, email })
  }

  return res.end() // just to make sure it won't hang in some weird and mystical case
})