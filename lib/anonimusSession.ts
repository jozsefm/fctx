import Cookies from 'js-cookie'
import { v4 as uuidv4 } from 'uuid'

export default function setSession() {
  const anonimusIdentity = Cookies.get('anonim-identity')
  
  if (!anonimusIdentity) {
    Cookies.set('anonim-identity', uuidv4(), { sameSite: 'strict', path: '/api', secure: !process?.env?.NEXT_PUBLIC_DEV })
  }
}