import React from "react";
import Head from 'next/head'

export default function App({ Component, pageProps }) {
  return (
    <div>
      <Head>
        <meta name="viewport" content="viewport-fit=cover, initial-scale=1.0, width=device-width" />
        <script defer data-domain="fullcontextdevelopment.com" data-api="/scripts/api/event" src="/scripts/js/ps.js"></script>
      </Head>
      <Component {...pageProps} />
    </div>
  );
}