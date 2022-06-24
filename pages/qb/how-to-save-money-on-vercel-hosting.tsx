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
          Is there anything you can do besides going around asking for cheaper alternatives? 
        </Paragraph>
        <Paragraph minorNext>
          The answer is a definitive yes! Here I will show you two techniques that can potentially reduce your costs to 1/10 of what you would
          pay by default.
        </Paragraph>
        
        <PostFooter />
      </>
    </QbLayout>
  )
}