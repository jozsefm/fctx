import { createContext, useState } from 'react'

const init = {
  announcementVisible: false,
  setAnnouncementVisible: (() => {}) as any
}

export const AnnouncementContext = createContext(init)
export const AnnouncementProvider = ({ children }) => {
  const [ announcementVisible, setAnnouncementVisible ] = useState(init.announcementVisible)
  return (
    <AnnouncementContext.Provider value={{ announcementVisible, setAnnouncementVisible }}>
      {children}
    </AnnouncementContext.Provider>
  )
}