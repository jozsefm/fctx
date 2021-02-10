import React, { useEffect } from "react";
import { ChakraProvider, theme } from '@chakra-ui/react'
import { SWRConfig } from "swr"
import Layout from '../components/Layout'
import fetch from "../lib/fetchJson"
import setSession from '../lib/anonimusSession'
import '../global.css'

function FullContextDevelopment({ Component, pageProps }) {
  useEffect(() => {
    setSession()
  }, [])
  return (
    <SWRConfig
      value={{
        fetcher: fetch,
        onError: (err) => {
          console.error(err);
        },
      }}
    >
      <ChakraProvider theme={theme}>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </ChakraProvider>
    </SWRConfig>
  )
}

export default FullContextDevelopment
