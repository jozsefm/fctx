import { Flex, Image as ChakraImage, Img, Text } from '@chakra-ui/react'
import { Paragraph, PostFooter, PostHeading } from 'components/blog/PostElements'
import { PostLayout } from 'components/blog/PostLayout'
import { BusinessIdeaDescription, DeliveryDescription, DesignDescription, ExternalLink, FeedbackDescription, ImageContribution, ImageWrapper, ImplementationDescription, InternalLink, OperationDescription, OrganizationDescription, ProductDescription, SoftwareDescription, StrategyDescription, SubScore } from 'components/reviews/common'
import NextjsAtAGlance from 'components/summaries/NextjsSummary'
import RemixAtAGlance from 'components/summaries/RemixSummary'
import { IMG_DATA, POST_DATES, POST_TAGS, POST_VIEWS } from 'constants/blogPosts'
import { finalNextJsStats, nextjsScores, stage10score as nxStage10, stage1score as nxStage1, stage2score as nxStage2, stage3score as nxStage3, stage4score as nxStage4, stage5score as nxStage5, stage6score as nxStage6, stage7score as nxStage7, stage8score as nxStage8, stage9score as nxStage9 } from 'constants/scores/next'
import { finalRemixStats, remixScores, stage10score as remStage10, stage1score as remStage1, stage2score as remStage2, stage3score as remStage3, stage4score as remStage4, stage5score as remStage5, stage6score as remStage6, stage7score as remStage7, stage8score as remStage8, stage9score as remStage9 } from 'constants/scores/remix'
import { NextSeo } from 'next-seo'
import Image from 'next/legacy/image'
import Zoom from 'react-medium-image-zoom'
import 'react-medium-image-zoom/dist/styles.css'

const postSEO = {
  title: "Remix vs Next.js - Full Context Comparison",
  description: "Comparing the Remix and Next.js React frameworks. A practical, in-depth analysis",
  canonical: 'https://www.fullcontextdevelopment.com/blog/remix-vs-next-full-context-comparison',
  openGraph: {
    url: 'https://www.fullcontextdevelopment.com/blog/remix-vs-next-full-context-comparison',
    title: 'Remix vs Next.js - Full Context Comparison',
    description: "The final showdown between the two giants of React metaframeworks",
    site_name: 'Full Context Development Blog',
    type: 'article',
    images: [
      {
        url: 'https://www.fullcontextdevelopment.com/img/blog/hotlink-ok/social/remix-vs-next-social.jpg',
        width: 1600,
        height: 900,
        alt: 'Remix vs Next.js - Full Context Comparison',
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
        <Paragraph minorNext updateStyle>
          <b>WIP Comparison!</b> I'm releasing this review based on community request, but it's not ready and won't be fully for a while. 😓 Another honest disclaimer:
          this is based on my two previous review that are a bit outdated by now so take it for what it's worth. Nonetheless I'm sure there are quite a lot of useful
          and informative things in there to enjoy.

        </Paragraph>
        <Paragraph minorNext>
          Comparing Remix with Next might be old at this point, but I can assure you, it has never been done this way before.
          Why? Because instead of obsessing over technical details as usual <i>(e.g.: comparing how you can do the same everday tasks
            in both frameworks, with the simplest of possible examples)</i> I will shine a search light
          on the <b>things that really matter</b> when your goal is maximizing the chances
          of <b>product success</b> instead of attaining technical nirvana.
        </Paragraph>
        <Paragraph minorNext>
          We all know <ExternalLink href='/blog/remix-full-context-review'>
            Remix Run
          </ExternalLink> <i>-the new hip kid on the block-</i> and <ExternalLink href='/blog/next-full-context-review'>
            Next.js 
          </ExternalLink> <i>-the old guard-</i> well. If you don't, the links will take you to my reviews about them.
          What we might don't know well enough is ourselves, specifically our developer brains.
          That can become dangerous because they tend to lead us astray when looking at shiny, new <s>toys</s> tools.
          Let's be honest here, we all have a part that loves to ride that <i><b>hype train</b></i>.
          When the next <u>ground-</u><u>breaking</u> technology lands in our news feed,
          we all want to go, pick it up and brag about adopting it. <i>
            (At least a bit, somewhere, deep-down. OK, but... sometimes? Am I the only one this messed up?)
          </i> Remix perfectly hit this chord for many people in the frontend community.
        </Paragraph>
        <Paragraph minorNext>
          In my experience, this makes the hardest thing that any developer might have to do, even harder.
          Which is exactly what I talked about at the beginning, translating technical details into business outcomes
          and making programming decision based on financial goals.
          What I want to give everybody through this comparison is no-nonsense, practical advice for making
          a ROI based decision between these frameworks for <b>a given project</b>. Let's dive in.
        </Paragraph>
        <Paragraph minorNext updateStyle>
          <b>The Full Context System</b>: I have a few special techniques up my sleeves to help with that based on this <InternalLink newTab href='/book'>book</InternalLink> I wrote.
          We will use them here to show the influence of the frameworks
          over the 4 pillars of business value: <b>Increasing</b> &amp; <b>Protecting <u>Revenue</u></b> and <b>Avoiding</b> &amp; <b>Reducing <u>Costs</u></b>.
          It's possible to connect the technical details of any technology to these outcomes through the 5 core
          impact factors: <b>Business Opportunities</b>, <b>Customer Experience</b>, <b>Productivity</b>, <b>Utilization</b> and <b>Direct Costs</b>.
          To hook all these up into a nice system we can use <b>Impact Points</b> to measure these effects and follow the <InternalLink newTab href='/code-to-money-roadmap'>Code To Money Roadmap</InternalLink> to
          not miss out anything with relevant influence. The end result of doing that looks like this:

        </Paragraph>
        <Flex w='100%' h='25px'></Flex>
        <NextjsAtAGlance scores={nextjsScores} total={finalNextJsStats} noSummary />
        <Flex w='100%' h='40px'></Flex>
        <RemixAtAGlance scores={remixScores} total={finalRemixStats} scaleMax={4500} noSummary />
        <Paragraph minorNext mt='40px' mb='40px'>
          <i>(*Data is based on the previous reviews, the higher number is always better)</i> <br />
          These 2 charts show the combined total impact of each framework.
          Accordingly, Remix falls behind Next by <b>~15.1%</b> in impact value. <i>
            If all this doesn't make sense, you can find a nice summary of the system under the "READ FIRST" section of the <InternalLink newTab href='/code-to-money-roadmap'>Code To Money Roadmap</InternalLink>
          </i> However we can do better.
          There's a separation between a framework's <i>own</i> scores and its <i>environment's</i> values. If we narrow down the
          data to the <i>own</i> points, which exclude the influence of the platform and ecosystem tools available to be used with the frameworks,
          we will see their innate differences more clearly.
        </Paragraph>
        <NextjsAtAGlance scores={nextjsScores} total={finalNextJsStats} scaleMax={4500} noSummary own />
        <Flex w='100%' h='40px'></Flex>
        <RemixAtAGlance scores={remixScores} total={finalRemixStats} scaleMax={4500} noSummary own />
        <Paragraph minorNext mt='40px' mb='40px'>
          The bare bones impact of the frameworks shows an even larger difference. Remix is behind Next.js by a whooping <b>-31.8%</b>!
          Is that surpsising to you? There's a very good reason for each point given, I will later explain all this much better, but if you are in doubt
          you can always check the reviews themselves.
          Now we could conclude that Next.js remains king 👑 and end the article but the real situation is more complicated.
          Let's not stop here and find the places where Remix has an <b>edge</b> over Next. There are a number of
          legitimate cases where it simply is the better choice, and a tad more, solid cases where it's not.
        </Paragraph>
        <PostHeading id='idea' >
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
          Take a look at the capability range images below to see why. It coveres a much wider area with higher level of technical fit.
          As a consequence if you are unsure about the final complexity of a project Next.js is the safer bet.
        </Paragraph>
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
        <Paragraph minorNext>
          The most significant difference between the two frameworks is the inability of Remix to support Level 3 complexity projects.
          Why? You can check out my extended answer in the <InternalLink newTab href='/blog/remix-full-context-review#product'>review</InternalLink> but here's the gist of it:
          Remix can't mix <i>(pun intended)</i> with client-side state management libraries. <i>Technically</i>, you can use them together but in that case
          all the nice capabilities of Remix are flushed down the drain. So in practice you won't build the next Excel Online with Remix.
          <Text mt='25px'>
            If you check out the <InternalLink newTab href='next-full-context-review#idea'>web complexity distribution</InternalLink> <i>
              (please scroll down until you see a bell curve)
            </i> it's clear that
            there's still plenty of fish in the web-sea for Remix to compete for and if your project is in the upper part of the Level 1
            or somewhere in the Level 2 complexity categories then the match is far from over yet.
          </Text>
          <Text mt='25px'>
            Relevant only to a much smaller group of projects but Remix's support to work with zero JS can tilt the scale in its favor.
            Similarly the excellent AMP support of Next can appeal to another set of developers.
          </Text>
        </Paragraph>
        <SubScore data={nxStage1} first name='NEXT.JS' minorMb/>
        <SubScore data={remStage1} second name='REMIX' minorMb />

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
        <Paragraph minorNext>
          This stage delivers another <b>win for Next.js</b> 🥇 but the situation is not one-sided. Remix has some strong points here.
          If we put aside the fact that the strengths of Remix are not best suited for operating in a small geographical location then both frameworks
          can serve the whole spectrum of the <InternalLink newTab href='/blog/next-full-context-review#strategy'>userbase scale</InternalLink>.
          <Text mt='25px'>
            There are two real differentiators between them. For Remix it's the special focus on network resiliency that makes it a good fit for projects
            targeting locations with low-quality internet access. This is enabled by its great fit for Edge Hosting and minimized payloads on subsequent navigations.
            For Next.js it's maturity. Thanks to its age and adoption level it's a much more established tool
            along with its entire ecosystem. In financially uncertain times like we live through nowadays that makes it a way less risky choice for organizations
            where that matters.
          </Text>
          <Text mt='25px'>
            Both frameworks are aligned with different strategic goals. If you aim to <b>reduce costs</b> then <b>Next.js</b> is your best bet.
            On the other hand if you want to <b>increase revenue</b> then <b>Remix</b> has a few unique cards up its sleeve.
            I would say for <b>time-to-market</b> they are located in roughly the same category.
          </Text>
        </Paragraph>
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
        <Paragraph minorNext>
          This is the first stage where <b>Remix beats Next.js</b>! 🥊 The reasons for the defeat are Next's limitations in terms of product possibilities.
          While SSR can become costly for both frameworks, Next.js has the additional problem of hitting a build time and cost wall with SSG. ISR and
          on-demand ISR can alleviate the build time part but the cost factor remains and they create additional complexity around
          caching, revalidation timing or integrations.
          <Text mt='25px'>
            Besides this, the capabilities of the built-in router is what can interfere with your product development.
            Delivering dynamic, client-side navigation is not possible without trade-offs and hacky solutions.
            Multi-tenant applications and localized routing also have some serious issues to keep an eye on.
          </Text>
          <Text mt='25px'>
            Remix doesn't suffer from these limitations. Allowing you more options in terms of domain setup and localization,
            while offering a simpler data freshness architecture leading to better maintainability. <i>(I just made up this term to refer to decisions abour rendering
              strategy, caching and revalidation.)</i>
          </Text>
          <Text mt='25px'>
            In terms of roadmap planning, development speeds are comparable.
            Next currently have an advantage for long term delivery performance thanks to the wider selection of community resources
            and support, while Remix has an edge at the intial phases of a project thanks to the "Stacks" capability
            of its CLI. The clonable examples that Next.js provides are useful but inferior to what Remix delivers.
          </Text>
        </Paragraph>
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
        <Paragraph minorNext>
          Practically speaking the frameworks are in a tie here, but to give Remix its due by the numbers, <b>Remix comes out on top</b> 💪 at this stage as well!
          Why do I say it's a tie? The moral raising effects of adopting a new technology might be temporary. If we discount that from Remix, both
          frameworks have the same impact. But I won't discount it, the maturity benefits of Next just as well might be temporary but this is a comparison
          in June 2022 and these effect apply right now.
          <Text mt='25px'>
            There are two main differences affecting the performance of the frameworks at this stage.
            What puts Remix ahead by a huge margin are the powerful built-in tools it offers to speed up full stack development.
            Next.js has some nice capabilities in this area as well but Remix clearly innovated beyond that.
            These translate into improved developer productivity, and the way I see this, as long as your project fits into the
            categories well supported by Remix, you will ship features <i>(sometimes considerably)</i> faster with it.
          </Text>
          <Text mt='25px'>
            On the flip side, Remix didn't really prove itself yet to be scalable at massive organizations like Next.js.
            As a less mature tool it's no wonder and is likely to change in the future.
          </Text>
        </Paragraph>
        <SubScore data={remStage4} first name='REMIX' minorMb />
        <SubScore data={nxStage4} second name='NEXT.JS' minorMb />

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
        <SubScore data={nxStage5} first name='NEXT.JS' minorMb/>
        <SubScore data={remStage5} second name='REMIX' minorMb/>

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
        <SubScore data={nxStage6} first name='NEXT.JS' minorMb/>
        <SubScore data={remStage6} second name='REMIX' minorMb/>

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
        <SubScore data={nxStage7} first name='NEXT.JS' minorMb/>
        <SubScore data={remStage7} second name='REMIX' minorMb/>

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
        <SubScore data={remStage8} first name='REMIX' minorMb/>
        <SubScore data={nxStage8} second name='NEXT.JS' minorMb/>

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
        <SubScore data={remStage9} first name='REMIX' minorMb/>
        <SubScore data={nxStage9} second name='NEXT.JS' minorMb/>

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
        <SubScore data={remStage10} tie name='REMIX' minorMb/>
        <SubScore data={nxStage10} tie name='NEXT.JS' minorMb/>

        <PostFooter />
      </>
    </PostLayout>
  )
}

const svg = "PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMDAgMTY4Ij48ZGVmcy8+PHBhdGggZmlsbD0iIzJlNTM1YyIgZD0iTTAgMGgzMDB2MTY4SDB6Ii8+PGcgZmlsbC1vcGFjaXR5PSIuNSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLjYgLjYpIHNjYWxlKDEuMTcxODgpIj48Y2lyY2xlIGN4PSIyMSIgY3k9IjUyIiByPSIxMjAiIGZpbGw9IiNmZjc5MDAiLz48Y2lyY2xlIHI9IjEiIGZpbGw9IiNmZjY0MGUiIHRyYW5zZm9ybT0ibWF0cml4KC02Ny4wMjI4MiAtMTUuNjQyMzIgNDAuNDU3OTggLTE3My4zNTA3NSA2My4yIDY0LjIpIi8+PGNpcmNsZSByPSIxIiBmaWxsPSIjYWJmNmZmIiB0cmFuc2Zvcm09InJvdGF0ZSgtODguMyA2MS41IDguNykgc2NhbGUoMTAuMzIwNiA1NC40ODI0NykiLz48ZWxsaXBzZSBjeD0iMTgyIiBjeT0iNjkiIGZpbGw9IiM5OGFiYjUiIHJ4PSI2NiIgcnk9IjE4Ii8+PGVsbGlwc2UgY3g9IjIxNSIgY3k9IjExNyIgZmlsbD0iIzAwMTMyNCIgcng9Ijk0IiByeT0iMzMiLz48ZWxsaXBzZSBjeD0iMTk5IiBjeT0iMTQiIGZpbGw9IiMwMDBiMWIiIHJ4PSI1OSIgcnk9IjM4Ii8+PGNpcmNsZSBjeD0iOTAiIGN5PSI2IiByPSI1MyIgZmlsbD0iI2YzMCIvPjxlbGxpcHNlIGN4PSIxNDEiIGN5PSI1OCIgZmlsbD0iIzAwMGQzNCIgcng9IjEwIiByeT0iMzQiLz48ZWxsaXBzZSBjeD0iNTMiIGN5PSIxMjMiIGZpbGw9IiNmZjVjMDAiIHJ4PSI2MyIgcnk9IjQ1Ii8+PGNpcmNsZSByPSIxIiBmaWxsPSIjZjcwIiB0cmFuc2Zvcm09InJvdGF0ZSgyOS41IC0zMC4yIDcwLjgpIHNjYWxlKDU5LjQyNzI0IDMwLjY5OTE1KSIvPjxwYXRoIGZpbGw9IiM1Y2I2ZmYiIGQ9Ik0xMSA1M2gxOHYyOEgxMXoiLz48cGF0aCBmaWxsPSIjY2NkYWQ3IiBkPSJNMjA3LjUgNTkuM2w5LTIzLjMgMTIgNC43LTkgMjMuM3oiLz48L2c+PC9zdmc+"