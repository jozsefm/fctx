
import { createContext, useCallback, useState } from 'react'

export const loggedIn = { loggedIn: true }
export const loggedOut = { loggedIn: false }

const init = {
  ...loggedOut,
  inProgress: false,
  error: false,
  name: ''
}

export const UserContext = createContext(init as any)
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(init)

  const loggedIn = useCallback((userName) => {
    setUser({
      loggedIn: true,
      inProgress: false,
      error: false,
      name: userName
    })
  }, [user])

  const loggedOut = useCallback(() => {
    setUser(init)
  }, [user])

  return (
    <UserContext.Provider value={{ user, loggedIn, loggedOut }}>
      {children}
    </UserContext.Provider>
  )
}