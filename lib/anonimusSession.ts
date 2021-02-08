import Cookies from 'js-cookie'
import { v4 as uuidv4 } from 'uuid'

export default function setSession() {
  const anonimusIdentity = Cookies.get('anonim-identity')
  console.log('anonimus identity:', anonimusIdentity)
  
  if (!anonimusIdentity) {
    console.log('setting identity')
    Cookies.set('anonim-identity', uuidv4(), { sameSite: 'strict', path: '/api', secure: true })
  }
}