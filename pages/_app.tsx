import React, { useEffect, useState } from "react";
import { ChakraProvider, theme } from '@chakra-ui/react'
import { SWRConfig } from "swr"
import Layout from '../components/Layout'
import fetch from "../lib/fetchJson"
import setSession from '../lib/anonimusSession'
import { CaptchaProvider, defaultCaptchaState } from '../contexts/CaptchaProvider'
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
        <CaptchaProvider>
          <Layout>
            <Component {...pageProps} />
          </Layout>
      </CaptchaProvider>
      </ChakraProvider>
    </SWRConfig>
  )
}

export default FullContextDevelopment
