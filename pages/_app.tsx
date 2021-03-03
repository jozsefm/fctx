import React, { useEffect, useMemo, useState } from 'react';
import Router, { useRouter } from 'next/router'
import { ChakraProvider, theme } from '@chakra-ui/react'
import SiteLayout from 'components/SiteLayout'
import TrainingLayout from 'components/TrainingLayout'
import setSession from 'lib/anonimusSession'
import { CaptchaProvider } from 'contexts/CaptchaProvider'
import { UserProvider } from 'contexts/UserProvider'
import 'styles/global.css'
import 'styles/notion.css'
import 'react-notion-x/src/styles.css'

function FullContextDevelopment({ Component, pageProps }) {
  const router = useRouter()
  const isTraining = router.pathname.startsWith('/training')
  const Layout = useMemo(() => isTraining ? TrainingLayout : SiteLayout, [isTraining])
  const [ isLoading, setIsLoading ] = useState(false) 

  useEffect(() => {
    setSession()

    const handleRouteChangeStart = (url, { shallow }) => {
      console.log(
        `App is changing to ${url} ${
          shallow ? 'with' : 'without'
        } shallow routing`
      )
      //setIsLoading(true)
    }

    const handleRouteChangeComplete = (url, { shallow }) => {
      console.log(
        `App has changed to ${url} ${
          shallow ? 'with' : 'without'
        } shallow routing`
      )
      //setIsLoading(false)
    }

    router.events.on('routeChangeStart', handleRouteChangeStart)
    router.events.on('routeChangeComplete', handleRouteChangeComplete)

    return () => {
      router.events.off('routeChangeStart', handleRouteChangeStart)
      router.events.off('routeChangeComplete', handleRouteChangeComplete)
    }
  }, [])

  return (
    <ChakraProvider theme={theme}>
      <UserProvider>
        <CaptchaProvider>
          {isLoading ? 'LOADING' : (
            <Layout>
              <Component {...pageProps} />
            </Layout>
          )}
        </CaptchaProvider>
      </UserProvider>
    </ChakraProvider>
  )
}

export default FullContextDevelopment
