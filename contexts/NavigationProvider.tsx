import { createContext, useState } from 'react'

const init = {
  isNavigating: false,
  setIsNavigating: null
}

export const NavigationContext = createContext(init)
export const NavigationProvider = ({ children }) => {
  const [ isNavigating, setIsNavigating ] = useState(false)
  
  return (
    <NavigationContext.Provider value={{ isNavigating, setIsNavigating }}>
      {children}
    </NavigationContext.Provider>
  )
}