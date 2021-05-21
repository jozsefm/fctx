import { createContext, useCallback, useState, useEffect } from 'react'
import { useRouter } from 'next/router'

const DAY_IN_MS = 86400000

const init = {
  loggedIn: false,
  inProgress: false,
  error: false,
  name: '',
  isAdmin: false,
  isMember: false,
  type: 'personal',
  email: ''
}

export const UserContext = createContext(init as any)
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(init)
  const router = useRouter()

  const loggedIn = useCallback((userData: string | object, skipStorage) => {
    const userParams = typeof userData === 'string' ? JSON.parse(userData) : userData
    const newUser = {
      loggedIn: true,
      inProgress: false,
      error: false,
      ...userParams
    }
    setUser(newUser)

    if (!skipStorage && process.browser) {
      window.localStorage.setItem('loggedin', 'true')
      window.localStorage.setItem('loggedinStart', `${Date.now()}`)
      window.localStorage.setItem('loggedinUser', JSON.stringify(newUser))
    }
  }, [])

  const loggedOut = useCallback((skipStorage, skipNavigation?) => {
    setUser({...init})

    if (!skipStorage && process.browser) {
      window.localStorage.setItem('loggedin', 'false')
      window.localStorage.removeItem('loggedinStart')
      window.localStorage.removeItem('loggedinUser')
    }
    !skipNavigation && router.push('/')

    window.dispatchEvent(new CustomEvent('logout'))
  }, [router])

  useEffect(() => {
    if (process.browser) {
      const loggedin = window.localStorage.getItem('loggedin') === 'true'
      const loggedinUser = window.localStorage.getItem('loggedinUser')
      const loggedinStart = parseInt(window.localStorage.getItem('loggedinStart'))
      if (loggedin && loggedinStart) {
        // TODO TEST IF EXPIRY HANDLING REALLY WORKS THIS WAY
        if ((Date.now() - loggedinStart > 15 * DAY_IN_MS)) {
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
          const userData = event.newValue
          if (userData) {
            loggedIn(userData, true)
          } else {
            loggedOut(true)
          }
        }
       });
    }
  }, [])

  const updateUser = useCallback((update) => {
    setUser({
      ...user,
      ...update
    })
    
    const loggedinUser = JSON.parse(window.localStorage.getItem('loggedinUser'))
    window.localStorage.setItem('loggedinUser', JSON.stringify({
      ...loggedinUser,
      ...update
    }))
  }, [user])

  return (
    <UserContext.Provider value={{ user, loggedIn, loggedOut, updateUser }}>
      {children}
    </UserContext.Provider>
  )
}