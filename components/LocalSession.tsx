import { UserContext } from 'contexts/UserProvider'
import setCookies from 'lib/client/cookies'
import { heartbeat } from 'lib/services/sessionClientService'
import { useContext, useEffect } from 'react' 

export default function LocalSession({ children }) {
  const { setLoggedIn, setLoggedOut } = useContext(UserContext)
  
  useEffect(() => {
    const pulse = window.sessionStorage.getItem('pulse') === 'true'
    if (!pulse) {
      setCookies()
  
      heartbeat()
        .then(({ loggedIn }) => {
          if (loggedIn !== 'keep') {
            loggedIn === true ? setLoggedIn(true) : setLoggedOut(false, false)
          }
        })
        .finally(() => {
          window.sessionStorage.setItem('pulse', 'true')
        })
    }
  }, [])

  return children
}