import { createContext, useCallback, useState, useEffect } from 'react'
import { useRouter } from 'next/router'

const DAY_IN_MS = 86400000

const init = {
  loggedIn: false,
  inProgress: false,
  error: false,
  name: ''
}

export const UserContext = createContext(init as any)
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(init)
  const router = useRouter()

  const loggedIn = useCallback((userName, skipStorage) => {
    setUser({
      loggedIn: true,
      inProgress: false,
      error: false,
      name: userName
    })

    if (!skipStorage && typeof window !== 'undefined') {
      window.localStorage.setItem('loggedin', 'true')
      window.localStorage.setItem('loggedinStart', `${Date.now()}`)
      window.localStorage.setItem('loggedinUser', `${userName}`)
    }
  }, [])

  const loggedOut = useCallback((skipStorage) => {
    setUser({...init})

    if (!skipStorage && typeof window !== 'undefined') {
      window.localStorage.setItem('loggedin', 'false')
      window.localStorage.removeItem('loggedinStart')
      window.localStorage.removeItem('loggedinUser')
    }
    router.push('/')
  }, [router])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const loggedin = window.localStorage.getItem('loggedin') === 'true'
      const loggedinUser = window.localStorage.getItem('loggedinUser')
      const loggedinStart = parseInt(window.localStorage.getItem('loggedinStart'))
      if (loggedin && loggedinStart) {
        // TODO TEST IF EXPIRY HANDLING REALLY WORKS THIS WAY
        if ((Date.now() - loggedinStart > 14 * DAY_IN_MS)) {
          // TODO also notify the user in a popup or something
          loggedOut(true)
        } else if (!user.loggedIn) {
          loggedIn(loggedinUser, true)
        }
      } else {
        if (user.loggedIn) {
          loggedOut(true)
        }
      }

      window.addEventListener('storage', (event) => {
        if (event.storageArea !== localStorage) return
        if (event.key === 'loggedinUser') {
          const userName = event.newValue
          if (userName) {
            loggedIn(userName, true)
          } else {
            loggedOut(true)
          }
        }
       });
    }
  }, [])

  return (
    <UserContext.Provider value={{ user, loggedIn, loggedOut }}>
      {children}
    </UserContext.Provider>
  )
}