import withSession from "lib/server/withSession"
import isAuthorized from 'lib/server/devAuthorizer'
import { getLogger } from 'lib/server/logger'
import br from 'lib/server/badRequest'
import { handleTeamUniquenessCheckRequest } from "lib/api/unique/handleTeamUniquenessCheckRequest"
import { handleOrgUniquenessCheckRequest } from "lib/api/unique/handleOrgUniquenessCheckRequest"

const actionTypes = ['organization', 'team']
const allowedMethods = ['POST']

export default withSession(async (req, res) => {
  const action = req.query?.action as string // It can be a string[] as well per official type declaration
  const userId = req.session?.get('user')?.accountId
  const userType = userId ? 'registered' : 'anonim'
  const identity = userId
  const sessionId = req.cookies['fcd-session-id']
  // TODO check identity is valid befor setting it
  const logger = getLogger({ worker: 'UNIQUE CHECK', userType, identity, sessionId })

  if (!allowedMethods.includes(req.method)) {
    logger.send({message: `Wrong method access attempt: ${req.method}`, severity: 'WARNING' })
    return res.end()
  }

  if (!action) {
    logger.send({message: `Access attempt without action`, severity: 'WARNING' })
    return res.end()
  }

  if (!actionTypes.includes(action)) {
    logger.send({ message: `Bad request - wrong action: ${action.slice(0, 30)}`, severity: 'WARNING' })
    return res.status(400).json({message: br('004', 'Wrong action')})
  }
  
  logger.config({action})

  if (!isAuthorized(req)) {
    logger.send({ message: `Unauthorized access attempt`, severity: 'WARNING' })
    return res.end()
  }

  if (!sessionId || !userType) {
    logger.send({ message: `Access attempt without sessionId`, severity: 'WARNING' })
    return res.end()
  }

  if (action === 'organization') {
    const { status, message, unique } = await handleOrgUniquenessCheckRequest(req, logger)
    return res.status(status).json({ message, unique })
  }

  if (action === 'team') {
    const { status, message, unique } = await handleTeamUniquenessCheckRequest(req, logger)
    return res.status(status).json({ message, unique })
  }

  return res.end() // just to make sure it won't hang in some weird and mystical case
})
