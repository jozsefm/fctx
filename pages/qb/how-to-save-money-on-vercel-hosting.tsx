import { Paragraph, PostFooter } from 'components/blog/PostElements'
import { QbLayout } from 'components/qb/QbLayout'
import { QB_DATES } from 'constants/blogPosts'
import { NextSeo } from 'next-seo'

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
          <b>Vercel is a fantastic product!</b> It makes deploying frontend and full stack applications to production a breeze.
          But it can easily outgrow the fair-use limits of both the free &amp; pro tiers. That's when you start to see prices skyrocketing.
          Is there anything you can do to tame the beast of billing or are we all destined to migrate to AWS if we are not a big enterprise?
        </Paragraph>
        <Paragraph minorNext>
          Well the final answer will depend on your scale but there are some tricks that might keep your head above the water!
          Here I will show you two techniques that can potentially reduce your costs to 1/10 of what you would
          pay by default. Both are free and requires little effort from your side to implement.
        </Paragraph>
        <Paragraph minorNext>
          <b>The two main sources of cost at Vercel</b>. Before i jump to the solution let's define the problem properly.
          Vercel charges pay-as-you-go fees for resurce usage exceeding their fair-use range. Namely for bandwith and serverless function execution.
        </Paragraph>
        <PostFooter />
      </>
    </QbLayout>
  )
}