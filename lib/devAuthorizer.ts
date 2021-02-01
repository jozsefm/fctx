import { NextApiRequest } from 'next'

export default function isAuthorized(request: NextApiRequest) {
  const authorizationHeader = request.headers['x-dev-authorized']
  return authorizationHeader === 'f60827dc-3043-4b13-9276-e19101c914c7'
}
