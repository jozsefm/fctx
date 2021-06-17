import Head from 'next/head'

export default function SiteHead({title = 'Full Context Development', loadPaddle = false}) {
  return (
    <Head>
      <title>{title}</title>
      <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      <link rel="shortcut icon" type="image/png" href="/favicon-small3.png" />
      <link rel="preload" href="inter.ttf" as="font" type="font/ttf" crossOrigin='true'/>
      <link rel="preconnect" href="https://fonts.gstatic.com" />
      <link href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500&display=swap" rel="stylesheet" />
      <link href="https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@400;700&display=swap" rel="stylesheet" />
      <script src="https://cdn.paddle.com/paddle/paddle.js" async></script>
    </Head>
  )
}