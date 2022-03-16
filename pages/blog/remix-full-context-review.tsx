import { OrderedList, ListItem, Flex, Text, Box, Link, SkeletonText } from '@chakra-ui/react'
import { IMG_DATA, POST_DATES, POST_TAGS, POST_VIEWS } from 'constants/blogPosts'
import { PostLayout } from 'components/blog/PostLayout'
import { Paragraph, PostHeading } from 'components/blog/PostElements'
import { NextSeo } from 'next-seo'
import { useContext, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import NextLink from 'next/link'
import Head from 'next/head'
import { MobileContext } from 'contexts/MobileProvider'
import RemixAtAGlance from 'components/summaries/RemixSummary'
import { stage10score, stage1score, stage2score, stage3score, stage4score, stage5score, stage6score, stage7score, stage8score, stage9score } from 'constants/scores/remix'
import dynamic from 'next/dynamic'

const postSEO = {
  title: "Remix - Full Context Review • Blog • Full Context Development",
  description: "Find out how can Remix Run influence your project financially and how does it stand out from other React metaframeworks",
  canonical: 'https://www.fullcontextdevelopment.com/blog/remix-full-context-review',
  openGraph: {
    url: 'https://www.fullcontextdevelopment.com/blog/remix-full-context-review',
    title: 'Remix - Full Context Review',
    description: "An in-depth, technical, business-impact analysis and introduction of the framework",
    site_name: 'Full Context Development Blog',
    type: 'article',
    images: [
      {
        url: 'https://www.fullcontextdevelopment.com/img/blog/social/remix-review.png',
        width: 1600,
        height: 900,
        alt: 'Remix - Full Context Review',
        type: 'image/png',
      },
    ],
  }
}

const ToC = ({ children, target }) => {
  return target ? createPortal(children, target) : null
}

const tocW: any = {
  base: 'calc(100% - 40px)',
  md: '255px'
}

const tocM: any = {
  base: '0 20px 35px 20px',
  md: '0 20px 10px 0'
}

const tocContainerDesktopDisplay: any = {
  base: 'none',
  md: 'inline-flex'
}

const tocContainerMobileDisplay: any = {
  base: 'inline-flex',
  md: 'none'
}

const linkHoverStyle = {
  color: 'rgb(86, 134, 255)',
  cursor: 'pointer',
}

const tocItemHoverStyle = {
  color: 'rgb(86, 134, 255)',
  fontWeight: '500'
}

const InternalLink = ({children, href, newTab = false}) => {
  return <Link
    href={href}
    as={NextLink}
    passHref
  ><Text
      as='a'
      target={newTab ? '_blank' : null}
      color='#000'
      textDecor='underline'
      _hover={linkHoverStyle}
      transition={linkTransition}
    >{children}
    </Text>
  </Link>
}

const ToCItem = ({children, href}) => {
  return <ListItem _hover={tocItemHoverStyle} ml='12px'><a href={href}>{children}</a></ListItem>
}

const linkTransition = 'color 0.2s ease-out'

const baseStat = {
  total: 0,
  min: Number.POSITIVE_INFINITY,
  max: Number.NEGATIVE_INFINITY,
  average: 0,
  count: 0,
  ownTotal: 0,
  ownMin: Number.POSITIVE_INFINITY,
  ownMax: Number.NEGATIVE_INFINITY,
  ownAverage: 0,
  ownCount: 0,
}

const scores = [stage1score, stage2score, stage3score, stage4score, stage5score, stage6score, stage7score, stage8score, stage9score, stage10score]

const finalStats = scores.reduce((totalStats, stageScores) => {
  const combinedStats = stageScores.results
    .reduce((currentStats, result, i) => {

      currentStats[result.type] = result.scores
        .reduce((combinedScore, score) => {
          combinedScore.count++
          combinedScore.total += score.value

          if (score.value < combinedScore.min) {
            combinedScore.min = score.value
          }

          if (score.value > combinedScore.max) {
            combinedScore.max = score.value
          }

          combinedScore.average = (combinedScore.average * i + score.value) / (i + 1)

          if (score['own']) {
            combinedScore.ownCount++
            combinedScore.ownTotal += score.value

            if (score.value < combinedScore.ownMin) {
              combinedScore.ownMin = score.value
            }
            
            if (score.value > combinedScore.ownMax) {
              combinedScore.ownMax = score.value
            }

            combinedScore.ownAverage = (combinedScore.ownAverage * (combinedScore.ownCount - 1) + score.value) / combinedScore.ownCount
          }

          return combinedScore
        }, { ...baseStat })
      
      return currentStats
    }, {})

    Object.keys(combinedStats).forEach((type) => {
      const total = totalStats[type]
      const combined = combinedStats[type]
      
      total.count += combined.count
      total.total += combined.total

      if (combined.min < total.min) {
        total.min = combined.min
      }

      if (combined.max > total.max) {
        total.max = combined.max
      }

      total.average = (total.average * (total.count - 1) + combined.average) / total.count

      totalStats.finalScore += combined.total

      if (combined.ownTotal) {
        total.ownCount += combined.ownCount
        total.ownTotal += combined.ownTotal

        if (combined.ownMin < total.ownMin) {
          total.ownMin = combined.ownMin
        }

        if (combined.ownMax > total.ownMax) {
          total.ownMax = combined.ownMax
        }

        total.ownAverage = (total.ownAverage * (total.ownCount - 1) + combined.ownAverage) / total.ownCount

        totalStats.ownFinalScore += combined.ownTotal
      }
    })

    return totalStats
  }, {
    PR: { ...baseStat, count: 0 },
    BO: { ...baseStat, count: 0 },
    CX: { ...baseStat, count: 0 },
    UT: { ...baseStat, count: 0 },
    CO: { ...baseStat, count: 0 },
    finalScore: 0,
    ownFinalScore: 0
})

export default function RemixReview() {
  const [ rerender, forceRerender ] = useState(false)
  const { isMobile } = useContext(MobileContext)
  const desktopToc = useRef()
  const mobileToc = useRef()
  const [ Content, setContent ] = useState(null)

  const tocTarget = useMemo(() => {
    return isMobile ? mobileToc.current : desktopToc.current
  }, [isMobile, mobileToc.current, desktopToc.current])

  useEffect(() => { // on back-navigation the ToC doesn't render because reasons, we need to force a rerender to make it appear.
    const desktopToC = desktopToc.current
    const mobileToC = mobileToc.current
    if (desktopToC || mobileToC) {
      forceRerender(true)
    }

    const Content = dynamic(
      () => import('../../components/reviews/remixContent'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setContent(() => <Content />)
  }, [])

  return (
    <PostLayout
      title='Remix - Full Context Review'
      tags={POST_TAGS.remix}
      svg={svg}
      imgAlt={IMG_DATA.remix.article.alt}
      imgSrc={IMG_DATA.remix.article.src}
      publishDate={POST_DATES.remix.published}
      updateDate={POST_DATES.remix.lastUpdated}
      views={POST_VIEWS.remix}
      emphasis
    >
      {rerender ? <Box pos='absolute' w='0' h='0' bg='transparent' top='-1px' left='-1px'></Box>: null}
      <NextSeo {...postSEO} />
      <Head>
        <script src="/scripts/am4core.js"></script>
        <script src="/scripts/am4charts.js"></script>
        <script src="/scripts/theme-animated.js"></script>
        <script src="/scripts/theme-dark.js"></script>
      </Head>
      <>
        <RemixAtAGlance scores={scores} total={finalStats} />
        <Box w='100%' mt='50px'>
          <Flex ref={desktopToc} display={tocContainerDesktopDisplay} w={tocW} h='435px' m={tocM} float='left' direction='column' p='8px' bg='whitesmoke' borderRadius='md' fontFamily='Rubik' color='#42555e' border='1px solid #cbcbcb'/>
          <PostHeading id='about' postStarter>
            About the review
          </PostHeading>
          <Paragraph display='inline' postStarter>
            This is an in-depth analysis, intended to help technical decision makers in evaluating how well Remix can
            serve their project needs. It introduces the framework, then takes a deep dive into its technical capabilities and unique
            architectural choices while walking through the <InternalLink href='/roadmap' newTab>Code to Money Roadmap</InternalLink> to
            identify the business impact of Remix over every aspect of the software development process. <Text as='span' fontFamily='Roboto' fontStyle='italic'>
              (If you are not familiar with the Roadmap, don't worry. I will briefly explain every
              relevant idea as we go.)
            </Text> By the time you finish reading the review, you will have all the information necessary to
            make an objective decision about adoption and also you will be ready to convince any manager
            that might stand in your way.
            We will discover what kind of projects can benefit the most from using this framework and which types
            can't utilize its strengths. You will learn about the real life influence of Remix over the user experience,
            developer experience, organizational performance and, consequently, the expected financial results.
            Does it sound good? Then... let's do some more introduction 😉
          </Paragraph>
          <PostHeading id='fullcontext'>
            What's this Full Context stuff?
          </PostHeading>
          <Paragraph minorNext>
            As this is the first Full Context Review™ out there and virtually nobody knows what does that mean,
            let me get it out of the way. It's not your regular tech review. I created this article using the Full Context method,
            which is a well-defined system for analyzing programming tools and technologies.
            You won't be reading small code snippets showcasing how to do the simplest of stuff with Remix, then concluding it's awesome.
            What we do here is going though each and every technical factor that contributes into the financial performance of your
            software product, be it framework architecture, the quality of produced application code, the efficiency of working with Remix,
            how well it can integrate into your existing workflows and utilize existing skills among many, many other considerations. The nice thing about
            the Full Context approach is that, it provides structure and guidance for doing this without missing any important factor.
          </Paragraph>
          <Paragraph>
            But to be honest with you, thanks to this the article became quite long. On more than a few occasions it
            goes beyond Remix, as it also covers project concerns that are influenced by but not directly related to the framework.
            A few examples are: observability, product design and business strategy.
            At times, it contains exciting information you won't even find in the official docs. Other times, it will go on and on
            about things not relevant or interesting to you.
            In a sense, it pains me, but the real goal of this review is not take you on an exciting journey but to help you
            get actual work done. If what you need are structured, objective insights that you can take with yourself into any serious discussion,
            this is the material you are looking for.
            Otherwise you can 20/80 the article by reading only the Stage Scores
            and the Summary at the end. It will be worth it either way. Let's find out together if both you and Remix swiped right.
          </Paragraph>
          <Flex ref={mobileToc} display={tocContainerMobileDisplay} w={tocW} h='435px' m={tocM} float='left' direction='column' p='8px' bg='whitesmoke' borderRadius='md' fontFamily='Rubik' color='#42555e' border='1px solid #cbcbcb'/>
          <ToC target={tocTarget}>
            <>
              <Text w='100%' textAlign='center' fontSize='0.8rem' mt='3px' mb='10px'>TABLE OF CONTENTS</Text>
              <OrderedList fontSize='0.8rem' pointerEvents='all'>
                <ToCItem href='#glance'>At a glance</ToCItem>
                <ToCItem href='#about'>About the review</ToCItem>
                <ToCItem href='#fullcontext'>What's this Full Context stuff?</ToCItem>
                <ToCItem href='#remix'>What is Remix?</ToCItem>
                <ToCItem href='#framework'>The core framework design</ToCItem>
                <ToCItem href='#review'>The review method</ToCItem>
                <ToCItem href='#idea'>Stage 1: Business Idea</ToCItem>
                <ToCItem href='#strategy'>Stage 2: Business Strategy</ToCItem>
                <ToCItem href='#orgproc'>Stage 3: Organization & Processes</ToCItem>
                <ToCItem href='#product'>Stage 4: Product Strategy</ToCItem>
                <ToCItem href='#design'>Stage 5: Product Design</ToCItem>
                <ToCItem href='#software'>Stage 6: Software Design</ToCItem>
                <ToCItem href='#implementation'>Stage 7: Implementation</ToCItem>
                <ToCItem href='#delivery'>Stage 8: Delivery</ToCItem>
                <ToCItem href='#operation'>Stage 9: Operation</ToCItem>
                <ToCItem href='#feedback'>Stage 10: Feedback</ToCItem>
                <ToCItem href='#procon'>Pros &amp; Cons</ToCItem>
                <ToCItem href='#score'>Final Score</ToCItem>
                <ToCItem href='#impact'>Business Impact</ToCItem>
                <ToCItem href='#conclusions'>Conclusions</ToCItem>
              </OrderedList>
            </>
          </ToC>
        </Box>
        {Content}
      </>
    </PostLayout>
  )
}

const svg = "PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMDAgMTY4Ij48ZGVmcy8+PHBhdGggZmlsbD0iIzQ2NDM0NCIgZD0iTTAgMGgzMDB2MTY4SDB6Ii8+PGcgZmlsbC1vcGFjaXR5PSIuNSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLjYgLjYpIHNjYWxlKDEuMTcxODgpIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNzMgNjRoMTExdjIySDczeiIvPjxlbGxpcHNlIGN4PSIxMzkiIGN5PSIxMjIiIGZpbGw9IiMwNjA1MDYiIHJ4PSIyNTUiIHJ5PSIzOCIvPjxjaXJjbGUgcj0iMSIgZmlsbD0iIzA5MDkwOSIgdHJhbnNmb3JtPSJtYXRyaXgoLTI1Mi41NTkxIDM1LjE5ODA1IC02LjM2NjA2IC00NS42Nzg4NyA5MyAyMC4zKSIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMTIuOSA3Ny40bC00Ny0xOS4yIDguNy0yLjkgMTMuOCAxLjZ6Ii8+PHBhdGggZmlsbD0iIzEwMGYxMCIgZD0iTTE4MC41IDc1LjNMMjIwIDIxLjFsNjUuNiA0Ny42LTM5LjQgNTQuMnoiLz48Y2lyY2xlIHI9IjEiIGZpbGw9IiMwZTBjMGUiIHRyYW5zZm9ybT0ibWF0cml4KC00My45NDg5NCAtMy43MjM3NSAxLjgwNTQgLTIxLjMwNzg4IDI1IDcyLjkpIi8+PHBhdGggZmlsbD0iI2VkZWZlZSIgZD0iTTEwMyA4M2w0Ny0xOC04NiA1eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xNTUgNTZoOHYyMmgtOHoiLz48cGF0aCBkPSJNMTMyLjQgODYuM2wtNiAuMy0uOC0xNyA2LS4yeiIvPjxwYXRoIGZpbGw9IiMzMTMwMzEiIGQ9Ik00NS4xIDE1OUwxMDAgNTUuN2wtNi41IDIyLjUtMTA1LTE3Ljd6Ii8+PHBhdGggZmlsbD0iI2ZhZmFmYSIgZD0iTTkwLjcgNTQuNmwxMS42LTEuMi0zNC41IDUuMSAyNi43IDkuN3oiLz48ZWxsaXBzZSBjeD0iMTQzIiBjeT0iOTkiIGZpbGw9IiMxODE3MTciIHJ4PSI0IiByeT0iMzAiLz48L2c+PC9zdmc+"