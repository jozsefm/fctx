import Cookies from 'js-cookie'
import { v4 as uuidv4 } from 'uuid'

export default function setSession() {
  const anonimusIdentity = Cookies.get('fcd-session-id')
  
  if (!anonimusIdentity) {
    Cookies.set('fcd-session-id', uuidv4(), { sameSite: 'strict', path: '/api', secure: !process?.env?.NEXT_PUBLIC_DEV })
  }
}