import React, { useEffect, useState } from "react";
import { ChakraProvider, theme } from '@chakra-ui/react'
import Layout from '../components/Layout'
import setSession from '../lib/anonimusSession'
import { CaptchaProvider } from '../contexts/CaptchaProvider'
import { UserProvider } from '../contexts/UserProvider'
import '../global.css'

function FullContextDevelopment({ Component, pageProps }) {
  useEffect(() => {
    setSession()
  }, [])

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
