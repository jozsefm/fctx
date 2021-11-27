import Head from 'next/head'

export default function SiteHead({title = 'Full Context Development', loadPaddle = false}) {
  return (
    <Head>
      <title>{title}</title>
      {loadPaddle && <script src="https://cdn.paddle.com/paddle/paddle.js" async></script>}
    </Head>
  )
}