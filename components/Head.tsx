import Head from 'next/head'
import styled from '@emotion/styled'

export default function SiteHead({title = 'Full Context Development'}) {
  return (
    <Head>
      <title>{title}</title>
      <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      <link rel="shortcut icon" type="image/png" href="/favicon-small3.png" />
      <link rel="preload" href="inter.ttf" as="font" type="font/ttf"/>
    </Head>
  )
}