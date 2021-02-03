import Cookies from 'js-cookie'
import { v4 as uuidv4 } from 'uuid'

const anonimusIdentity = Cookies.get('anonim-identity')

if (!anonimusIdentity) {
  Cookies.set('anonim-identity', uuidv4(), { expires: 31, sameSite: 'strict' })
}