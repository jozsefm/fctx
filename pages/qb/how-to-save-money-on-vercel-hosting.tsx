import { Img } from '@chakra-ui/image'
import { Flex } from '@chakra-ui/layout'
import { Paragraph, PostFooter } from 'components/blog/PostElements'
import { QbLayout } from 'components/qb/QbLayout'
import { QB_DATES } from 'constants/blogPosts'
import { NextSeo } from 'next-seo'
import Zoom from 'react-medium-image-zoom'
import 'react-medium-image-zoom/dist/styles.css'

const postSEO = {
  title: "How To Save Money On Vercel Hosting",
  description: "Vercel can become costly very fast, here are 2 tips to save big there",
  canonical: 'https://www.fullcontextdevelopment.com/qb/how-to-save-money-on-vercel-hosting',
  openGraph: {
    url: 'https://www.fullcontextdevelopment.com/qb/how-to-save-money-on-vercel-hosting',
    title: 'How To Save Money On Vercel Hosting',
    description: "Vercel can become costly very fast, here are 2 tips to save big there",
    site_name: 'Full Context Development Quick Bits',
    type: 'article',
    // images: [
    //   {
    //     url: 'https://www.fullcontextdevelopment.com/img/qb/hotlink-ok/interviewsSocial.jpg',
    //     width: 1600,
    //     height: 900,
    //     alt: 'Software Engineering Interviews Are Only Good For',
    //     type: 'image/jpeg',
    //   },
    // ],
  }
}

const imgWidth: any = {
  base: '90%',
  md: '700px'
}

export default function SaveOnVercel() {
  return (
    <QbLayout
      title='How To Save Money On Vercel Hosting'
      publishDate={QB_DATES.saveMoneyOnVercel.published}
      updateDate={QB_DATES.saveMoneyOnVercel.lastUpdated}
    >
      <NextSeo {...postSEO} />
      <>
        <Paragraph minorNext>
          <b>Vercel is a fantastic tool!</b> It makes deploying frontend and full stack applications to production a breeze.
          But most non-hobby projects can easily outgrow the fair-use limits of both the free &amp; pro tiers. That's when you start to see prices skyrocketing.
          Is there anything you can do to tame the beast of billing or are we all destined to migrate to AWS if we are not a big enterprise?
        </Paragraph>
        <Paragraph minorNext>
          Well, the final answer will depend on the product's scale but there are some tricks that can help to keep your head above the water!
          Here I will show you 2 techniques that can potentially reduce the costs to 1/10 of what you would
          pay by default. Both are free and requires little effort from your side to implement.
        </Paragraph>
        <Paragraph minorNext>
          <b>The two main sources of cost at Vercel</b>. Before i jump to the solution let's define the problem properly.
          Vercel charges hefty pay-as-you-go fees for resurce usage exceeding their fair-use range.
          Namely for bandwith and serverless function execution:
        </Paragraph>
        <Flex w='100%' justify='center' mb='40px'>
          <Zoom>
            <Img
              borderRadius='lg'
              alt="Pay as you go pricing of Vercel"
              src="/img/qb/vercel/combined.jpg"
              width={imgWidth}
            />
          </Zoom>
        </Flex>
        <Paragraph minorNext>
          This means you have to pay <b>$400</b> each time the project consumes the same ammount of resources as included in the the fair use limits.
          
        </Paragraph>
        <Paragraph minorNext>
          <b>How to save on serverless function execution</b>: You only need to care about this if you deploy any custom APIs or use SSR in your hosted project.
          Why SSR? Rendering those pages in the cloud gets billed though this category. My advice is based on my experience running a Next.js project on
          Vercel but it should apply directly to all other supported frameworks.
        </Paragraph>
        <PostFooter />
      </>
    </QbLayout>
  )
}