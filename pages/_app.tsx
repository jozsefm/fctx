import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/router'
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
  useEffect(() => {
    setSession()
  }, [])
  const router = useRouter()
  const isTraining = router.pathname.startsWith('/training')
  const Layout = useMemo(() => isTraining ? TrainingLayout : SiteLayout, [isTraining])

  return (
    <ChakraProvider theme={theme}>
      <UserProvider>
        <CaptchaProvider>
          <Layout>
            <Component {...pageProps} />
          </Layout>
        </CaptchaProvider>
      </UserProvider>
    </ChakraProvider>
  )
}

export default FullContextDevelopment
