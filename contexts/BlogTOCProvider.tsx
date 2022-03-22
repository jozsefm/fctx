import { createContext, useCallback, useRef, useState } from 'react'

const init = {
  desktopTocRef: null,
  mobileTocRef: null,
  toggleMobileMenu: () => { },
  showMobileMenu: false
  
}

export const BlogTOCContext = createContext(init)
export const BlogTOCProvider = ({ children }) => {
  const desktopTocRef = useRef(null)
  const mobileTocRef = useRef(null)
  const [ showMobileMenu, setShowMobileMenu ] = useState(false)
  
  const toggleMobileMenu = useCallback(() => {
    setShowMobileMenu(!showMobileMenu)
  }, [showMobileMenu])


  return (
    <BlogTOCContext.Provider value={{ desktopTocRef, mobileTocRef, toggleMobileMenu, showMobileMenu }}>
      {children}
    </BlogTOCContext.Provider>
  )
}