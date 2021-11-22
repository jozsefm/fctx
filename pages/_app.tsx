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
import { AnnouncementProvider } from 'contexts/AnnouncementProvider'
import LocalSession from 'components/LocalSession'
import Head from 'next/head'
import 'styles/global.css'
import 'styles/notion.css'
import 'react-notion-x/src/styles.css'

function FullContextDevelopment({ Component, pageProps }) {
  const router = useRouter()
  const isBook = router.pathname.startsWith('/book')
  const Layout = useMemo(() => isBook ? BookLayout : SiteLayout, [isBook])

  useEffect(() => {
    setCookies()
  }, [])

  return (
    <>
      <Head>
        <meta name="viewport" content="viewport-fit=cover, initial-scale=1.0, width=device-width" />
        <script defer data-domain="fullcontextdevelopment.com" data-api="/scripts/api/event" src="/scripts/js/ps.js"></script>
      </Head>
      <ChakraProvider theme={theme}>
        <UserProvider>
          <CaptchaProvider>
            <MobileProvider>
              <BackgroundProvider>
                <NavigationProvider>
                  <HeaderProvider>
                    <AnnouncementProvider>
                      <LocalSession>
                        <Layout>
                          <Component {...pageProps} />
                        </Layout>
                      </LocalSession>
                    </AnnouncementProvider>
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
