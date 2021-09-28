import withSession from 'lib/server/withSession'
import { generalRequestHandler } from 'lib/api/general'
import { handleUpdateUserNameRequest } from 'lib/api/profile/handleUpdateUserNameRequest'
import { handleUpdateEmailRequest } from 'lib/api/profile/handleUpdateEmailRequest'
import { handleDeleteProfileRequest } from 'lib/api/profile/handleDeleteProfileRequest'
import { handleCancelEmailChangeRequest } from 'lib/api/profile/handleCancelEmailChangeRequest'

const actionTypes = ['update-name', 'update-email', 'delete-account', 'cancel-email']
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

  if (action === 'update-name') {
    const { status, message } = await handleUpdateUserNameRequest(req, logger)
    return res.status(status).json({ message })
  }

  if (action === 'update-email') {
    const { status, message } = await handleUpdateEmailRequest(req, logger)
    return res.status(status).json({ message })
  }

  if (action === 'delete-account') {
    const { status, message } = await handleDeleteProfileRequest(req, logger)
    return res.status(status).json({ message })
  }

  if (action === 'cancel-email') {
    const { status, message } = await handleCancelEmailChangeRequest(req, logger)
    return res.status(status).json({ message })
  }

  return res.end() // just to make sure it won't hang in some weird and mystical case
})