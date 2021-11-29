import React from 'react'
import Document, { Html, Head, Main, NextScript } from 'next/document'
import { isCanonical, setCanonical } from 'lib/client/canonicalEnv'

const bodyCss = {
  overflow: 'var(--body-overflow, auto)'
}
export default class MyDocument extends Document {
  static async getInitialProps(ctx) { // Document's getInitialProps function is not called during client-side transitions, nor when a page is statically optimized.
    const initialProps = await Document.getInitialProps(ctx)
    setCanonical(process.env.VERCEL_ENV !== 'production')
    return { ...initialProps }
  }

  render() {
    return (
      <Html lang='en'>
        <Head>
          <link
            rel="preload"
            href="/fonts/inter-var-latin.woff2"
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
          <link href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500&display=swap" rel="stylesheet" />
          <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap" rel="stylesheet" />
          <link rel="icon" href="/favicon.ico" sizes="any" />
          <link rel="icon" href="/icon.svg" type="image/svg+xml" />
          <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
          <link rel="manifest" href="/manifest.webmanifest" />
          <meta name="theme-color" content="#ffffff" />
          {isCanonical() && <meta name="robots" content="noindex" />}
        </Head>
        <body style={bodyCss}>
          <script src='/noflash.js' />
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}
