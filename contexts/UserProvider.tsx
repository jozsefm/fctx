
import { createContext, useCallback, useState, useEffect } from 'react'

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
    // TODO store in local storage as well
  }, [user])

  const loggedOut = useCallback(() => {
    setUser(init)
    // TODO update the local storage as well
  }, [user])

  useEffect(() => {
    // TODO store it in localStorage and check there on page load.
  }, [])

  return (
    <UserContext.Provider value={{ user, loggedIn, loggedOut }}>
      {children}
    </UserContext.Provider>
  )
}