
import { createContext, useState } from 'react'

export const init = { loggedIn: false }

export const UserContext = createContext(init as any)
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(init)

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  )
}