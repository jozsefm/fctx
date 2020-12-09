import "react-notion/src/styles.css";
import "prismjs/themes/prism-tomorrow.css";
import React from "react";
import { SWRConfig } from "swr";
import fetch from "../lib/fetchJson";

export default function App({ Component, pageProps }) {
  return (
    <SWRConfig
      value={{
        fetcher: fetch,
        onError: (err) => {
          console.error(err);
        },
      }}
    >
      <Component {...pageProps} />
    </SWRConfig>
  );
}