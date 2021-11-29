import { UserContext } from 'contexts/UserProvider'
import setCookies from 'lib/client/cookies'
import { heartbeat } from 'lib/services/sessionClientService'
import { useContext, useEffect } from 'react' 

export default function LocalSession({ children }) {
  const { setLoggedIn, setLoggedOut } = useContext(UserContext)
  
  useEffect(() => {
    setCookies()

    heartbeat()
      .then(({ loggedIn }) => {
        if (loggedIn !== 'keep') {
          loggedIn === true ? setLoggedIn(true) : setLoggedOut(false, false)
        }
      })
  }, [])

  return children
}