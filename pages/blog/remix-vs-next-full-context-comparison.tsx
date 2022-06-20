import { Flex, Image as ChakraImage, Img } from '@chakra-ui/react'
import { Paragraph, PostFooter, PostHeading } from 'components/blog/PostElements'
import { PostLayout } from 'components/blog/PostLayout'
import { BusinessIdeaDescription, DeliveryDescription, DesignDescription, FeedbackDescription, ImageContribution, ImageWrapper, ImplementationDescription, InternalLink, OperationDescription, OrganizationDescription, ProductDescription, SoftwareDescription, StrategyDescription, SubScore } from 'components/reviews/common'
import NextjsAtAGlance from 'components/summaries/NextjsSummary'
import RemixAtAGlance from 'components/summaries/RemixSummary'
import { IMG_DATA, POST_DATES, POST_TAGS, POST_VIEWS } from 'constants/blogPosts'
import { finalNextJsStats, nextjsScores, stage1score as nxStage1, stage2score as nxStage2, stage3score as nxStage3, stage4score as nxStage4 } from 'constants/scores/next'
import { finalRemixStats, remixScores, stage1score as remStage1, stage2score as remStage2, stage3score as remStage3, stage4score as remStage4 } from 'constants/scores/remix'
import { NextSeo } from 'next-seo'
import Image from 'next/image'
import Zoom from 'react-medium-image-zoom'
import 'react-medium-image-zoom/dist/styles.css'

const postSEO = {
  title: "Remix vs Next.js - Full Context Comparison",
  description: "",
  canonical: 'https://www.fullcontextdevelopment.com/blog/remix-vs-next-full-context-comparison',
  openGraph: {
    url: 'https://www.fullcontextdevelopment.com/blog/remix-vs-next-full-context-comparison',
    title: '',
    description: "",
    site_name: 'Full Context Development Blog',
    type: 'article',
    images: [
      {
        url: '',
        width: 1600,
        height: 900,
        alt: '',
        type: 'image/jpeg',
      },
    ],
  }
}

export default function RemixVsNext() {
  return (
    <PostLayout
      title='Remix vs Next.js - Full Context Comparison'
      tags={POST_TAGS.remixVsNext}
      svg={svg}
      imgSrc={IMG_DATA.remixVsNext.article.src}
      imgAlt={IMG_DATA.remixVsNext.article.alt}
      publishDate={POST_DATES.remixVsNext.published}
      updateDate={POST_DATES.remixVsNext.lastUpdated}
      views={POST_VIEWS.remixVsNext}
      emphasis
    >
      <NextSeo {...postSEO} />
      <>
        <PostHeading id='start'>
          The clash of titans starts right now!
        </PostHeading>
        <Paragraph minorNext>
          Comparing Remix with Next might be old at this point, but I can assure you, it has never been done this way before.
          I did a <b>full context</b> review of each previously so this article will show you, without all the unnecessary detials, how they compare from the
          Full Context™ perspective. That highlights the difference in the <b>real-life</b> outcomes of using the frameworks. Here are the high level summaries:
          (If you need an introduction to what all these numbers are, read it <InternalLink newTab href='/blog/next-full-context-review/#review'>here</InternalLink>.)
        </Paragraph>
        <NextjsAtAGlance scores={nextjsScores} total={finalNextJsStats} noSummary />
        <Flex w='100%' h='40px'></Flex>
        <RemixAtAGlance scores={remixScores} total={finalRemixStats} scaleMax={4500} noSummary />

        <PostHeading id='idea' mt='60px'>
          Stage 1: Business Idea
        </PostHeading>
        <ImageWrapper>
          <Image priority layout='fill' src='/img/blog/remix/idea2.jpg' objectFit='cover' objectPosition='0 57%' alt='Blurred out image of glass-front skyscrapers towering over the viewer'/>
          <Flex pos='relative' zIndex='2' margin='0 auto' align='center'>
            <ChakraImage className='svg' width='90px' height='90px' src='/img/blog/remix/idea.svg' alt='Drawing of a man in business suite with a lightbulb over the head to represent a business idea.' />
          </Flex>
        </ImageWrapper>
        <ImageContribution>Photo by <a href="https://unsplash.com/@flo_?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Floriane Vita</a> on <a href="https://unsplash.com/?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Unsplash</a></ImageContribution>
        <BusinessIdeaDescription />
        <Paragraph minorNext>
          From the perspective of support for business opportunities <b>Next.js wins</b> 🏆 by a huge margin.
          Take a look at the capability range images below the tables to see why. It coveres a much wider area with higher level of technical fit.
          The most significant difference between the two frameworks is the inability of Remix to support Level 3 complexity projects.
          Why? You can check out my extended answer in the <InternalLink newTab href='/blog/remix-full-context-review#product'>review</InternalLink> but here's the gist of it:
          Remix can't mix <i>(pun intended)</i> with client-side state management libraries. <i>Technically</i>, you can use them together but in that case
          all the nice capabilities of Remix are flushed down the drain. So in practice you won't build the next Excel Online with Remix.
          If you check out the <InternalLink newTab href='next-full-context-review#idea'>web complexity distribution</InternalLink> it's clear that
          there's still plenty of fish in the web-sea for the framework to serve and if your project is in the upper part of the Level 1
          or in the Level 2 complexity category then the match is far from decided yet.
        </Paragraph>
        <SubScore data={nxStage1} first name='NEXT.JS' minorMb/>
        <SubScore data={remStage1} second name='REMIX' minorMb />
        <Flex w='100%' justify='center' mb='40px'>
          <Zoom>
            <Img
              borderRadius='lg'
              alt="How good fit is Next.js for the different parts of the complexity scale: Level 1 - good enough for singe page static sites, ideal for multi page static sites. Level 2 - ideal for every type of dynamic website. Level 3 - good enough for basic S.P.A.s, possible to use but great for complex client side apps. Level 4 - Not possible."
              src="/img/blog/next/next-complexity-range.png"
              width="600px"
            />
          </Zoom>
        </Flex>
        <Flex w='100%' justify='center' mb='40px'>
          <Zoom>
            <Img
              borderRadius='lg'
              alt="How good fit is Remix Run for the different parts of the complexity scale: Level 1 - possible but not great for singe page static sites, good enough for multi page static sites. Level 2 - ideal for every type of dynamic website. Level 3 - possible but not great for basic S.P.A.s, impossible for complex client side apps. Level 4 - Not possible."
              src="/img/blog/remix/remix-capability-range.png"
              width="600px"
            />
          </Zoom>
        </Flex>
        
        <PostHeading id='strategy'>
          Stage 2: Business Vision & Mission & Strategy
        </PostHeading>
        <ImageWrapper>
          <Image priority layout='fill' src='/img/blog/remix/strategy1.jpg' objectFit='cover' objectPosition='0 91%'/>
          <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px' align='center'>
            <ChakraImage className='svg' width='90px' height='90px' src='/img/blog/remix/strategy.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution><a href='https://www.freepik.com/photos/people' target='_blank'>People photo created by tirachardz - www.freepik.com</a></ImageContribution>
        <StrategyDescription />
        <SubScore data={nxStage2} first name='NEXT.JS' minorMb/>
        <SubScore data={remStage2} second name='REMIX' minorMb/>

        <PostHeading id='product'>
          Stage 3: Product Strategy & Roadmap
        </PostHeading>
        <ImageWrapper>
          <Image priority layout='fill' src='/img/blog/remix/product11.jpg' objectFit='cover' objectPosition='0 49%'/>
          <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px' align='center'>
            <ChakraImage className='svg' width='90px' height='90px' src='/img/blog/remix/product.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution><a href='https://www.freepik.com/vectors/infographic' target='_blank'>Infographic vector created by freepik - www.freepik.com</a></ImageContribution>
        <ProductDescription />
        <SubScore data={remStage3} first name='REMIX' minorMb/>
        <SubScore data={nxStage3} second name='NEXT.JS' minorMb/>

        <PostHeading id='orgproc'>
          Stage 4: Organization & Processes
        </PostHeading>
        <ImageWrapper>
          <Image priority layout='fill' src='/img/blog/remix/org1.jpg' objectFit='cover' objectPosition='0 57%'/>   
          <Flex pos='relative' zIndex='2' margin='0 auto' align='center'>
            <ChakraImage className='svg' width='90px' height='90px' src='/img/blog/remix/org.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution>Photo by <a href="https://unsplash.com/@hugorrocha?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Hugo Rocha</a> on <a href="https://unsplash.com/s/photos/sticky?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Unsplash</a></ImageContribution>
        <OrganizationDescription />
        <SubScore data={remStage4} first name='REMIX' minorMb/>
        <SubScore data={nxStage4} second name='NEXT.JS' minorMb/>

        <PostHeading id='design'>
          Stage 5: Product Design
        </PostHeading>
        <ImageWrapper overlay='#00000066'>
          <Image priority layout='fill' src='/img/blog/remix/design2.jpg' objectFit='cover' objectPosition='0 0'/>
          <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px' align='center'>
            <ChakraImage className='svg' width='90px' height='90px' src='/img/blog/remix/design.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution>Photo by <a href="https://unsplash.com/@themephotos?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Theme Photos</a> on <a href="https://unsplash.com/s/photos/design?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Unsplash</a></ImageContribution>
        <DesignDescription />

        <PostHeading id='software'>
          Stage 6: Software Design
        </PostHeading>
        <ImageWrapper overlay='#00000087'>
          <Image priority layout='fill' src='/img/blog/remix/software1.jpg' objectFit='cover' objectPosition='0 51%'/>
          <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px' align='center'>
            <ChakraImage className='svg' width='90px' height='90px' src='/img/blog/remix/software.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution><a href='https://www.freepik.com/photos/methodology' target='_blank'>Methodology photo created by rawpixel.com - www.freepik.com</a></ImageContribution>
        <SoftwareDescription />

        <PostHeading id='implementation'>
          Stage 7: Implementation & QA
        </PostHeading>
        <ImageWrapper >
          <Image priority layout='fill' src='/img/blog/remix/impl2.jpg' objectFit='cover' objectPosition='0 85%'/>
          <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px' align='center'>
            <ChakraImage className='svg' width='90px' height='90px' src='/img/blog/remix/implementation.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution>Photo by <a href="https://unsplash.com/@israelandrxde?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Israel Andrade</a> on <a href="https://unsplash.com/?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Unsplash</a></ImageContribution>
        <ImplementationDescription />

        <PostHeading id='delivery'>
          Stage 8: Delivery
        </PostHeading>
        <ImageWrapper lessBlur>
          <Image priority layout='fill' src='/img/blog/remix/dv18.jpg' objectFit='cover' objectPosition='0 35%'/>
          <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px' align='center'>
            <ChakraImage className='svg' width='90px' height='90px' src='/img/blog/remix/delivery.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution><a href='https://pixabay.com/illustrations/monitor-binary-binary-system-1307227/' target='_blank'>Binary System image from pixabay.com</a></ImageContribution>
        <DeliveryDescription />

        <PostHeading id='operation'>
          Stage 9: Operation
        </PostHeading>
        <ImageWrapper >
          <Image priority layout='fill' src='/img/blog/remix/operation2.jpg' objectFit='cover' objectPosition='0 65%'/>
          <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px' align='center'>
            <ChakraImage className='svg' width='90px' height='90px' src='/img/blog/remix/operation.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution><a href='https://www.freepik.com/vectors/internet' target='_blank'>Internet vector created by macrovector - www.freepik.com</a></ImageContribution>
        <OperationDescription />

        <PostHeading id='feedback'>
          Stage 10: Feedback
        </PostHeading>
        <ImageWrapper >
          <Image priority layout='fill' src='/img/blog/remix/feedback.jpg' objectFit='cover' objectPosition='0 13%'/>
          <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px' align='center'>
            <ChakraImage className='svg' width='90px' height='90px' src='/img/blog/remix/feedback.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution><a href='https://www.freepik.com/vectors/label' target='_blank'>Label vector created by freepik - www.freepik.com</a></ImageContribution>
        <FeedbackDescription />

        <PostFooter />
      </>
    </PostLayout>
  )
}

const svg = "PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMDAgMTY4Ij48ZGVmcy8+PHBhdGggZmlsbD0iIzJlNTM1YyIgZD0iTTAgMGgzMDB2MTY4SDB6Ii8+PGcgZmlsbC1vcGFjaXR5PSIuNSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLjYgLjYpIHNjYWxlKDEuMTcxODgpIj48Y2lyY2xlIGN4PSIyMSIgY3k9IjUyIiByPSIxMjAiIGZpbGw9IiNmZjc5MDAiLz48Y2lyY2xlIHI9IjEiIGZpbGw9IiNmZjY0MGUiIHRyYW5zZm9ybT0ibWF0cml4KC02Ny4wMjI4MiAtMTUuNjQyMzIgNDAuNDU3OTggLTE3My4zNTA3NSA2My4yIDY0LjIpIi8+PGNpcmNsZSByPSIxIiBmaWxsPSIjYWJmNmZmIiB0cmFuc2Zvcm09InJvdGF0ZSgtODguMyA2MS41IDguNykgc2NhbGUoMTAuMzIwNiA1NC40ODI0NykiLz48ZWxsaXBzZSBjeD0iMTgyIiBjeT0iNjkiIGZpbGw9IiM5OGFiYjUiIHJ4PSI2NiIgcnk9IjE4Ii8+PGVsbGlwc2UgY3g9IjIxNSIgY3k9IjExNyIgZmlsbD0iIzAwMTMyNCIgcng9Ijk0IiByeT0iMzMiLz48ZWxsaXBzZSBjeD0iMTk5IiBjeT0iMTQiIGZpbGw9IiMwMDBiMWIiIHJ4PSI1OSIgcnk9IjM4Ii8+PGNpcmNsZSBjeD0iOTAiIGN5PSI2IiByPSI1MyIgZmlsbD0iI2YzMCIvPjxlbGxpcHNlIGN4PSIxNDEiIGN5PSI1OCIgZmlsbD0iIzAwMGQzNCIgcng9IjEwIiByeT0iMzQiLz48ZWxsaXBzZSBjeD0iNTMiIGN5PSIxMjMiIGZpbGw9IiNmZjVjMDAiIHJ4PSI2MyIgcnk9IjQ1Ii8+PGNpcmNsZSByPSIxIiBmaWxsPSIjZjcwIiB0cmFuc2Zvcm09InJvdGF0ZSgyOS41IC0zMC4yIDcwLjgpIHNjYWxlKDU5LjQyNzI0IDMwLjY5OTE1KSIvPjxwYXRoIGZpbGw9IiM1Y2I2ZmYiIGQ9Ik0xMSA1M2gxOHYyOEgxMXoiLz48cGF0aCBmaWxsPSIjY2NkYWQ3IiBkPSJNMjA3LjUgNTkuM2w5LTIzLjMgMTIgNC43LTkgMjMuM3oiLz48L2c+PC9zdmc+"