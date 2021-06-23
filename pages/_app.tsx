import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/router'
import { ChakraProvider, theme } from '@chakra-ui/react'
import SiteLayout from 'components/SiteLayout'
import TrainingLayout from 'components/TrainingLayout'
import setSession from 'lib/anonimusSession'
import { CaptchaProvider } from 'contexts/CaptchaProvider'
import { UserProvider } from 'contexts/UserProvider'
import { MobileProvider } from 'contexts/MobileProvider'
import { BackgroundProvider } from 'contexts/BackgroundProvider'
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
  }, [])

  return (
    <ChakraProvider theme={theme}>
      <UserProvider>
        <CaptchaProvider>
          <MobileProvider>
            <BackgroundProvider>
              {isLoading ? 'LOADING' : (
                <Layout>
                  <Component {...pageProps} />
                </Layout>
                )}
            </BackgroundProvider>
          </MobileProvider>
        </CaptchaProvider>
      </UserProvider>
    </ChakraProvider>
  )
}

export default FullContextDevelopment
