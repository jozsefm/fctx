import React from 'react'
import Document, { Html, Head, Main, NextScript } from 'next/document'

const bodyCss = {
  overflow: 'var(--body-overflow, auto)'
}

let canonical 
export default class MyDocument extends Document {
  static async getInitialProps(ctx) { // Document's getInitialProps function is not called during client-side transitions, nor when a page is statically optimized.
    const initialProps = await Document.getInitialProps(ctx)
    canonical = process.env.VERCEL_URL !== 'fullcontextdevelopment.com' ? `https://fullcontextdevelopment.com${ctx.asPath}` : null
    return { ...initialProps }
  }

  render() {
    return (
      <Html lang='en'>
        <Head>
          <link rel="shortcut icon" type="image/svg+xml" href="/favicon.svg" />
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
          {canonical && <link rel="canonical" href={canonical} />}
          {canonical && <meta name="robots" content="noindex" />}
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
