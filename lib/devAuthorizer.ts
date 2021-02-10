import { NextApiRequest } from 'next'

export default function isAuthorized(request: NextApiRequest) {
  const authorizationHeader = request.headers['x-dev-authorized']
  return authorizationHeader === process.env.VALID_DEV_API_KEY
}
