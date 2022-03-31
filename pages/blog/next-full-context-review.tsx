import { OrderedList, ListItem, Flex, Text, Box, SkeletonText, ListIcon, UnorderedList } from '@chakra-ui/react'
import { IMG_DATA, POST_DATES, POST_TAGS, POST_VIEWS } from 'constants/blogPosts'
import { PostLayout } from 'components/blog/PostLayout'
import { BlogToC, Paragraph, PostFooter, PostHeading, Quote } from 'components/blog/PostElements'
import { NextSeo } from 'next-seo'
import { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Script from 'next/script'
import { MobileContext } from 'contexts/MobileProvider'
import RemixAtAGlance from 'components/summaries/RemixSummary'
import { finalRemixStats, remixScores } from 'constants/scores/remix'
import dynamic from 'next/dynamic'
import { InternalLink } from 'components/reviews/common'
import { BlogTOCContext } from 'contexts/BlogTOCProvider'
import { BiSubdirectoryRight } from 'react-icons/bi'
import Scrollbars from 'rc-scrollbars'

const postSEO = {
  title: "Next.js - Full Context Review",
  description: "",
  canonical: 'https://www.fullcontextdevelopment.com/blog/next-full-context-review',
  openGraph: {
    url: 'https://www.fullcontextdevelopment.com/blog/next-full-context-review',
    title: 'Next.js - Full Context Review',
    description: "An in-depth, technical and business-impact analysis of the framework",
    site_name: 'Full Context Development Blog',
    type: 'article',
    images: [
      {
        url: 'https://www.fullcontextdevelopment.com/img/blog/hotlink-ok/social/next-review.png',
        width: 1600,
        height: 900,
        alt: 'Next.js - Full Context Review',
        type: 'image/png',
      },
    ],
  }
}

const tocItemHoverStyle = {
  '& a:hover': {
    color: 'rgb(86, 134, 255)',
    fontWeight: '500'
  }
}

const sfItems = [{name: 'Migration', href: '#migration'}]
const implItems = [
  { name: 'documentation', href: '#documentation' },
  { name: 'community', href: '#community' },
  { name: 'framework features', href: '#framework-features' },
  { name: 'styling', href: '#styling' },
  { name: 'error handling', href: '#error-handling' },
  { name: 'local development', href: '#local-development' },
  { name: 'productivity', href: '#productivity' },
  { name: 'code-quality', href: '#code-quality' },
]
const oplItems = [
  { name: 'observability', href: '#observability' },
  { name: 'Maintenance', href: '#maintenance' },
  { name: 'Customer support', href: '#customer-support' },
]
const fblItems = [
  { name: 'User feedback', href: '#user-feedback' },
  { name: 'Analytics', href: '#analytics' },
  { name: 'User Insights', href: '#user-insights' },
]

const nextToCItems = [
  {
    href: '#about',
    name: 'What else is left to be written about Next.js?'
  },
  {
    href: '#core-design',
    name: 'The core design of Next.js'
  },
]

export default function RemixReview() {
  const [ rerender, forceRerender ] = useState(false)
  const { isMobile } = useContext(MobileContext)
  const desktopToc = useRef()
  const mobileToc = useRef()
  const [ Meme, setMeme ] = useState(null)
  const [ RemixRun, setRemixRun ] = useState(null)
  const [ Framework, setFramework ] = useState(null)
  const [ ReviewMethod, setReviewMethod ] = useState(null)
  const [ BusinessIdea, setBusinessIdea ] = useState(null)
  const [ Strategy, setStrategy ] = useState(null)
  const [ OrgProc, setOrgProc ] = useState(null)
  const [ Product, setProduct ] = useState(null)
  const [ Design, setDesign ] = useState(null)
  const [ Software, setSoftware ] = useState(null)
  const [ Implementation, setImplementation ] = useState(null)
  const [ Delivery, setDelivery ] = useState(null)
  const [ Operation, setOperation ] = useState(null)
  const [ Feedback, setFeedback ] = useState(null)
  const [ ProCon, setProCon ] = useState(null)
  const [ Final, setFinal ] = useState(null)
  const [ Impact, setImpact ] = useState(null)
  const [ Conclusions, setConclusions] = useState(null)
  const { desktopTocRef, mobileTocRef, showMobileMenu, toggleMobileMenu } = useContext(BlogTOCContext)

  const tocTarget = useMemo(() => {
    return isMobile ? mobileTocRef.current : desktopTocRef.current
  }, [isMobile, mobileTocRef.current, desktopTocRef.current])

  useEffect(() => { // on back-navigation the ToC doesn't render because reasons, we need to force a rerender to make it appear.
    const desktopToC = desktopToc.current
    const mobileToC = mobileToc.current
    if (desktopToC || mobileToC) {
      forceRerender(true)
    }

    const Meme = dynamic(
      () => import('../../components/reviews/next/Meme'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setMeme(() => <Meme />)
    
    const RemixRun = dynamic(
      () => import('../../components/reviews/next/RemixRun'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setRemixRun(() => <RemixRun />)

    const Framework = dynamic(
      () => import('../../components/reviews/next/Framework'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setFramework(() => <Framework />)

    const ReviewMethod = dynamic(
      () => import('../../components/reviews/next/ReviewMethod'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setReviewMethod(() => <ReviewMethod />)

    const BusinessIdea = dynamic(
      () => import('../../components/reviews/next/BusinessIdea'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setBusinessIdea(() => <BusinessIdea />)

    const Impact = dynamic(
      () => import('../../components/reviews/next/Impact'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setImpact(() => <Impact />)

    const Strategy = dynamic(
      () => import('../../components/reviews/next/Strategy'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setStrategy(() => <Strategy />)

    const OrgProc = dynamic(
      () => import('../../components/reviews/next/OrgProc'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setOrgProc(() => <OrgProc />)

    const Product = dynamic(
      () => import('../../components/reviews/next/Product'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setProduct(() => <Product />)

    const Design = dynamic(
      () => import('../../components/reviews/next/Design'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setDesign(() => <Design />)

    const Software = dynamic(
      () => import('../../components/reviews/next/Software'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setSoftware(() => <Software />)

    const Implementation = dynamic(
      () => import('../../components/reviews/next/Implementation'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setImplementation(() => <Implementation />)

    const Delivery = dynamic(
      () => import('../../components/reviews/next/Delivery'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setDelivery(() => <Delivery />)

    const Operation = dynamic(
      () => import('../../components/reviews/next/Operation'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setOperation(() => <Operation />)

    const Feedback = dynamic(
      () => import('../../components/reviews/next/Feedback'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setFeedback(() => <Feedback />)

    const ProCon = dynamic(
      () => import('../../components/reviews/next/ProCon'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setProCon(() => <ProCon />)

    const Final = dynamic(
      () => import('../../components/reviews/next/Final'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setFinal(() => <Final />)

    const Conclusions = dynamic(
      () => import('../../components/reviews/next/Conclusions'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setConclusions(() => <Conclusions />)
  }, [])

  const toggleMobileMenuOnTocNavigation = useCallback(() => {
    if (showMobileMenu) {
      toggleMobileMenu()
    }
  }, [showMobileMenu, toggleMobileMenu])

  const toggelOnNav = toggleMobileMenuOnTocNavigation

  return (
    <PostLayout
      title='Next.js - Full Context Review'
      tags={POST_TAGS.remix}
      svg={svg}
      imgAlt={IMG_DATA.next.article.alt}
      imgSrc={IMG_DATA.next.article.src}
      publishDate={POST_DATES.next.published}
      updateDate={POST_DATES.next.lastUpdated}
      views={POST_VIEWS.remix}
      emphasis
      toc
    >
      {rerender ? <Box pos='absolute' w='0' h='0' bg='transparent' top='-1px' left='-1px'></Box>: null}
      <NextSeo {...postSEO} />
      <>
        <BlogToC tocTarget={tocTarget} toggelOnNav={toggelOnNav} tocItems={nextToCItems} />
        {/* <RemixAtAGlance scores={remixScores} total={finalRemixStats} /> */}
        <PostHeading id='about'>
          What else is left to be written about Next.js?
        </PostHeading>
        <Paragraph minorNext>
          If you are thinking along that line you are up-to-date in the frontend world! Next is so popular and honestly speaking so over-covered
          by the community that it's the natural reaction to think this is yet another one of the countless shallow introductory posts seeking for attention.
          It's very likely you would be right at any other place, but not here.
          <Text mt='15px'>
            At the Full Context Development blog, I go from <b>technical</b> details,
            to <b>real-life</b> outcomes and give you a in-depth, practical overview of the discussed technologies.
            It's like a meta-review where I document the most important concerns you have to keep in mind while working with a given tool.
          </Text>
          <Text mt='15px'>
            <b>So what about this article?</b> Besides all of the above, you will learn every nitty-gritty, technical detail of Next.js
            that will influence the financial performance of your projects, short-, mid- and long-term.
            These are the factors you should get right on a Next.js project in order to maximize profits. <br/>
            // TODO<br/>
            // Detail how to save costs on Vercel! <br/>
            I will put the influence of Next into numbers and show you the exact business metrics and mechanism how it leads to
            increased revenue and reduced costs.
          </Text>
        </Paragraph>
        <PostHeading id='core-design'>
          The core design of Next.js
        </PostHeading>
        <Paragraph minorNext>
          <b>What I'm not going to do</b>: is a boring introduction to the basics of Next. Here we only care about the core technical
          design of the framework. I will discuss the building blocks that are relevant in identifying its <b>influence</b> over the real-life outcomes of using it.
          Right after a very short look back on why does is exist in the first place. <i>(it's relevant)</i>
          <Text mt='15px'>
            <b>How it all started</b>: Do you remember the days (OK, years...) around 2015 when JavaScript fatigue was in full swing? New frameworks and build tooling were
            constantly popping into existence. People memed about choosing a project setup taking a full month. That was the environment where Next.js was born as an answer to these problems. 
          </Text>
          <Text mt='15px'>
            And to one more fundamental issue.
            People realized that SPAs are not great for SEO but still wanted to use them for many valid reasons.
            SSR was "invented" to save the day (in the context of SPAs), but it was extremly difficulty to
            set it up on a React project. Not to mention in combination with the myriad other necessary tools. <i>(Looking at you CSS-in-JS)</i>
          </Text>
        </Paragraph>
        {Meme}
        {/* <PostHeading id='remix'>
          What is Remix Run?
        </PostHeading>
        {RemixRun}
        <PostHeading id='framework'>
          The core framework design
        </PostHeading>
        {Framework}
        <PostHeading id='review'>
          The review method
        </PostHeading>
        {ReviewMethod}
        <PostHeading id='idea'>
          Stage 1: Business Idea
        </PostHeading>
        {BusinessIdea}
        <PostHeading id='strategy'>
          Stage 2: Business Vision & Mission & Strategy
        </PostHeading>
        {Strategy}
        <PostHeading id='orgproc'>
          Stage 3: Organization & Processes
        </PostHeading>
        {OrgProc}
        <PostHeading id='product'>
          Stage 4: Product Strategy & Roadmap
        </PostHeading>
        {Product}
        <PostHeading id='design'>
          Stage 5: Product Design
        </PostHeading>
        {Design}
        <PostHeading id='software'>
          Stage 6: Sofware Design
        </PostHeading>
        {Software}
        <PostHeading id='implementation'>
          Stage 7: Implementation & QA
        </PostHeading>
        {Implementation}
        <PostHeading id='delivery'>
          Stage 8: Delivery
        </PostHeading>
        {Delivery}
        <PostHeading id='operation'>
          Stage 9: Operation
        </PostHeading>
        {Operation}
        <PostHeading id='feedback'>
          Stage 10: Feedback
        </PostHeading>
        {Feedback}
        <PostHeading id='procon'>
          Pros &amp; Cons
        </PostHeading>
        {ProCon}
        <PostHeading id='score'>
          Final Score
        </PostHeading>
        {Final}
        <PostHeading id='impact'>
          Business Impact
        </PostHeading> */}
        {/* {Impact} */}
        {/* <PostHeading id='conclusions' mt='20px'>
          Conclusions
        </PostHeading>
        {Conclusions} */}
        <PostFooter />
      </>
    </PostLayout>
  )
}

const svg = "PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMDAgMTY4Ij48ZGVmcy8+PHBhdGggZmlsbD0iIzQ2NDM0NCIgZD0iTTAgMGgzMDB2MTY4SDB6Ii8+PGcgZmlsbC1vcGFjaXR5PSIuNSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLjYgLjYpIHNjYWxlKDEuMTcxODgpIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNzMgNjRoMTExdjIySDczeiIvPjxlbGxpcHNlIGN4PSIxMzkiIGN5PSIxMjIiIGZpbGw9IiMwNjA1MDYiIHJ4PSIyNTUiIHJ5PSIzOCIvPjxjaXJjbGUgcj0iMSIgZmlsbD0iIzA5MDkwOSIgdHJhbnNmb3JtPSJtYXRyaXgoLTI1Mi41NTkxIDM1LjE5ODA1IC02LjM2NjA2IC00NS42Nzg4NyA5MyAyMC4zKSIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMTIuOSA3Ny40bC00Ny0xOS4yIDguNy0yLjkgMTMuOCAxLjZ6Ii8+PHBhdGggZmlsbD0iIzEwMGYxMCIgZD0iTTE4MC41IDc1LjNMMjIwIDIxLjFsNjUuNiA0Ny42LTM5LjQgNTQuMnoiLz48Y2lyY2xlIHI9IjEiIGZpbGw9IiMwZTBjMGUiIHRyYW5zZm9ybT0ibWF0cml4KC00My45NDg5NCAtMy43MjM3NSAxLjgwNTQgLTIxLjMwNzg4IDI1IDcyLjkpIi8+PHBhdGggZmlsbD0iI2VkZWZlZSIgZD0iTTEwMyA4M2w0Ny0xOC04NiA1eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xNTUgNTZoOHYyMmgtOHoiLz48cGF0aCBkPSJNMTMyLjQgODYuM2wtNiAuMy0uOC0xNyA2LS4yeiIvPjxwYXRoIGZpbGw9IiMzMTMwMzEiIGQ9Ik00NS4xIDE1OUwxMDAgNTUuN2wtNi41IDIyLjUtMTA1LTE3Ljd6Ii8+PHBhdGggZmlsbD0iI2ZhZmFmYSIgZD0iTTkwLjcgNTQuNmwxMS42LTEuMi0zNC41IDUuMSAyNi43IDkuN3oiLz48ZWxsaXBzZSBjeD0iMTQzIiBjeT0iOTkiIGZpbGw9IiMxODE3MTciIHJ4PSI0IiByeT0iMzAiLz48L2c+PC9zdmc+"