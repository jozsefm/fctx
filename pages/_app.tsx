import React, { useEffect } from "react";
import { ChakraProvider, theme } from '@chakra-ui/react'
import { SWRConfig } from "swr"
import Layout from '../components/Layout'
import fetch from "../lib/fetchJson"
import setSession from '../lib/anonimusSession'
import { CaptchaContext, captchaState } from '../contexts/CaptchaContext'
import '../global.css'

const swrConfig = {
  fetcher: fetch,
  onError: (err) => {
    console.error(err);
  },
}

function FullContextDevelopment({ Component, pageProps }) {
  useEffect(() => {
    setSession()
  }, [])
  return (
    <SWRConfig value={swrConfig}>
      <ChakraProvider theme={theme}>
        <CaptchaContext.Provider value={captchaState}>
          <Layout>
            <Component {...pageProps} />
          </Layout>
      </CaptchaContext.Provider>
      </ChakraProvider>
    </SWRConfig>
  )
}

export default FullContextDevelopment
