import React, { useEffect, useMemo } from 'react';
import { useRouter } from 'next/router'
import { ChakraProvider, theme } from '@chakra-ui/react'
import SiteLayout from 'components/SiteLayout'
import BookLayout from 'components/BookLayout'
import setCookies from 'lib/client/cookies'
import { CaptchaProvider } from 'contexts/CaptchaProvider'
import { UserProvider } from 'contexts/UserProvider'
import { MobileProvider } from 'contexts/MobileProvider'
import { BackgroundProvider } from 'contexts/BackgroundProvider'
import { NavigationProvider } from 'contexts/NavigationProvider'
import { HeaderProvider } from 'contexts/HeaderProvider'
import { heartbeat } from 'lib/services/sessionClientService'
import Head from 'next/head'
import 'styles/global.css'
import 'styles/notion.css'
import 'react-notion-x/src/styles.css'
import { storeLoginStatus } from 'lib/client/localSession';

function FullContextDevelopment({ Component, pageProps }) {
  const router = useRouter()
  const isBook = router.pathname.startsWith('/book')
  const Layout = useMemo(() => isBook ? BookLayout : SiteLayout, [isBook])

  useEffect(() => {
    setCookies()
    heartbeat().then(({ loggedIn }) => storeLoginStatus(loggedIn))
  }, [])

  return (
    <>
      <Head>
        <meta name="viewport" content="viewport-fit=cover, initial-scale=1.0, width=device-width" />
      </Head>
      <ChakraProvider theme={theme}>
        <UserProvider>
          <CaptchaProvider>
            <MobileProvider>
              <BackgroundProvider>
                <NavigationProvider>
                  <HeaderProvider>
                    <Layout>
                      <Component {...pageProps} />
                    </Layout>
                  </HeaderProvider>
                </NavigationProvider>
              </BackgroundProvider>
            </MobileProvider>
          </CaptchaProvider>
        </UserProvider>
      </ChakraProvider>
    </>
  )
}

export default FullContextDevelopment
