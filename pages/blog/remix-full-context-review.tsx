import { OrderedList, ListItem, Flex, Text, Box, Link, UnorderedList, Image as ChakraImage, Divider } from '@chakra-ui/react'
import { IMG_DATA, POST_DATES, POST_TAGS, POST_VIEWS } from 'constants/blogPosts'
import { PostLayout } from 'components/blog/PostLayout'
import { Paragraph, PostHeading, Quote } from 'components/blog/PostElements'
import { NextSeo } from 'next-seo'
import { useContext, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import NextLink from 'next/link'
import Head from 'next/head'
import { MobileContext } from 'contexts/MobileProvider'
import Image from 'next/image'
import RemixAtAGlance from 'components/summaries/RemixSummary'
import { TwitterTweetEmbed } from 'react-twitter-embed'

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

const updates = {
  1: new Date('2022-03-16T00:01:01Z').toUTCString().split(',')[1].split(' 00')[0]
}

const ToC = ({ children, target }) => {
  return target ? createPortal(children, target) : null
}

const memeW: any = {
  base: 'calc(100% - 32px)',
  md: '100%'
}

const memeM: any = {
  base: '0 16px 35px 16px',
  md: '0 0 35px 0'
}

const tocW: any = {
  base: 'calc(100% - 40px)',
  md: '255px'
}

const tocM: any = {
  base: '0 20px 35px 20px',
  md: '0 20px 10px 0'
}

const proconMx: any = {
  base: 'calc(2.5% + 20px)',
  md: '0'
}

const proconListMl: any = { base: '20px', md: '57px' }

const proconListMr: any = { base: '20px', md: '30px' }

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

const colGap: any = {
  columnGap: '10px'
}

const ulMr: any = {
  base: '15px',
  md: '30px'
}

const Code = ({children}) => {
  return <Box display='inline-block' bg='#ebebeb' color='#e30000' px='0.3rem' borderRadius='md'>
    <code>{children}</code>
  </Box>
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

const ExternalLink = ({ children, href }) => {
  return <Link
    href={href}
    target='_blank'
    color='#000'
    textDecor='underline'
    _hover={linkHoverStyle}
    transition={linkTransition}
  >{children}</Link>
}

const ToCItem = ({children, href}) => {
  return <ListItem _hover={tocItemHoverStyle} ml='12px'><a href={href}>{children}</a></ListItem>
}

const linkTransition = 'color 0.2s ease-out'

const imgWrpW = {
  base: '96%',
  md: '100%'
}

const imgWrpMl = {
  base: '2%',
  md: '0'
}

const ImageWrapper = ({ children, overlay = '#00000038', lessBlur = false }) => (
  <Flex w={imgWrpW} ml={imgWrpMl} h='170px' pos='relative' mt='5px' borderRadius='md' sx={{ span: { 'borderRadius': '0.375rem' }, 'img:not(.svg)': { filter: lessBlur ? 'blur(1px)' : 'blur(2px)' } }}>
    {children}
    <Flex pos='absolute' top='0' bottom='0' left='0' right='0' bg={overlay} zIndex='1' borderRadius='md' />
  </Flex>
)

const ImageContribution = ({ children }) => <Text w='100%' mb='5px' mt='8px' fontSize='0.7rem' textAlign='center' color='#565656'>{children}</Text>

const scoreW: any = {
  base: '85%',
  md: '100%'
}

const subscoreDir: any = {
  base: 'column',
  md: 'row'
}

const scoreLineW: any = {
  base: '100%',
  md: 'calc(50% - 5px)'
}

const SubScore = ({ data }) => {
  return (
    <Flex direction={subscoreDir} mb='50px' mt='10px' w={scoreW} p='35px 20px 0 20px' pos='relative' fontSize='0.9rem' bg='#f8f8f8' wrap='wrap' sx={colGap} mx='auto'>
      <Text as='h4' pos='absolute' pl='10px' top='0' left='0' right='0' fontWeight='400' fontSize='1.05rem' color='#2246c7' lineHeight='38px' bg='#cbdaff'><ChakraImage w='24px' h='24px' src='/img/blog/review/score.svg' display='inline-block' mr='10px' pos='relative' top='5px' />STAGE {data.stage}. SCORES</Text>
      {data.results.map((result, i) => { // index is fine as this is a static list
        return (
          <Flex key={i} w={data.results.length === 1 || result.fullW ? '100%' : scoreLineW} mt='15px' mb='20px'>
            <Flex mr='15px'>
              <ChakraImage w='40px' h='40px' src={`/img/blog/review/${result.type.toLocaleLowerCase()}-currency.svg`}/>
            </Flex>
            <Flex direction='column' w='100%'>
                <Flex direction='row' h='100%'vb >
                  <Flex direction='column' w='100%' borderBottom='1px solid rgb(55, 65, 81)' pb='10px'>
                    <Flex mb='6px'>
                      <Text fontWeight='800' pt='10px'>{stageNameMap[result.type]}</Text>
                    </Flex>
                    {result.scores.map((score, i) => {
                      return (
                        <Flex key={i} mb='6px'>
                          <Text minW='13px'  fontWeight={score.value < 0 ? '800' : null }>
                            {`${score.value >= 0 ? '+' : '-'}`}
                          </Text>
                          <Text minW='62px'>{`${Math.abs(score.value)}`}</Text>
                          <Text fontSize='0.8rem'>{score.desc}</Text>
                        </Flex>
                      )
                    })}
                  </Flex>
                </Flex>
                <Flex mt='6px' align='center'>
                  <Text minW='13px'>{result.total >= 0 ? '+' : '-'}</Text>
                  <Text minW='62px'>{Math.abs(result.total)}</Text>
                  <Text fontWeight='bold'>{result.type} - Impact Point</Text>
                </Flex>
            </Flex>
          </Flex>
        )
      })}
    </Flex>
  )
}

const ScoreLine = ({ children, value, border = false, gap = false }) => {
  return (
    <Flex
      mb={border || gap ? '6px' : null}
      w='95%'
      justify='space-between'
      borderBottom={border ? '1px solid #374151' : null}
      fontWeight={border ? '600' : null}
    >
      <Text ml={border ? null : '15px'} fontStyle={border ? null : 'italic'}>
        {children}:
      </Text>
      <Text fontSize='0.8rem' lineHeight='1.45rem'>{Math.round(value)}</Text>
    </Flex>
  )
}

const sectionW: any = {
  base: '100%',
  md: 'auto'
}

const ScoreSection = ({ data, type }) => {
  return (
    <Flex w={sectionW} minW='280px' mt='15px'>
      <Flex mr='15px'>
        <ChakraImage w='55px' h='55px' src={`/img/blog/review/${type.toLocaleLowerCase()}-currency.svg`}/>
      </Flex>
      <Flex direction='column' w='100%'>
        <Flex direction='row' h='100%'>
          <Flex direction='column' w='100%' pb='10px'>
            <Flex mb='6px'>
              <Text fontSize='1rem' fontWeight='800' pt='17px'>{stageNameMap[type]}</Text>
            </Flex>
            <ScoreLine value={data.total} border>Total</ScoreLine>
            <ScoreLine value={data.max}>Highest</ScoreLine>
            <ScoreLine value={data.min}>Lowest</ScoreLine>
            <ScoreLine value={data.average}>Average</ScoreLine>
            <ScoreLine value={data.count} gap>Entries</ScoreLine>
            <ScoreLine value={data.ownTotal} border>Own Total</ScoreLine>
            <ScoreLine value={data.ownMax}>Own Highest</ScoreLine>
            <ScoreLine value={data.ownMin}>Own Lowest</ScoreLine>
            <ScoreLine value={data.ownAverage}>Own Average</ScoreLine>
            <ScoreLine value={data.ownCount}>Own Entries</ScoreLine>
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  )
}

const summaryW = {
  base: '100%',
  lg: '280px'
}

const summaryMinW = {
  base: '100%',
  lg: '0'
}

const checkR = {
  base: 'max(-4%, -15px)',
  sm: '8px'
}

const Summary = () => {
  return (
    <Flex w={summaryW} minW={summaryMinW} mt='15px'>
      <Flex mr='15px'>
        <ChakraImage w='60px' h='60px' src={`/img/blog/remix/final/recommended3.svg`}/>
      </Flex>
      <Flex direction='column' w='100%' wrap='wrap'>
        <Flex direction='row' h='100%'>
          <Flex direction='column' w='100%' pb='10px'>
            <Flex mb='6px'>
              <Text fontWeight='800' fontSize='1rem' pt='18px'>RECOMMENDED FOR:</Text>
            </Flex>
            <Flex W='100%' align='center' mt='15px' justify='space-between'>
              <Flex w='100%' align='center'>
                <ChakraImage w='40px' h='40px' src={`/img/blog/remix/final/global3.svg`} mr='10px'/>
                <Text fontWeight='600' fontSize='.8rem'>GLOBAL USER BASE</Text>
              </Flex>
              <ChakraImage w='25px' h='25px' src={`/img/blog/remix/final/check.svg`} ml='15px' />
            </Flex>
            <Flex W='100%' align='center' mt='15px' justify='space-between'>
              <Flex w='100%' align='center'>
                <ChakraImage w='40px' h='40px' src={`/img/blog/remix/final/server2.svg`} mr='10px'/>
                <Text fontWeight='600' fontSize='.8rem' lineHeight='1rem'>DISPLAYED DATA <br /> LIVES ON THE <br /> BACKEND</Text>
              </Flex>
              <ChakraImage w='25px' h='25px' src={`/img/blog/remix/final/check.svg`} ml='15px' />
            </Flex>
            <Flex W='100%' align='center' mt='15px' justify='space-between'>
              <Flex w='100%' align='center'>
                <ChakraImage w='40px' h='40px' src={`/img/blog/remix/final/speed3.svg`} mr='10px'/>
                <Text fontWeight='600' fontSize='.8rem' lineHeight='1rem'>PERFORMANCE IS <br /> BUSINESS CRITICAL</Text>
              </Flex>
              <ChakraImage w='25px' h='25px' src={`/img/blog/remix/final/check.svg`} ml='15px' />
            </Flex>
            <Flex W='100%' align='center' mt='15px' justify='space-between'>
              <Flex w='100%' align='center'>    
                <ChakraImage w='40px' h='40px' src={`/img/blog/remix/final/targeted1.svg`} mr='10px'/>
                <Text fontWeight='600' fontSize='.8rem' lineHeight='1rem'>DYNAMIC / <br /> PERSONALIZED <br /> CONTENT</Text>
              </Flex>
              <ChakraImage w='25px' h='25px' src={`/img/blog/remix/final/check.svg`} ml='15px' />
            </Flex>
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  )
}

const finalFs: any = {
  base: '1rem',
  md: '1.15rem'
}

const ownMr: any = {
  base: '0',
  sm: '25px'
}

const finScoreTextLh: any = {
  base: '20px',
  lg: '55px'
}

const finScoreTextMY: any = {
  base: '10px',
  lg: '0'
}

const finScoreDir: any = {
  base: 'column',
  lg: 'row'
}

const finScoreP: any = {
  base: '60px 40px 0 10px',
  sm: '60px 40px 0 40px'
}

const FinalScore = ({ data }) => {
  return (
    <Flex direction={finScoreDir} mb='50px' mt='10px' w={scoreW} p={finScoreP} pos='relative' fontSize='0.9rem' bg='#f8f8f8' wrap='wrap' justify='space-between' sx={colGap} mx='auto'>
      <Flex direction={finScoreDir} pos='absolute' pl='70px' top='0' left='0' right='0' bg='#fff4cb' justify='space-between' minH='55px'>
        <Text as='h4' fontWeight='600' fontSize={finalFs} color='#c76e22' lineHeight={finScoreTextLh} mt={finScoreTextMY}>
          <ChakraImage w='50px' h='50px' src='/img/blog/review/final.svg' display='inline-block' pos='absolute' left='10px' top='3px' />
          THE FINAL SCORE: {data.finalScore} IP
        </Text>
        <Text as='h4' fontWeight='500' fontSize='.9rem' color='#c76e22' lineHeight={finScoreTextLh} mr={ownMr} mb={finScoreTextMY}>
          OWN SCORE: {data.ownFinalScore} IP
        </Text>
      </Flex>
      <ScoreSection data={data.BO} type='BO'/>
      <ScoreSection data={data.CX} type='CX'/>
      <ScoreSection data={data.PR} type='PR'/>
      <ScoreSection data={data.UT} type='UT'/>
      <ScoreSection data={data.CO} type='CO' />
      <Summary />
    </Flex>
  )
}

const chartOverflowY: any = {
  base: 'scroll',
  'xl': 'visible'
}

const chartShadow: any = {
  base: 'none',
  'xl': '2xl'
}

const chartSX = {
  '@media screen and (min-width: 1em) and (max-width: 39em)': {
    'div': {
      left: '40vw !important'
    }
  },
  '@media screen and (min-width: 40em) and (max-width: 61em)': {
    'div': {
      left: '35vw !important',
    }
  },
  '@media screen and (min-width: 62em) and (max-width: 79em)': {
    'div': {
      left: '25vw !important',
    }
  },
  '@media screen and (min-width: 80em)': {
    'div': {
      left: '0 !important',
    }
  }
}

const biMb: any = {
  base: '10px',
  md: '30px'
}

const BusinessImpact = () => {
  useEffect(() => {
    if (process.browser) {
      const am4core = window['am4core']
      const am4charts = window['am4charts']
      const am4themes_animated = window['am4themes_animated']
      const am4themes_dark = window['am4themes_dark']
      am4core.useTheme(am4themes_animated)
      am4core.useTheme(am4themes_dark)

      const chart = am4core.create('impact-diagram', am4charts.SankeyDiagram)

      const CXBase = 1800 / 4
      const PRBase = 10010 / 6
      const UTBase = 2250 / 2
      const COBase = 1350
      const BOBase = 2400 / 4 
  
      chart.data = [
        { from: 'Improved Customer Experience', to: 'Higher Conversion Rate', value: CXBase },
        { from: 'Higher Conversion Rate', to: 'Increased Sales', value: Math.min(CXBase, 2000) },
        { from: 'Increased Sales', to: 'Increased Revenue', value: Math.min(CXBase, 2000) + Math.min(PRBase, 2000) + Math.min(BOBase, 2000) },

        { from: 'Improved Customer Experience', to: 'Higher Customer Engagement', value: CXBase },
        { from: 'Higher Customer Engagement', to: 'Increased Customer Loyalty', value: Math.min(CXBase / 3, 3000) },
        { from: 'Increased Customer Loyalty', to: 'Increased Revenue', value: Math.min(CXBase / 3, 3000) },

        { from: 'Improved Customer Experience', to: 'Improved Customer Retention', value: CXBase },
        { from: 'Improved Customer Retention', to: 'Protecting Revenue', value: Math.min(CXBase, 5000) + Math.min(PRBase, 1000) / 3 },

        { from: 'Improved Customer Experience', to: 'More Organic Recommendations', value: CXBase },
        { from: 'More Organic Recommendations', to: 'Lower Cost of Customer Acquisition', value: Math.min(CXBase, 1000) },
        { from: 'Lower Cost of Customer Acquisition', to: 'Reduced Costs', value: Math.min(CXBase, 2000) },

        { from: 'Higher Customer Engagement', to: 'Lower Cost of Delay', value: Math.min(CXBase / 3, 1000) },
        { from: 'Lower Cost of Delay', to: 'Reduced Costs', value: Math.min((PRBase + Math.min(CXBase / 3, 1000)), 1000) },

        { from: 'Higher Customer Engagement', to: 'Lower Cost of Quality', value: Math.min(CXBase / 3, 1000) },
        { from: 'Lower Cost of Quality', to: 'Reduced Costs', value: Math.min(CXBase / 3, 1000) },

        { from: 'Increased Productivity', to: 'Higher Delivery Performance', value: PRBase },
        { from: 'Higher Delivery Performance', to: 'Improved Customer Retention', value: Math.min(PRBase / 3, 1000) },

        { from: 'Higher Delivery Performance', to: 'Increased Profitability', value: Math.min(PRBase / 3 , 2000) },
        { from: 'Increased Profitability', to: 'Increased Revenue', value: Math.min(PRBase / 3 , 2000) },


        { from: 'Higher Delivery Performance', to: 'On Time And Budget Product Delivery', value: Math.min(PRBase, 2000) / 3 },
        { from: 'On Time And Budget Product Delivery', to: 'Avoiding Costs', value: Math.min(Math.min(PRBase, 2000) / 3, 4000) },

        { from: 'Increased Productivity', to: 'Faster Adoption To Market Change', value: PRBase },
        { from: 'Faster Adoption To Market Change', to: 'Higher Competitive Advantage', value: Math.min(PRBase, 3000) },
        { from: 'Higher Competitive Advantage', to: 'Protecting Revenue', value: Math.min(Math.min(PRBase, 3000) / 2, 2000) },
        { from: 'Higher Competitive Advantage', to: 'Increased Revenue', value: Math.min(Math.min(PRBase, 3000) / 2, 1000) },

        { from: 'Increased Productivity', to: 'Improved Product Quality', value: PRBase },
        { from: 'Improved Product Quality', to: 'Increased Sales', value: Math.min(PRBase, 2000) },

        { from: 'Increased Productivity', to: 'Option To Cutting Costs', value: PRBase },
        { from: 'Option To Cutting Costs', to: 'Reduced Costs', value: Math.min(PRBase, 500) },

        { from: 'Increased Productivity', to: 'Lower Cost of Delay', value: PRBase },

        { from: 'Increased Productivity', to: 'Higher Employee Engagement', value: PRBase },
        { from: 'Higher Employee Engagement', to: 'Lower Cost of Hiring', value: Math.min(PRBase / 2, 1000) },
        { from: 'Lower Cost of Hiring', to: 'Reduced Costs', value: Math.min(Math.min(PRBase / 2, 1000) + Math.min(BOBase, 3000), 1000) },

        { from: 'Higher Employee Engagement', to: 'Increased Employee Retention', value: Math.min(PRBase / 2, 2000) },
        { from: 'Increased Employee Retention', to: 'Avoiding Costs', value: Math.min(Math.min(PRBase, 2000) / 2, 2000) },

        { from: 'Better Utilization', to: 'Increased Operational Efficiency', value: UTBase },
        { from: 'Increased Operational Efficiency', to: 'Reduced Costs', value: Math.min(UTBase, 2000) },

        { from: 'Better Utilization', to: 'Reuse of Existing Assets', value: UTBase },
        { from: 'Reuse of Existing Assets', to: 'Avoiding Costs', value: Math.min(UTBase, 2000) },

        { from: 'Lower Cost of Services', to: 'Reduced Costs', value: COBase },

        { from: 'Enabling Business Opportunities', to: 'Improving Product/Market Fit', value: BOBase },
        { from: 'Improving Product/Market Fit', to: 'Increased Sales', value: Math.min(BOBase, 2000) },

        { from: 'Enabling Business Opportunities', to: 'Creating New Products', value: BOBase },
        { from: 'Creating New Products', to: 'Increased Revenue', value: Math.min(BOBase, 4000) },

        { from: 'Enabling Business Opportunities', to: 'Accessing New Markets', value: BOBase },
        { from: 'Accessing New Markets', to: 'Increased Revenue', value: Math.min(BOBase, 2000) },

        { from: 'Enabling Business Opportunities', to: 'Improved Employer Branding', value: BOBase },
        { from: 'Improved Employer Branding', to: 'Lower Cost of Hiring', value: Math.min(BOBase, 3000) },
      ]
      
      chart.dataFields.fromName = "from";
      chart.dataFields.toName = "to";
      chart.dataFields.value = "value";

      chart.nodes.template.nameLabel.label.width = 200;
      chart.nodes.template.nameLabel.label.truncate = false;
      chart.nodes.template.nameLabel.label.wrap = true;
      chart.nodes.template.nameLabel.label.fontSize = 12;

      chart.links.template.colorMode = "gradient"
      const hoverState = chart.links.template.states.create("hover");
      hoverState.properties.fillOpacity = 1;

      chart.titles.template.fontSize = 18;
      chart.titles.template.paddingBottom = 10;
      chart.titles.create().text = "Remix: Business Impact Analysis";

      chart.nodes.template.cursorOverStyle = am4core.MouseCursorStyle.pointer;
      chart.nodes.template.readerTitle = "Click to show/hide or drag to rearrange";
      chart.nodes.template.showSystemTooltip = true;

      chart.padding(0, 120, 0, 50)

      return () => chart.dispose()
    }
  }, [])

  return (<Flex  bg='#242424' w='100%' h='760px' mb={biMb} zIndex='1' borderRadius='md' overflowY={chartOverflowY} pos='relative'>
    <Flex pos='absolute' bg='#242424' left='-45%' minW='1350px' h='100%' p='20px' borderRadius='md' id='impact-diagram' boxShadow={chartShadow} sx={chartSX}/>
  </Flex>)
}

const stageNameMap = {
  BO: 'BUSINESS OPPORTUNITY',
  CX: 'CUSTOMER EXPERIENCE',
  CO: 'COSTS',
  PR: 'PRODUCTIVITY',
  UT: 'UTILIZATION',
}

export const stage1score = {
  stage: 1,
  results: [
    {
      type: 'BO',
      scores: [
        {
          value: 1000,
          own: true,
          desc: 'Supporting any kind of web project'
        },
        {
          value: 500,
          own: true,
          desc: 'Optimal for working with highly dynamic or frequently updated content'
        },
        {
          value: -500,
          own: true,
          desc: 'Not ideal for static sites or infrequently updated content'
        },
        {
          value: 100,
          own: true,
          desc: 'Good match for behind-authentication apps'
        },
        {
          value: 100,
          own: true,
          desc: 'Specific match for privacy focused sites'
        },
      ],
      total: 1200
    }
  ]
}

export const stage2score = {
  stage: 2,
  results: [
    {
      type: 'BO',
      scores: [
        {
          value: 500,
          own: true,
          desc: 'Optimal for global or large-scale operations'
        },
        {
          value: -500,
          own: true,
          desc: "Can't shine on internal tools and local / small nation projects"
        },
        {
          value: 100,
          own: true,
          desc: 'Optimal for loading speed sensitive products'
        },
        {
          value: 100,
          own: true,
          desc: 'Optimal in low connection quality areas'
        },
      ],
      total: 200
    },
    {
      type: 'CX',
      scores: [
        {
          value: 200,
          own: true,
          desc: 'Big plus for Usability on bad network connections'
        },
        {
          value: 1000,
          own: true,
          desc: 'Improved Usability thanks to fast loading and update speeds'
        },
      ],
      total: 1200
    },
    {
      type: 'CO',
      scores: [
        {
          value: -200,
          own: true,
          desc: 'Early adoption is risky for projects looking for long-term cost reductions'
        },
      ],
      total: -200
    }
  ]
}

export const stage3score = {
  stage: 3,
  results: [
    {
      type: 'PR',
      scores: [
        {
          value: 500,
          own: true,
          desc: 'The variety of deployment targets offers an option for most projects that can fit into their processes'
        },
        {
          value: 50,
          own: true,
          desc: 'A fresh start levels the playing field and opens up opportunities to keep more employees happy'
        },
        {
          value: -100,
          own: true,
          desc: "If you struggle with process quality, don't adopt a tool that has no battle tested best practices"
        },
        {
          value: 500,
          own: true,
          desc: "A match made in heaven for efficient fullstack development => improved developer productivity"
        },
      ],
      total: 950
    },
    {
      type: 'UT',
      scores: [
        {
          value: 1500,
          own: true,
          desc: 'A match made in heaven for efficient fullstack development => high utilization of developers'
        },
      ],
      total: 1500
    },
  ]
}

export const stage4score = {
  stage: 4,
  results: [
    {
      type: 'PR',
      scores: [
        {
          value: 300,
          own: true,
          desc: 'Offers efficient tools and convention to work with primarily backend/DB data'
        },
        {
          value: -200,
          own: true,
          desc: 'Troublesome to integrate with complex, client-side only data processing'
        },
      ],
      total: 100
    }
  ]
}

export const stage5score = {
  stage: 5,
  results: [
    {
      type: 'PR',
      scores: [
        {
          value: 800,
          desc: 'pre-made UI resources are available for most common project needs'
        },
        {
          value: 200,
          desc: 'Integration options with the dominant design tools'
        },
        {
          value: 200,
          desc: 'Dedicated tooling for fast UI design & development'
        },
        {
          value: 50,
          own: true,
          desc: 'Remix 💗 Tailwind'
        },
      ],
      total: 1250
    },
    {
      type: 'UT',
      scores: [
        {
          value: 500,
          desc: 'With the right skills and processes, some tools can enable your designers to contribute to development'
        },
      ],
      total: 500
    },
    {
      type: 'CO',
      scores: [
        {
          value: 500,
          desc: 'pre-made UI resources are very competitive in pricing (many completely free)'
        },
      ],
      total: 500
    }
  ]
}

export const stage6score = {
  stage: 6,
  results: [
    {
      type: 'PR',
      scores: [
        {
          value: 500,
          desc: 'Remix can utilize the maturity of React + Serverless to follow scalable and maintainable architectural practices'
        },
        {
          value: 100,
          own: true,
          desc: 'The Remix abstractions simplify designing API endpoints and HTTP communication for common use cases'
        },
        {
          value: 500,
          desc: 'Gradual migration to the framework is possible to do through the standard methods'
        },
        {
          value: -100,
          desc: 'But each migration method has its drawbacks'
        },
        {
          value: -50,
          own: true,
          desc: 'Developers need to get used to handle API calls as form submissions with custom form field to encode data'
        },
        {
          value: -50,
          own: true,
          desc: "It's not yet clear how will the Remix route/loader convention scale up with UI complexity and traffic"
        },
      ],
      total: 900
    },
    {
      type: 'CO',
      scores: [
        {
          value: -50,
          own: true,
          desc: 'Interaction heavy apps should think carefully about route/loader composiion to keep operational costs down'
        },
      ],
      total: -50
    },
  ]
}

export const stage7score = {
  stage: 7,
  results: [
    {
      type: 'PR',
      fullW: true,
      scores: [
        {
          value: 300,
          own: true,
          desc: "The used architecture and conventions greatly reduce the required development effort to deliver performant web applications on typical enterprise projects"
        },
        {
          value: 200,
          own: true,
          desc: 'High-quality official docs to learn from'
        },
        {
          value: -50,
          own: true,
          desc: "Missing coverage of some usual but less-central topics"
        },
        {
          value: 200,
          own: true,
          desc: 'Developing community around the project to get help and guidance from'
        },
        {
          value: 50,
          own: true,
          desc: "Easy exception handling with the provided error boundary functionality"
        },
        {
          value: -50,
          own: true,
          desc: "The best official way of handling CSS can result in lots of boilerplate code"
        },
        {
          value: 100,
          own: true,
          desc: "Local development has a quick feedback loop in most cases out of the box"
        },
        {
          value: -50,
          own: true,
          desc: "Some tooling requires manual setup: TypeScript, CSS pre/post compilers even server hot-reload in a few cases"
        },
        {
          value: 10,
          own: true,
          desc: "Easier to navigate your codebase thanks to colocation across the client/server boundary"
        },
        {
          value: 1000,
          desc: "Using the right deployment targets can remove a lot of the otherwise necessary development work"
        },
        {
          value: 1000,
          desc: "Can utilize the full ecosystem of React development and testing tools"
        },
      ],
      total: 2710
    },
    {
      type: 'CX',
      scores: [
        {
          value: 200,
          own: true,
          desc: 'The built-in implementation of common web-app functionalities help new projects to lower time-to-market'
        },
        {
          value: 200,
          own: true,
          desc: "Similarly the efficient API creation and built-in data handling solution speeds up delivery"
        },
        {
          value: 50,
          own: true,
          desc: "Easy to implement optimistic UI updates improve UX directly and also through better DX"
        },
        {
          value: 50,
          own: true,
          desc: "Gracefully handling errors on the UI leads to a better user experience"
        },
      ],
      total: 500
    },
    {
      type: 'UT',
      scores: [
        {
          value: 100,
          own: true,
          desc: 'Experienced React developers will spend more time developing and less time learning as Remix is easy to pick up for them'
        },
        {
          value: 50,
          own: true,
          desc: "The focus on web standards makes it an easier switch target for non-js backend developers than most SPA metaframeworks"
        },
      ],
      total: 150
    },
  ]
}

export const stage8score = {
  stage: 8,
  results: [
    {
      type: 'PR',
      scores: [
        {
          value: 500,
          own: true,
          desc: 'Existing projects or developers heavily invested in certain cloud providers can most likely integrate Remix into their platform of choice without problems'
        },
        {
          value: 500,
          own: true,
          desc: 'New projects can choose from nearly the full range of modern deployment infrastructure to create their most effective setup'
        },
      ],
      total: 1000
    },
    {
      type: 'CO',
      scores: [
        {
          value: 100,
          own: true,
          desc: 'Building and deploying a site or app is usually not free. With Remix, you have many options to find a setup that works for you financially'
        },
        {
          value: 100,
          own: true,
          desc: "You don't have to worry about vendor lock-in and excessivly high costs resulting from it - unless you adopt too many host specific features"
        },
      ],
      total: 200
    },
  ]
}

export const stage9score = {
  stage: 9,
  results: [
    {
      type: 'PR',
      scores: [
        {
          value: 2000,
          desc: 'You can choose basically any setup or provider to operate and monitor your Remix project. Some can offer tremendous savings on the required dev/ops effort'
        },
        {
          value: 500,
          desc: 'Integration of the industry leading customer support services is possible through the standard web tools'
        },
      ],
      total: 2500
    },
    {
      type: 'UT',
      scores: [
        {
          value: 100,
          desc: 'If you have hardware and infrastructure to use, you can choose a setup that utilizes it'
        },
      ],
      total: 100
    },
    {
      type: 'CO',
      scores: [
        {
          value: 500,
          desc: 'The wide range of supported ops, maintenance and customer support tools and providers enable you to handpick a setup that fits your budget'
        },
      ],
      total: 500
    },
  ]
}

export const stage10score = {
  stage: 10,
  results: [
    {
      type: 'BO',
      scores: [
        {
          value: 1000,
          desc: 'The web platform offers amazing tools for gaining insights into application usage and user needs, that in turn enables a lot of product improvements and new business opportunities.'
        }
      ],
      total: 1000
    },
    {
      type: 'CX',
      scores: [
        {
          value: 100,
          desc: "When your users *want* to give feedback, you can adopt the necessary tools to let them do it delightfully"
        },
      ],
      total: 100
    },
    {
      type: 'PR',
      scores: [
        {
          value: 1000,
          desc: 'Ready-made, high-quality solutions for feedback and insight collection takes a lot of effort off the development teams'
        },
      ],
      total: 1000
    },
    {
      type: 'CO',
      scores: [
        {
          value: 500,
          desc: 'The wide range of available solutions (and the possibility to build your own) ensures you can find the tools that fit your budget'
        },
      ],
      total: 500
    },
  ]
}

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

  const tocTarget = useMemo(() => {
    return isMobile ? mobileToc.current : desktopToc.current
  }, [isMobile, mobileToc.current, desktopToc.current])

  useEffect(() => { // on back-navigation the ToC doesn't render because reasons, we need to force a rerender to make it appear.
    const desktopToC = desktopToc.current
    const mobileToC = mobileToc.current
    if (desktopToC || mobileToC) {
      forceRerender(true)
    }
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
        <Link href="https://imgflip.com/i/64gzcy" m={memeM} textAlign='center' w={memeW} display='flex' justifyContent='center'>
          <figure>
            <img src="https://i.imgflip.com/64gzcy.jpg" title="Brain before sleep meme adopted to Remix"
              alt="My brain: Was it fun to rewrite the app in Next.js? Me trying to rest in a bed: Yes, but now I have JS fatigue so shut up! My Brain: I saw an article about this new framework called Remix. Me: Eyes go suddenly wide open, I have to check it out RIGHT NOW!"
            />
            <figcaption><Text fontSize='0.8rem' mt='3px'>The JS/Frontend community in 2021 Q4</Text></figcaption>  
          </figure>
        </Link>
        <PostHeading id='remix'>
          What is Remix Run?
        </PostHeading>
        <Paragraph>
          For those who need some background here, <ExternalLink href='https://remix.run'>Remix</ExternalLink> is the hot, new React.js based metaframework. If you are unfamiliar with metaframeworks in the frontend world, simply put they are
          technologies built on top of existing frameworks like React or Svelte, extending them with additional functionality to improve developer productivity.
          Common examples are streamlined- routing, data handling and deployment.
          In our case Remix joined the group of metaframeworks that expand the scope of React into the server side, the family of Next.js, Gatsby, Redwood, Blitz.js among others.
          It's initially developed by two reputable programmers in the React space: <ExternalLink href='https://twitter.com/ryanflorence'>Ryan Florence</ExternalLink> and <ExternalLink href='https://twitter.com/mjackson'>Michael Jackson</ExternalLink>, but
          the team since expanded with other huge names such as <ExternalLink href='https://twitter.com/kentcdodds'>Kent C. Dodds</ExternalLink>.
          How is Remix different from the existing solutions? Why is it interesting to developers?
          Which of its unique design decisions have the greatest financial influence?
          Let's start digging!
          <Quote>The primary focus of this article will be discovering how the design choices of Remix can influence your project's financial performance.</Quote>
        </Paragraph>
        <PostHeading id='framework'>
          The core framework design
        </PostHeading>
        <Paragraph>
          We will look at the fine grained technical details first. What are the defining characteristics of Remix?
          It's important to know because those make the most significant business-impact-difference when compared
          to alternative solutions. Here's the list:
          <Flex justify='flex-start'>
            <UnorderedList pl='10px' ml='30px' mr={ulMr} my='15px' spacing={2} lineHeight={1.4}>
              <ListItem>
                <Text as='span' fontWeight='bold'>URL & layout based nested routing</Text> à la React Router v6. (supports both
                filesystem defined and custom routes)
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'>Built using- and to encourage the use of web standards</Text> in the client and on the server as well.
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'>Request handler backend architecture</Text> works as an HTTP
                request handler instead of a full web server
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'>Embracing the client/server model</Text> it renders on the server and hydrates in the browser,
                it's also capable of handling data writes/mutations with the native &lt;form /&gt; functionality of the browser and enhancing it
                with JS for optimistic UI updates.
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'>UI based code colocation</Text> you can implement the loading, transforming, updating and displaying
                of data in the same file. This seems to be a natural extension of the <ExternalLink href='https://adactio.com/journal/14103'>separation of concerns by functionality</ExternalLink> as we move into the full-stack world.
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'>Automatic route APIs</Text> the routes can automatically handle their data transport between client and
                server with no development effort. Remix handles special cases out of the box like race conditions, request cancellation, overfetching
                and errors.
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'>Built in client side state management</Text> with the <Code>useLoaderData</Code>, <Code>useActionData</Code> and <Code>
                  useFetcher
                </Code> hooks. In this area, Remix goes farther than any similar framework and handles the data model of your UI in the browser
                to keep it in sync with the server state.
              </ListItem>
            </UnorderedList>
          </Flex>
          Here are the most significant benefits of these choices for the users and the developers:
          <Flex justify='flex-start'>
            <UnorderedList pl='10px' ml='30px' mr={ulMr} my='15px' spacing={2} lineHeight={1.4}>
              <ListItem>
                The server knows the full UI composition of a page before rendering. Based on that info, it can load all the data of every nested
                route in parallel. (Fetch, Then Render strategy) It can automatically prefetch resources and pages before user interaction,
                and can selectively handle only the components that will differ after navigation. All this leads to drastically reduced network payload.
              </ListItem>
              <ListItem>
                Remix can automatically keep all the nested routes' data in sync after mutations by knowing about their dependencies and when to revalidate
                them.
              </ListItem>
              <ListItem>
                Remix apps can offer meaningful but somewhat basic functionality without using any client side JavaScript. Users with JS
                disabled can still interact with the site.
              </ListItem>
              <ListItem>
                Remix can run at the Edge (no, not the U2 guy) in V8 and Node.js environments and there are plans to support even more.
                This way it's distributed globally, close to the users and can utilize the modern web infrastructure to its fullest.
                Also, vendor lock-in is less of an issue unless you integrate platform specific features.
              </ListItem>
              <ListItem>
                Developers don't need to learn new ways for doing standard tasks. Form handling, accessibility, HTTP requests and responses
                all work as covered at <ExternalLink href='https://developer.mozilla.org/en-US/'>MDN</ExternalLink>.
              </ListItem>
            </UnorderedList>
          </Flex>
        </Paragraph>
        <PostHeading id='review'>
          The review method
        </PostHeading>
        <Paragraph minorNext>
          We are going to give a score to Remix. What would be the point of using an analysis framework if it couldn't measure and quantify the "goodness" of something?
          It won't be some willy-nilly X/100 rating. <b>Objective</b> is the keyword around here. Following the Full Context method, we will evaluate the
          effects of Remix over the "Financial API" or the "5 currencies" using a metric called "Impact Points". Let me briefly explain what are these weird things if you are not familiar with the system.
          Hang in there! Soon it will be all about Remix, I promise.
        </Paragraph>
        <Paragraph update={updates[1]}>
          <b>Financial API</b>: The developers' gateway to influencing the financial results of a project.
          It consists of 5 elements that define how well a product will do in terms of
          profit and can be influenced by the tools we use. On the roadmap, I call them "currencies" as we can "exchange" these for
          improved financial gains. One of the main goals of this review is to find out exactly how well can Remix deliver them.
          <Quote>One of the main goals of this review is to identify the influence of Remix on the Financial API</Quote>
          <Flex justify='flex-start'>
            <UnorderedList pl='0px' ml='30px' mr={ulMr}  spacing={2} lineHeight={1.3} >
              <ListItem>
                <Text as='span' fontWeight='bold'>Business Opportunity</Text>: The ability to realize the envisioned
                product/feature and getting it in front of the users.
                {/* In other words, how well the technology supports your use-case. */}
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'>Customer Experience</Text>: How much your (even just potential)
                customers like the product and your company/brand.
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'>Productivity</Text>: How efficiently can the developers work on your project.
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'>Utilization</Text>: What portion of the available resources (developer capacity, hardware, software, budget, etc...)
                is used.
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'>Costs</Text>: Costs directly related to technologies/tools like any kind of service or licence fees.
                There are cost factors in the other elements too, but those are handled separately.
              </ListItem>
            </UnorderedList>
          </Flex>
        </Paragraph>
        <Paragraph minorNext>
          It might not be obvious from this very basic explanation, but the nice thing about the Financial API is that it's all-encompassing.
          It covers every possible way how the technical aspects of software development can influence business results. At the end of the
          review, I will summarize all the related metrics and factors that Remix can affect.
          <Quote noMb>At the end of the review, I will summarize every business metric and factor that Remix can influence.</Quote>
        </Paragraph>
        <Paragraph minorNext>
          <b>Impact points</b>: An exponential scale of 1, 10, 100, 1000 that signifies the relative impact of some technical property over
          the elements of the Financial API. Here is the baseline for each value:
          <Flex justify='flex-start' mt='10px' mb='20px'>
            <UnorderedList pl='0px' ml='30px' mr={ulMr}  spacing={2} lineHeight={1.3} >
              <ListItem>
                <b>1</b>: The most minuscule effect possible, localized to an atomic unit of the domain like a single UI element,
                a one off anonymous function or a single tasks of a single person.
                Examples: Changing the color of a button, a minor change in the runtime of a step in an automated process.
              </ListItem>
              <ListItem>
                <b>10</b>: This is the kind of impact we start to notice in real life.
                It affects multiple occurrences of an atomic unit, like a reusable UI component, a single class in an OOP codebase
                or the regular work of an individual.
                Examples: An improvement to the UX of every Sign Up button in an application, refactoring a method in a frequently used
                class for better maintainability and understandability, or improving the happiness and motivation of a team member.
              </ListItem>
              <ListItem>
                <b>100</b>: An impact of this size is something multiple people will recognize and appreciate. We usually strive to create this
                kind of improvements in our work. It might mean improvements in application wide concerns (speed, security) in one
                or a few parts of a larger system. In different domains it can affect a substantial group of the complete user base
                or the performance of a single or a few teams in a large organization.
                Examples: Subsystem scale refactoring, team level adoption of new technologies or best practices, improving accessibility or offering the service
                in a new country.
              </ListItem>
              <ListItem>
                <b>1000</b>: This type of impact operates on the highest level of the domain. The whole codebase, the whole user base or the entire organization.
                Creating this kind of change is a major undertaking and can deliver business results completely changing the course of a company (or a quarterly result).
                Examples: A complete UI overhaul or other UX improvement affecting every customer.
                A major restructuring of an organizational level process for improved efficiency.
                Moving a whole system from a legacy platform to the cloud.
              </ListItem>
            </UnorderedList>
          </Flex>
          Even though the impact analysis of Remix will help you
          understand the strengths and weaknesses of the framework in a general, the significance of the rated factors changes on a per project basis
          so their score should be adjusted to your specific context if you are using this review to support adoption decisions.
        </Paragraph>
        <Paragraph>
          <b>Code to Money Roadmap</b>: It's simply a tour around the software development lifecycle that
          highlights the connections between each stage and the elements of the Financial API. It also gives you
          a practical checklist for every step about the related software engineering concerns. That's why
          we can follow it to evaluate the impact of Remix over every aspect of software development and
          give it an as close-to-objective as possible final score.
          Thanks for sticking with me during all the introduction, now let's get started for real!
        </Paragraph>
        <PostHeading id='idea' mt='15px'>
          Stage 1: Business Idea
        </PostHeading>
        <ImageWrapper>
          <Image priority layout='fill' src='/img/blog/remix/idea2.jpg' objectFit='cover' objectPosition='0 57%'/>
          <Flex pos='relative' zIndex='2' margin='0 auto' align='center'>
            <ChakraImage className='svg' width='90px' height='90px' src='/img/blog/remix/idea.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution>Photo by <a href="https://unsplash.com/@flo_?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Floriane Vita</a> on <a href="https://unsplash.com/?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Unsplash</a></ImageContribution>
        <Paragraph minorNext>
          <b>Short description</b>: The main delivery goal of the project. On the most fundamental level, it's a product idea,
          a solution to a real-world problem. In an established project, it means new features and improvements.
          The most relevant technical question is: What are the software qualities our product should have to create
          the best solution out there? (Problem focus) And how well can the tech we use deliver them?
        </Paragraph>
        <Paragraph minorNext>
          <b>Remix</b>: By now, you all know that Remix is a tool to deliver
          full-stack web-based software (apps or sites). You could definitely use it as "only" a server
          and there are some <ExternalLink href='https://remix.run/docs/en/v1/guides/resource-routes'>documented uses</ExternalLink> for
          that, but it's not the point of the framework. So stating the obvious, it's made to create online products.
          The interesting part is to find out which are the business cases Remix is most suited for. We will identify them
          as we walk down the road.
        </Paragraph>
        <Paragraph minorNext>
          From the point of view of this stage, Remix is capable of providing the basic business opportunity for any web-based project.
          On a side-note, this means it will be used for any kind of web-based project, even those it's not the best match for.
          This is not necessarily a bad thing, <i>(for the community)</i> often this leads to innovation within an ecosystem.
        </Paragraph>
        <Paragraph minorNext>
          Where Remix doesn't give you any specialized help are projects that focus on more than HTML content.
          Think in-browser games, data visualization or applications with lots of client-side logic like spreadsheet or rich text editors.
          Another out-of-focus area is purely backend products. Good examples are API-as-a-service businesses like Stripe, Cloudinary, etc... 
          This is not a criticism of the framework, it's just defining its scope. Plus, this is in line with the standard
          feature set of the frameworks in its category.
        </Paragraph>
        <Paragraph minorNext>
          Thanks to fully supporting edge infrastructure and operating as a server, it's a powerful tool to serve
          highly dynamic content to the users. This strength comes in handy for projects that do a lot of
          location-based customization like A/B testing, serving personalized ads or simply internationalization,
          even if otherwise all the site is a landing page. It's architecture is also a good fit for apps mostly
          behind authentication where you have to ensure each page view is done by a logged in user.
        </Paragraph>
        <Paragraph minorNext>
          But this approach makes Remix a not particularly good fit for public, mostly static and rarely updated content. <i>
            (Rare means, the frequency of deployments doesn't lead to costs comparable to operating a Remix based project.)
          </i> It can serve these as well with no problem, and because Remix is marketed for developers it will surely be used for these
          kinds of projects, but its strengths can't really shine there. <i>
            (More on that later.)
          </i> I will suggest some alternative solutions that can offset the
          downsides of Remix at the end.
        </Paragraph>
        <Paragraph>
          As a minor plus for business opportunities, its capability to work without JS can make it desirable in
          the narrow domain of online privacy centric products where your users are more likely to visit you with JS disabled.
        </Paragraph>
        <SubScore data={stage1score}/>
        <PostHeading id='strategy' mt='15px'>
          Stage 2: Business Vision & Mission & Strategy
        </PostHeading>
        <ImageWrapper>
          <Image priority layout='fill' src='/img/blog/remix/strategy1.jpg' objectFit='cover' objectPosition='0 91%'/>
          <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px' align='center'>
            <ChakraImage className='svg' width='90px' height='90px' src='/img/blog/remix/strategy.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution><a href='https://www.freepik.com/photos/people' target='_blank'>People photo created by tirachardz - www.freepik.com</a></ImageContribution>
        <Paragraph minorNext>
          <b>Short description</b>: The long and middle-term goals of the company. Our interest is at the strategy level. The most important
          factors we should gather here are: The specific user types/groups we are targeting right now and what makes each of them happy?
          We should then further infer the necessary technical properties to reach and satisfy them. (Customer satisfaction focus)
          The other, usual components of IT strategy are the specific goals to increase revenue or decrease costs.
          We should understand the high-level technical factors that play into each.
        </Paragraph>
        <Paragraph minorNext>
          <b>Remix</b>: The relevant characteristics of Remix in this regard are that it's built to leverage edge technology,
          and its focus on providing as-fast-as-possible loading speeds. Why?
          Because your strategic goals should be able to benefit from these to realize the most significant benefits of using Remix. 
        </Paragraph>
        <Paragraph minorNext>
          If your customer base is strictly located in a geographical region that one or two data centers can typically cover,
          it doesn't make any sense to deploy your site around the world. This includes projects for any kind of local businesses and
          organizations, or even national corporations and governments in smaller countries, but also company internal tools.
        </Paragraph>
        <Paragraph minorNext>
          So Remix really shines on projects that serve a geographically large area, the best if it's a global product.
          Ideally, your business should be able to benefit financially from the fast loading speed of your site.
          While it's generally a good thing for any web product, there are businesses especially sensitive in this regard.
          Good examples are global e-commerce sites, primarily engagement based products (offering valuable information to
          the visitors while operating from ad-based revenue: news, social-media, blogs, reviews, etc...)
          or really any world-class brand that can't afford to lose face with a poor user experience.
        </Paragraph>
        <Paragraph minorNext>
          If some of your user base will be located in 3rd world countries or in general somewhere with low-quality internet access,
          the reduced network payload and reduced latency provided by Remix at the edge will support your customers very well.
        </Paragraph>
        <Paragraph minorNext>
          When the stategy involves improving revenue through customer experience, user engagement, or similar fine-grained metrics like
          conversion-rate, products can usually benefit from the snappy loading or optimistic UI updates Remix can help you deliver. 
        </Paragraph>
        <Paragraph minorNext>
          On the other hand, when the strategic goals include optimizing production costs, Remix, simply because it's relatively
          new, is a risky choice. We have no examples of how it works out at scale in large organizations. However, by the end of the review,
          you will have a general sense about the likely outcomes.
        </Paragraph>
        <SubScore data={stage2score}/>
        <PostHeading id='orgproc'>
          Stage 3: Organization & Processes
        </PostHeading>
        <ImageWrapper>
          <Image priority layout='fill' src='/img/blog/remix/org1.jpg' objectFit='cover' objectPosition='0 57%'/>   
          <Flex pos='relative' zIndex='2' margin='0 auto' align='center'>
            <ChakraImage className='svg' width='90px' height='90px' src='/img/blog/remix/org.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution>Photo by <a href="https://unsplash.com/@hugorrocha?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Hugo Rocha</a> on <a href="https://unsplash.com/s/photos/sticky?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Unsplash</a></ImageContribution>
        <Paragraph minorNext>
          <b>Short description</b>: This stage is concerned with the setup of roles and responsibilities inside the
          company/department/project and the breakdown and scheduling of tasks.
          It's also about the effectiveness and efficiency of the work processes.
          Our technical interest is to find the properties of the tools that influence these functions. (Process focus)
          There are 2 main components of process performance, the achievable level of control and the amount of generated wastes.
          All of this will turn into improved productivity and utilization and increased profits and reduced costs in the end.
        </Paragraph>
        <Paragraph minorNext>
          <b>Remix</b>: Many process related aspects of Remix are dependent on the deployment target, specifically the
          integrations it provides. The real goal here is to choose the infrastructure and workflow that minimizes process
          wastes like overdelivering, waiting or inventory. Without going into the details here, in practice, these mean you should
          not set up a complex system if the project needs don't justify it.
        </Paragraph>
        <Paragraph minorNext>
          Remix with its data handling capabilities, <ExternalLink href='https://kentcdodds.com/blog/how-i-built-a-modern-website-in-2021#database-interaction-with-prisma'>paired</ExternalLink> with modern tools like <ExternalLink href='https://www.prisma.io/'>Prisma</ExternalLink>,
          and utilizing a serverless deployment target is uniquely
          positioned to support full stack development. That helps in eliminating process wastes like
          underutilization, defects, motion and waiting. That means if your developers have the right skill set, you can
          work more efficiently by removing the overhead generated by a split BE/FE setup. 
        </Paragraph>
        <Paragraph minorNext>
          On the other hand, if you struggle to establish standards and conventions on a project it's not a wise choice
          to adopt a tool where the best practices haven't surfaced yet. It's not a Remix specific concern, it's the same with
          just about any new technology.
        </Paragraph>
        <Paragraph minorNext>
          Adopting a new technology, however, offers the opportunity to step up any competent programmer into a lead
          position without upsetting colleagues with many years of experience with another alternative solution.
          It might be just the right step from an organizational perspective to keep employees engaged and loyal
          or to balance some power struggles.
        </Paragraph>
        <SubScore data={stage3score}/>
        <PostHeading id='product'>
          Stage 4: Product Strategy & Roadmap
        </PostHeading>
        <ImageWrapper>
          <Image priority layout='fill' src='/img/blog/remix/product11.jpg' objectFit='cover' objectPosition='0 49%'/>
          <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px' align='center'>
            <ChakraImage className='svg' width='90px' height='90px' src='/img/blog/remix/product.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution><a href='https://www.freepik.com/vectors/infographic' target='_blank'>Infographic vector created by freepik - www.freepik.com</a></ImageContribution>
        <Paragraph minorNext>
          <b>Short description</b>: Researching and defining the high-level goals of the product development and the strategic/feature roadmap.
          From the developer perspective, we are interested in finding the technology properties that might constraint what kind of features
          are efficient to implement. On a project, we also want to make sure the roadmap takes these into account.
        </Paragraph>
        <Paragraph minorNext>
          <b>Remix</b>: Here we will dive deeper into the only limitation of the Remix architecture that
          you should take into consideration when assessing the required development effort.
        </Paragraph>
        <Paragraph minorNext>
          There's only a <ExternalLink href='https://remix.run/docs/en/v1/guides/data-loading#data-libraries'>slight hint</ExternalLink> in the docs
          about this concern:
          <Quote>
            If you're using global state management libraries like redux, primarily for interacting with data on the server,
            it's also unlikely you'll need those.
          </Quote>
          This means that the Remix data conventions are best suited to handle data that lives on the server.
          Most typical enterprise applications fall into this category. However, when you need to manage complex, global data
          on the client side, you need to feed it "from Remix" and if you want to keep using the framework created route APIs, you
          have to manually hook up with them. This might become burdensome because Remix can't offer a lot of its built-in
          optimizations when some of your UI state/models are not managed by the framework.
          It can't do things like server side rendering or automatically ensuring that the UI is in sync with the data on the server,
          among <ExternalLink href='https://remix.run/docs/en/v1/guides/data-loading#data-libraries'>many others</ExternalLink>.
        </Paragraph>
        <Paragraph minorNext>
          <i>
            Explanation: any client side changes you make on a view/route of your app that is not "stored" in the Remix provided
            state management tools will be lost after a server render triggered by an action or URL change, as long as it lives in
            the same React component that gets updated. A typical example is any data you fetch on the client side from a 3rd party API.
            Putting these into, for example, a Redux store won't help as it doesn't automatically send its data to the server so there's no way
            Remix can correctly server rendered the app. Client side caching or storing stuff in the session might help you out
            for smaller things, but not on the scale required by complex applications.
          </i>
        </Paragraph>
        <Paragraph minorNext>
          I have not tried to handle this kind of situation in practice, but I think the most annoying part is that the only official way to
          interact with your route APIs without a <Code>form</Code> in Remix is the <Code>useFetcher</Code> hook. This is also the only way
          to get data from a loader without browser navigation. The real pain is that it's a hook. You can only use it inside React components
          which might make it really awkward or even impossible to use the framework provided loaders/actions from Redux action creators/middleware
          or anything that lives outside of the component world.
        </Paragraph>
        <SubScore data={stage4score}/>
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
        <Paragraph mb='0'>
          <b>Short description</b>: It's about well, ... designing the look & feel of the product from every relevant aspect.
          The output of this stage can include: UI / Visual design, Interaction design, Information architecture and more.
          There really are just 2 related technical concerns of software development. First is tech stack integration with the design tools.
          Second is options to buy vs. build.
        </Paragraph>
        <Quote>Honest Disclaimer: I have no affiliate relationship with- or any other financial benefit from the products I'm going to mention in the review.</Quote>
        <Paragraph minorNext>
          <b>Remix</b>: Remix is nothing special in this regard, however, it has the whole React ecosystem at its fingertip.
          That is an absolute beast from both the integrations and build vs buy options.
          To enable rapidly iterating with designs, there are <ExternalLink href='https://builderx.io/'>specialized</ExternalLink> <ExternalLink href='https://reactstudio.com/'>React</ExternalLink> <ExternalLink href='http://reactide.io/'>IDEs</ExternalLink> for
          integrating UI design and code development, tools to export <ExternalLink href='https://www.figma.com/community/plugin/959795830541939498/Figma-to-React-Component'>Figma</ExternalLink> <ExternalLink href='https://www.figmachine.com/'>designs</ExternalLink> as
          React components and <ExternalLink href='https://react-figma.dev/'>vice versa</ExternalLink>. Similar
          tools exist for <ExternalLink href='https://sketch2react.io/'>Sketch</ExternalLink> and <ExternalLink href='https://www.animaapp.com/features/code'>Adobe XD</ExternalLink>.
        </Paragraph>
        <Paragraph minorNext>
          You have support for <ExternalLink href='https://react-proto.github.io/react-proto/'>quick prototyping</ExternalLink> and there are also tools like <ExternalLink href='https://storybook.js.org/'>Storybook</ExternalLink> and <ExternalLink href='https://bit.dev/'>Bit</ExternalLink> that
          support component driven development and possibly setting up your own design system.
        </Paragraph>
        <Paragraph minorNext>
          The options to buy - or simply use - pre-made templates, themes and component frameworks are best in class too.
          There are tons of top-notch <ExternalLink href='https://github.com/brillout/awesome-react-components#ui-frameworks'>UI libraries</ExternalLink> and <ExternalLink href='https://themeforest.net/search/react?sort=sales'>Site templates</ExternalLink> available
          to choose from. <i>(And of course you can use <ExternalLink href='https://tailwindui.com/'>Tailwind</ExternalLink> too, which is the community favorite
          styling solution for Remix.)</i>
        </Paragraph>
        <Paragraph>
          So a Remix project can benefit from a vast ecosystem of tools to help you improve the efficiency of designing and delivering web sites and application.
          The only trouble you might face is with site templates that are set up to use other metaframeworks such as Next.js and Gatsby or simply CRA
          and tools that require <ExternalLink href='https://remix.run/docs/en/v1/guides/styling#css-ecosystem-and-performance'>bundler integration</ExternalLink>.
        </Paragraph>
        <Paragraph update={updates[1]} minorNext>
          I learned that Remix already has special support in <ExternalLink href='https://docs.plasmic.app/learn/remix-quickstart/'>Plasmic</ExternalLink>, a no-code,
          visual page builder.
        </Paragraph>
        <SubScore data={stage5score}/>
        <PostHeading id='software'>
          Stage 6: Sofware Design
        </PostHeading>
        <ImageWrapper overlay='#00000087'>
          <Image priority layout='fill' src='/img/blog/remix/software1.jpg' objectFit='cover' objectPosition='0 51%'/>
          <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px' align='center'>
            <ChakraImage className='svg' width='90px' height='90px' src='/img/blog/remix/software.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution><a href='https://www.freepik.com/photos/methodology' target='_blank'>Methodology photo created by rawpixel.com - www.freepik.com</a></ImageContribution>
        <Paragraph minorNext>
          <b>Short description</b>: This is where the software engineering concerns themselves are on the table. This stage is specifically about
          planning the system design, software architecture, project structure, often including the tools
          used for testing, CI/CD and observability. Our primary interest is to find how the different tools influence the efficiency of planning
          and working with the code base long-term.
        </Paragraph>
        <Paragraph minorNext>
          <b>Remix</b>: Remix has made some innovative architectural decisions we have already covered at the beginning.
          We also identified the types of projects that can and those that can't benefit from them. What we didn't cover yet is
          the long-term effects Remix might have on a project, from a technical perspective. How do you ensure
          project maintainability and scalability on the code base level? Where are the bottlenecks? Let's dive in.
        </Paragraph>
        <Paragraph minorNext>
          On the most fundamental level, a Remix project is simply React + serverless event handlers. Their maintainability and scalability
          is proven by world-class companies. There are established <ExternalLink href='https://www.simform.com/blog/react-architecture-best-practices'>practices</ExternalLink> for setting up large-scale projects with them.
          Remix itself shouldn't affect this too much. There are however, some open questions:
        </Paragraph>
        <Paragraph minorNext>
          <b>I.</b> How can the convention of route and URL based loader/action pattern scale for complex applications?
          <Flex justify='flex-start' mt='10px' mb='20px'>
            <UnorderedList pl='0px' ml='30px' mr={ulMr}  spacing={2} lineHeight={1.3} >
              <ListItem>
                What's the optimal number and complexity of loaders on a single page to keep the backend responsive
                and to keep data read costs low while serving heavy traffic?
              </ListItem>
              <ListItem>
                How easy is it to handle <ExternalLink href='https://remix.run/docs/en/v1/api/conventions#unstable_shouldreload'>loader optimization</ExternalLink> while
                keeping the server and client data in sync as an application grows in complexity?
              </ListItem>
            </UnorderedList>
          </Flex>
          <b>II.</b> What's the most fitting content caching strategy for a given usage/traffic pattern?
          <Flex justify='flex-start' my='10px'>
            <UnorderedList pl='0px' ml='30px' mr={ulMr}  spacing={2} lineHeight={1.3} >
              <ListItem>
                Should you put the application behind a traditional CDN or do caching programmatically at the Edge?
                This is covered by the Remix folks in detail on <ExternalLink href='https://www.youtube.com/watch?v=bfLFHp7Sbkg'>YouTube</ExternalLink> and <ExternalLink href='https://remix.run/blog/remix-vs-next#why-the-apps-are-fast'>their blog</ExternalLink>.
              </ListItem>
              <ListItem>
                What's the optimal expiration duration for your content, assets and even URL based queries?
              </ListItem>
            </UnorderedList>
          </Flex>
        </Paragraph>
        <Paragraph minorNext>
          Most of the Remix specific planning will revolve around how to break down your
          UI views into hierarchical (parent-child) components that can be matched up to URL segments so the framework can do its magic to
          optimize data handling as navigation. of course, your UI needs to have parts that change less frequently than others as you are
          using it to pull this off.
          The other even more important aspect is designing the number and "weight" of loaders (route APIs) present on a given view
          based on how many BE interactions will happen on that screen. (User activity that results in an API call)
          These matter as Remix, by default, executes all loaders on a page in 3 cases:
          <Flex justify='flex-start' my='10px'>
            <UnorderedList pl='0px' ml='30px' mr={ulMr}  spacing={2} lineHeight={1.3} >
              <ListItem>
                After an action (forms, <Code>useSubmit</Code>, <Code>fetcher.submit</Code>)
              </ListItem>
              <ListItem>
                When the URL search params change (as any loader could use them)
              </ListItem>
              <ListItem>
                The user clicks a link to the exact same URL they are already at
              </ListItem>
            </UnorderedList>
          </Flex>
          For example, if your UI permanently displays the logged in user and some additional information like their balance, unseen notifications, etc...
          you can put a heavy load on your backend to refetch them after some frequently executed action for each and every user.
          These can be mitigated using the mentioned loader optimization, but this is specifically why this aspect might require upfront planning. 
        </Paragraph>
        <Paragraph minorNext>
          On the code level, you have to decide how to structure your action handling. Each view will only ever invoke a <ExternalLink href='https://remix.run/docs/en/v1/api/conventions#action'>single</ExternalLink> action handler by default.
          That function should ideally delegate handling the different actions available on that route. Alternatively, you can set up different routes for different actions
          and post to them specifically. It's best to decide which type to use and when as a project standard.
        </Paragraph>
        <Paragraph minorNext>
          An unusual aspect of Remix that stems from its architectural decisions is that you have to model your actions (UI initiated API calls)
          as <ExternalLink href='https://remix.run/docs/en/v1/pages/faq#how-do-i-handle-multiple-forms-in-one-route'>HTML forms</ExternalLink>. You will use hidden input fields to send data to the route action handler.
          As you might expect it, the data will be sent in the formData format instead of JSON
          so sending structured data includes some weird <ExternalLink href='https://remix.run/docs/en/v1/pages/faq#how-can-i-have-structured-data-in-a-form'>conventions</ExternalLink>.
        </Paragraph>
        <Paragraph>
          Finally, you will need to carefully consider your traffic pattern and content update frequency to choose the best caching
          strategy either with a CDN or with edge side application code. The latter is a better choice for highly dynamic or irregularly updated content
          as done by the official <ExternalLink href='https://remix.run/docs/en/v1/guides/performance#this-website--flyio'>docs</ExternalLink> itself.
        </Paragraph>
        <Paragraph update={updates[1]} minorNext>
          <b>Migration</b>: An importan point brought up by the readers is how to do gradual migration to Remix. It's an important question to answer as a part of this
          stage. The quality of the process can have a major impact on developer productivity and the stability of an application, affecting the users too.
          I found 2 main approaches covered by the community:
          <Flex justify='flex-start' my='10px'>
            <UnorderedList pl='0px' ml='30px' mr={ulMr}  spacing={2} lineHeight={1.3} >
              <ListItem>
                Selectively route/proxy migrated URLS from a custom server
              </ListItem>
              <ListItem>
                Embedding iframed views into the client that loads from a new Remix backend
              </ListItem>
            </UnorderedList>
          </Flex>
          Here's a nice <ExternalLink href='https://github.com/edmundhung/remix-migration-strategies'>GitHub repo</ExternalLink> showcasing how to implement these patterns,
          as well as a <ExternalLink href='https://sergiodxa.com/articles/run-next-and-remix-on-the-same-server'>blog post</ExternalLink> specific to moving from Next.js to Remix.
          Its <ExternalLink href='https://sergiodxa.com/articles/share-session-and-cookies-between-next-and-remix'>follow-up</ExternalLink> about sharing sessions and cookies
          between the frameworks can also be very useful. In conclusion, the migration can happen on the same, generic way that you might use to switch between any
          other technologies. There are some drawbacks however, that you have to consider with each approach:
          <Flex justify='flex-start' my='10px'>
            <UnorderedList pl='0px' ml='30px' mr={ulMr}  spacing={2} lineHeight={1.3} >
              <ListItem>
                You have to deliver a complete view of the application in each step of the migration with the first approach.
                That means if you have global state in the UI displayed across different URLs, that must be shared across the framework boundaries somehow which
                requires careful planning especially if you have to keep them in sync. You might need
                to <ExternalLink href='https://github.com/remix-run/remix/tree/main/examples/client-only-components'>client-only render</ExternalLink> those components in the Remix version.
              </ListItem>
              <ListItem>
                Embedding content through iframes also makes it harder to share application state, possibly
                involving <ExternalLink href='https://stackoverflow.com/questions/9153445/how-to-communicate-between-iframe-and-the-parent-site'>cross-document messaging</ExternalLink>.
                It will further affect: SEO as crawlers do not consider iframe content belonging to the current site and maybe CSS transitions / theme switching.
              </ListItem>
            </UnorderedList>
          </Flex>
        </Paragraph>
        <SubScore data={stage6score}/>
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
        <Paragraph minorNext>
          <b>Short description</b>: This stage is about writing and testing our solution. We are interested in the efficiency of working with a given tool.
        </Paragraph>
        <Paragraph minorNext>
          <b>Remix</b>: There are still parts of the framework we didn't cover and I have to mention how it benefits from the React ecosystem at this step, too.
        </Paragraph>
        <Paragraph minorNext>
          <b>Documentation</b>: First things first, the <ExternalLink href='https://remix.run/docs/'>docs</ExternalLink> are nicely done. You get solid tutorials for starting out,
          the API part covers every building block of the framework and there are feature specific guides for the common responsibilities of a meta-framework.
          Everything is demonstrated with code examples. All in all, this is a nice foundation for working with Remix effectively.
          There's also a very handy folder showing how to handle common tooling setups and tasks in their <ExternalLink href='https://github.com/remix-run/remix/tree/main/examples'>GitHub Repo</ExternalLink>.
        </Paragraph>
        <Paragraph minorNext>
          Because the project is young, the docs are missing less central topics like testing, SEO, AMP support, migration guides, internationalization, etc...
          I'm sure these will be covered as the community develops best practices.
        </Paragraph>
        <Paragraph minorNext>
          <b>Community</b>: Speaking of the community, Remix started out well in this area too. Their <ExternalLink href='https://discord.com/invite/remix'>Discord</ExternalLink> is going strong,
          and there's already a unofficial <ExternalLink href='https://remix.guide/'>news aggregator</ExternalLink>, <ExternalLink href='https://readmoulton.com/'>newsletter</ExternalLink> and
          the mandatory <ExternalLink href='https://www.youtube.com/c/Remix-Run'>Ýoutube channel</ExternalLink>. On Stackoverflow the <ExternalLink href='https://stackoverflow.com/questions/tagged/remix.run'>[remix.run]</ExternalLink> tag
          seems to be the most relevant for the framework. <i>(Simple [remix] is already associated with an IDE for Ethereum contract development.)</i> These
          all can become valuable sources of help.
        </Paragraph>
        <Paragraph minorNext>
          Without picking on any given community project, if you search for '<code>remix starter kit</code>' or '<code>remix boilerplate</code>' you will find repos on GitHub
          but many have broken demo sites or they are very basic or using a very specific tech stack. I can't recommend any for general use, but they might be nonetheless useful
          examples of setting up some integrations. Maybe <ExternalLink href='https://github.com/one-aalam/remix-starter-kit'>this one</ExternalLink> is the most established.
        </Paragraph>
        <Paragraph minorNext>
          <b>Framework features</b>: On the framework side you get out-of-the-box support for <ExternalLink href='https://remix.run/docs/en/v1/api/remix#cookies'>cookie handling</ExternalLink>, <ExternalLink href='https://remix.run/docs/en/v1/api/remix#sessions'>session handling</ExternalLink>, <ExternalLink href='https://remix.run/docs/en/v1/api/remix#scrollrestoration'>scroll restoration</ExternalLink> and <ExternalLink href='https://remix.run/docs/en/v1/api/remix#link'>page preloading</ExternalLink> before
          navigation. These all are common features that most web apps can benefit from using. Having them pre-made will speed up development.
        </Paragraph>
        <Paragraph minorNext>
          Implementing a fast user experience by default is supported by <ExternalLink href='https://remix.run/blog/react-server-components#obsessed-with-ux'>eliminating</ExternalLink> the
          render-fetch waterfalls that permeates other strategies used in the React ecosystem for loading and rendering data.
        </Paragraph>
        <Paragraph minorNext>
          <b>Styling</b>: The recommended way of <ExternalLink href='https://remix.run/docs/en/v1/guides/styling#styling'>route based styling</ExternalLink> boils
          down to "managed" <Code>{'<link />'}</Code> tags generated by the route handler.
          This approach is a bit more tedious than the automatic CSS extractionand code-splitting some other frameworks provide
          but it still is a nice way to scope down your CSS to the minimum required for each view of your app. You also have greater control over the process.
          It's also in line with the web standards based design philosophy of Remix and has many technical benefits for site performance:
          <Flex justify='flex-start' my='10px'>
            <UnorderedList pl='0px' ml='30px' mr={ulMr}  spacing={2} lineHeight={1.3} >
              <ListItem>
                Stylesheets are cacheable in the browser and CDN and a style change doesn't break the cache of other resources nor the other way around.
              </ListItem>
              <ListItem>
                CSS can be downloaded in parallel with JS bundles and other assets.
              </ListItem>
              <ListItem>
                Styles can be selectively loaded/unloaded and prefetched based on the changing routes.
              </ListItem>
              <ListItem>
                You can use link media queries to deliver less CSS based on the client device type.
              </ListItem>
            </UnorderedList>
          </Flex>
          Support for CSS-in-JS tools is also there but in general they are less performant than the recommended way. <i>(Not because of Remix but their own nature.)</i> I
          would say this adds a minor overhead to the required implementation effort,
          especially if you go with one of the official convention
          of handling <ExternalLink href='https://remix.run/docs/en/v1/guides/styling#surfacing-styles'>shared styles</ExternalLink>, but has many benefits for the users.
          As Remix only supports native CSS in the framework, from a maintainability perspective, you are better off setting up a precompiler like Sass.
        </Paragraph>
        <Paragraph minorNext>
          <b>Error handling</b>: The built-in support for <ExternalLink href='https://remix.run/docs/en/v1/guides/errors'>error handling</ExternalLink> makes it
          super easy to deal with both uncaught exceptions and expected errors.
          Remix automatically catches runtime exceptions for you on the server and in the browser and propagates them to the
          closest <ExternalLink href='https://remix.run/docs/en/v1/api/conventions#errorboundary'>ErrorBoundary</ExternalLink>.
          Whenever you throw a response, the app will go down the expected error path using the
          nearest <ExternalLink href='https://remix.run/docs/en/v1/api/conventions#catchboundary'>CatchBoundary</ExternalLink>.
          Both work as standard React error boundaries and the nicest thing Remix does with this pattern is scoping down the broken UI
          to the closest component that exported a Boundary. This is a great implementation of graceful degradation and helps
          to offer a better user experience with low development effort.
        </Paragraph>
        <Paragraph minorNext>
          <b>Local development</b>: Remix itself provides an efficient feedback loop with live-reloading both the server and client bundles
          but it comes with a few <ExternalLink href='https://remix.run/docs/en/v1/other-api/serve'>inconveniences</ExternalLink>, specifically
          about module-side effects remaining in place on the server after file changes. You might have to roll your own dev setup to restart the whole server
          when you need such side effects to rerun on code updates. Also notice that live reload is not HMR/fast refresh, all your in-browser state is
          lost after each update.
          To have live-reload with Sass, Less or any CSS precompiler, you need to manually set up a change watcher and direct the output into the project.
          Debugging the server code had some <ExternalLink href='https://gist.github.com/kiliman/a9d7c874af03369a1d105a92560d89e9'>quirks</ExternalLink> but
          seems to be working fine with the standard Node.js tools now.
          Based on the deployment target, however, your development experience can change considerably as you will depend on
          the quality of the tools they provide.
        </Paragraph>
        <Paragraph minorNext>
          <b>Productivity</b>: The much loved productivity booster TypeScript is also supported, but you need to <ExternalLink href='https://remix.run/docs/en/v1/guides/typescript'>manually</ExternalLink> add
          and run a type check step in your build process.
        </Paragraph>
        <Paragraph minorNext>
          Developer productivity will be initially set back thanks to the inevitable learning curve of a new framework,
          but for experienced React developers it will be quite minimal. There's a unique appeal of Remix for the non-react or even to
          non-js software engineers as it's usage and support of web standards makes it a <i>(somewhat)</i> easier switch than other SPA metaframeworks.
        </Paragraph>
        <Paragraph minorNext>
          As a member of the React family, Remix gains a lot of productivity improvements for free.
          JSX, the nice declarative programming model for UI development, the out of the box performance of React.js and a rich ecosystem of complementary technologies
          such as the top-notch <ExternalLink href='https://github.com/facebook/react/tree/main/packages/react-devtools'>DevTools</ExternalLink>, excellent <ExternalLink href='https://reactjs.org/docs/test-utils.html'>unit testing</ExternalLink> support with Jest and React Testing Library (and more), <ExternalLink href='https://reactjs.org/docs/optimizing-performance.html#profiling-components-with-the-devtools-profiler'>performance profiler</ExternalLink> and <ExternalLink href='https://www.reactsight.com/'>UI composition visualization</ExternalLink>.
          The <ExternalLink href='https://reactcosmos.org/'>component driven development</ExternalLink> tools help to boost development efficiency at this stage as well.
          Any serious project benefits from documenting the codebase, React <ExternalLink href='https://www.docz.site/docs/introduction'>has</ExternalLink> <ExternalLink href='https://github.com/reactjs/react-docgen'>you</ExternalLink> <ExternalLink href='https://react-styleguidist.js.org/docs/documenting/'>covered</ExternalLink>.
          To enforce project standards, you can use the well established <ExternalLink href='https://eslint.org/'>ESLint</ExternalLink> and <ExternalLink href='https://prettier.io/'>Prettier</ExternalLink> or
          any solution compatible with your tooling.
        </Paragraph>
        <Paragraph minorNext>
          Depending on your choice of deployment infrastructure, the project can save a lot of development time utilizing the
          platform capabilities, like serverless functions to simplify BE code, highly automated CI/CD to remove the need of manual plumbing
          or automatic resource scaling according to traffic which is not cheap nor easy to implement, and the list goes on.
        </Paragraph>
        <Paragraph minorNext>
          <b>Code quality</b>: Finally, from the code quality perspective, Remix only has minor but positive influence over a project thanks to its handling of
          code colocation across the client/server boundary. That makes it easier to see how the different parts of your app are connected and used.
        </Paragraph>
        <SubScore data={stage7score}/>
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
        <Paragraph minorNext>
          <b>Short description</b>: This is when the implemented code turns into a usable product, accessible to the end users.
          The result can take many shapes, a new boxed software, updates on servers, a physical product (both hardware and software)
          or digital product (accessible through app or web-stores). For evaluation, we are interested in any technical property
          that can influence the quality of the release process, meaning its speed, failure-rate and how easy it is to recover from a
          failure.
        </Paragraph>
        <Paragraph minorNext>
          <b>Remix</b>: The framework itself has no direct influence over this stage, however the deployment targets it supports have, a lot.
          In the end, Remix delivery is simply uploading the new backend and frontend code to the production environment. Let's take a <i>(somewhat shallow)</i> look
          at the currently supported options:
        </Paragraph>
        <Paragraph>
          Based on the <ExternalLink href='https://remix.run/docs/en/v1/other-api/adapter'>docs</ExternalLink>, Remix has official adapters for the following environments:
          <Flex justify='flex-start' mt='10px'>
            <UnorderedList pl='0px' ml='30px' mr={ulMr}  spacing={2} lineHeight={1.3} >
              <ListItem>
                <Text as='span' fontWeight='bold'><ExternalLink href='https://expressjs.com/'>Express</ExternalLink></Text>: The industry standard Node.js server.
                Good for standalone deployments, running in container services like Docker and any kind of host that supports it.
                Offers the highest level of control over where and how you deploy it, but the least Edge-y solution. 😆 
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'><ExternalLink href='https://arc.codes/'>Architect</ExternalLink></Text>: An IaC <i>(infrastructure as code)</i> tool
                to deploy cloud-function based web apps to AWS.
                A good choice if you are already on AWS or want to have the full power of CloudFormation at your fingertips, but with a fast, simplified development
                and deployment workflow.
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'><ExternalLink href='https://vercel.com'>Vercel</ExternalLink></Text>: Integrated serverless infrastructure,
                CDN, build & deployment tool from the creators of Next.js.
                Generally, an excellent service for most projects that are frontend heavy or can benefit from the globally distributed CDN, serverless and edge network
                Vercel provides. It's also very low maintenance and has a wide variety of integrations with 3rd party services.
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'><ExternalLink href='https://netlify.com'>Netlify</ExternalLink></Text>: The same type of Jamstack focused
                integrated service as Vercel. From a benefits point of view Netlify and Vercel
                are <ExternalLink href='https://bejamas.io/compare/netlify-vs-vercel/'>roughly equal</ExternalLink>, with some minor feature differences
                that might make one suit your project needs more than the other.
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'><ExternalLink href='https://workers.cloudflare.com/'>Cloudflare Workers</ExternalLink></Text>: Lightweight,
                low-cost but powerful serverless infrastructure built on top of the V8 engine. Paired with their other edge solutions, it's exceptionally capable of
                serving static sites and enhance them with dynamic features while offering very high performance, availability, scalability and security.
              </ListItem>
            </UnorderedList>
          </Flex>
        </Paragraph>
        <Paragraph>
          Besides these, the official <ExternalLink href='https://github.com/remix-run/remix/tree/main/packages/create-remix/templates'>CLI</ExternalLink> offers
          starter templates for:
          <Flex justify='flex-start' mt='10px'>
            <UnorderedList pl='0px' ml='30px' mr={ulMr}  spacing={2} lineHeight={1.3} >
              <ListItem>
                <Text as='span' fontWeight='bold'><ExternalLink href='https://deno.com/deploy'>Deno</ExternalLink></Text>: Famous for its native support for TypeScript
                and http ES module imports, it's a fast V8 based global serverless deployment target. Its business value is a bit unclear
                but the high performance it offers, currently for free and some of its technical capabilities can make it a lucrative offering for some projects.
                <br /> <Text fontSize='0.9rem'>Resources: <ExternalLink href='https://github.com/leon/blog-remix-deno'>1</ExternalLink>, <ExternalLink href='https://github.com/jacob-ebey/deno-remix'>2</ExternalLink></Text>
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'><ExternalLink href='https://fly.io/'>Fly</ExternalLink></Text>: Global
                server deployment for running full stack apps and databases close to the users.
                Offers greater customization but requires more manual setup and has fewer data centers than many serverless alternatives.
                <br /> <Text fontSize='0.9rem'>Resources: <ExternalLink href='https://fly.io/docs/getting-started/remix/'>1</ExternalLink>, <ExternalLink href='https://github.com/kentcdodds/kentcdodds.com'>2</ExternalLink></Text>
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'><ExternalLink href='https://pages.cloudflare.com/'>Cloudflare Pages:</ExternalLink></Text>: A
                more streamlined deployment experience for JAMStack projects. It integrates with standard Cloudflare Workers to enable usage of the same serverless powers.
                If the Cloudflare ecosystem is your thing <i>(Why wouldn't it be? They are great!)</i> this option makes your life easier.
                <br /> <Text fontSize='0.9rem'>Resources: <ExternalLink href='https://developers.cloudflare.com/pages/framework-guides/remix'>1</ExternalLink></Text>
              </ListItem>
            </UnorderedList>
          </Flex>
        </Paragraph>
        <Paragraph minorNext>
          Through the community Discord, there's support for deploying to:
          <Flex justify='flex-start' mt='10px'>
            <UnorderedList pl='0px' ml='30px' mr={ulMr}  spacing={2} lineHeight={1.3} >
              <ListItem>
                <Text as='span' fontWeight='bold'><ExternalLink href='https://aws.amazon.com/'>AWS</ExternalLink></Text>: The whole toolset for cloud infrastructure offered by Amazon.
                As AWS is the de-facto king of IaaS/PaaS I don't have many things to say here. It's likely that this will be one of the most used
                delivery options for big companies adopting Remix.
                <br /> <Text fontSize='0.9rem'>Resources: <ExternalLink href='https://github.com/leifdalan/starter-express/tree/cloudfront-lambda-edge-pulumi/infra'>1</ExternalLink>, <ExternalLink href='https://github.com/m14t/remix-run-apigateway'>2</ExternalLink>, <ExternalLink href='https://github.com/hsiaoa/remix-stackery-starter'>3</ExternalLink>, <ExternalLink href='https://github.com/florianwiech/remix-aws-cdk-example'>4</ExternalLink></Text>
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'><ExternalLink href='https://azure.microsoft.com/en-us/'>Azure</ExternalLink></Text>: The whole toolset for cloud infrastructure offered by Microsoft.
                This is the second largest IaaS/PaaS provider after AWS with the main difference being AWS is more open source centric compared to Azure as it has more focus on supporting
                integration with Microsoft product.
                <br /> <Text fontSize='0.9rem'>Resources: <ExternalLink href='https://github.com/mcansh/remix-on-azure'>1</ExternalLink>, <ExternalLink href='https://github.com/garand/remix-azure-docker'>2</ExternalLink>, <ExternalLink href='https://github.com/danielgary/remix-azure-template'>3</ExternalLink></Text>
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'><ExternalLink href='https://www.electronjs.org/'>Electron</ExternalLink></Text>: The web technology based, cross platform desktop application development framework.
                If you want to, now you can colocate your Electron main process code with its browser counterpart thanks to the Remix architecture. 
                <br /> <Text fontSize='0.9rem'>Resources: <ExternalLink href='https://github.com/itsMapleLeaf/remix-electron'>1</ExternalLink></Text>
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'><ExternalLink href='https://www.fastly.com/'>Fastly</ExternalLink></Text>: The <i>(very fast)</i> edge computing and content delivery platform.
                Fastly powers so many major websites it's impossible to cram all in here. If their performance, security and simple pricing model got them
                adopted at GitHub, Shopify, Stripe, Wired and more, then it might be interesting to most projects.
                <br /> <Text fontSize='0.9rem'>Resources: <ExternalLink href='https://github.com/miekapage/remix-with-fastly'>1</ExternalLink>, <ExternalLink href='https://github.com/lorenries/remix-adapter-fastly/'>2</ExternalLink></Text>
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'><ExternalLink href='https://www.fastify.io/'>Fastify</ExternalLink></Text>: High performance, low overhead Node.js server framework.
                Well, it's so high performance that it's one of the fastest Node.js servers out there. If speed is your thing, and you need complete control over deployment and infrastructure,
                this is a good option.
                <br /> <Text fontSize='0.9rem'>Resources: <ExternalLink href='https://github.com/kiliman/remix-fastify-app'>1</ExternalLink></Text>
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'><ExternalLink href='https://firebase.google.com/'>Firebase</ExternalLink></Text>: Google's productivity focused app development and deliver platform.
                If you want high development speed this Backend as a Service provider got you covered with its integrated solution. However as your business scales it can become costly and hard to migrate from.
                <br /> <Text fontSize='0.9rem'>Resources: <ExternalLink href='https://github.com/dbanisimov/remix-firebase-hosted-bundle'>1</ExternalLink>, <ExternalLink href='https://github.com/dbanisimov/remix-firebase-express'>2</ExternalLink>, <ExternalLink href='https://github.com/Matthew-Mallimo/remix-firebase-auth-provider-example'>3</ExternalLink>, <ExternalLink href='https://gist.github.com/TheRealFlyingCoder/80556cb29463ae3d2b424f61e8e5830d'>4</ExternalLink>, <ExternalLink href='https://youtu.be/Kwijy7beeJ0?t=2611'>5</ExternalLink>, <ExternalLink href='https://github.com/ruarfff/spodcast'>6</ExternalLink></Text>
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'><ExternalLink href='https://cloud.google.com/'>GCP</ExternalLink></Text>: Google Cloud Platform - Your piece of Google's own infrastructure
                that lets you build, deploy and scale applications, websites and more. If you want a mature solution, or you already invested in the platform, it's a brilliant choice.
                <br /> <Text fontSize='0.9rem'>Resources: <ExternalLink href='https://gist.github.com/TheRealFlyingCoder/773bf60f433ccbdbad8c296a99fb3738'>1</ExternalLink></Text>
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'><ExternalLink href='https://render.com/'>Render</ExternalLink></Text>: A cloud provider similar to Vercel and Netlify but with support for
                more runtimes and more services like Docker, background workers, CRON jobs and databases. If you want a more integrated solution around your Remix project, this can be
                what you are looking for.
                <br /> <Text fontSize='0.9rem'>No extra resources available</Text>
              </ListItem>
            </UnorderedList>
          </Flex>
        </Paragraph>
        <Paragraph minorNext>
          Just looking at the list proves it without a shadow of a doubt that any project can find its ideal deployment target and -workflow
          when using Remix. This is great for the framework as it boosts adoption, which is great for the developers as it leads to
          better support and more innovation, which in turn is also great for the users as they will get a more mature and reliable product.
          A more in-depth look on the specific business implications of each platform is simply beyond the scope of this review. <i>
            (However, if you are interested in reading one about some of them let me know in the comments!)
          </i> 
        </Paragraph>
        <SubScore data={stage8score}/>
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
        <Paragraph minorNext>
          <b>Short description</b>: This stage is about keeping the product functional for the end users, monitoring its characteristics, detecting and reacting
          to issues, and offering customer support. We are interested in finding any technical property that influences how well you can perform these activities. 
        </Paragraph>
        <Paragraph minorNext>
          <b>Remix</b>: The framework itself has nothing to offer in this area and that's fine. This is usually a responsibility handled by separate tools.
          The JS/React ecosystem paired with the wide variety of supported hosting providers spoils us in this regard.
        </Paragraph>
        <Paragraph minorNext>
          <b>Observability</b>: You won't have a hard time finding the right observability tools for your needs with Remix.
          The multifaceted industry leading solutions like <ExternalLink href='https://opentelemetry.io/'>OpenTelemetry</ExternalLink>, <ExternalLink href='https://newrelic.com/'>NewRelic</ExternalLink>, <ExternalLink href='https://www.datadoghq.com/'>DataDog</ExternalLink>, <ExternalLink href='https://sematext.com/'>SemaText</ExternalLink>, <ExternalLink href='https://www.dynatrace.com/'>Dynatrace</ExternalLink>, <ExternalLink href='https://sentry.io/'>Sentry</ExternalLink> or <ExternalLink href='https://stackify.com/'>Stackify</ExternalLink> are
          all available in most cloud providers and through classic client and server-side libraries/SDKs.
          There are also good open source and self-hostable alternatives like: <ExternalLink href='https://posthog.com/'>PostHog</ExternalLink> and <ExternalLink href='https://signoz.io/'>SigNoz</ExternalLink>.
        </Paragraph>
        <Paragraph minorNext>
          Most of the major cloud providers have their own full-fledged observability offering, so <ExternalLink href='https://aws.amazon.com/products/management-and-governance/use-cases/monitoring-and-observability'>
            AWS
          </ExternalLink>, <ExternalLink href='https://docs.microsoft.com/en-us/azure/api-management/observability'>
            Azure
          </ExternalLink> and <ExternalLink href='https://cloud.google.com/products/operations'>
            GCP
          </ExternalLink> got you covered without the need for using any 3rd party tools.
        </Paragraph>
        <Paragraph minorNext>
          Some platforms offer React specific integrations to help you even further, like: <ExternalLink href='https://sentry.io/for/react/'>
            Sentry
          </ExternalLink>, <ExternalLink href='https://docs.microsoft.com/en-us/azure/azure-monitor/app/javascript-react-plugin'>
            Azure
          </ExternalLink> <ExternalLink href='https://www.aaron-powell.com/posts/2019-10-04-implementing-monitoring-in-react-using-appinsights/'>
            AppInsights
          </ExternalLink>, <ExternalLink href='https://www.atatus.com/monitor/react'>
            Atatus
          </ExternalLink> and <ExternalLink href='https://docs.logrocket.com/docs/react-plugin'>
            LogRocket
          </ExternalLink>.
        </Paragraph>
        <Paragraph minorNext>
          <b>Maintenance</b>: From the maintenance point of view, the situation is even more dependent on the chosen deployment target.
          Ranging from your own managed hosting of a Node.js backend through containerized deployments with Docker, to the
          semi or fully managed cloud and edge platforms, the volume and price of the required maintenance effort varies greatly.
          Let's briefly check the best, the worst and the most popular ways of running a Remix project.
        </Paragraph>
        <Paragraph minorNext>
          Kent personally, and both the official blog and docs advocate for the use of Fly. The official <ExternalLink href='https://github.com/remix-run/remix/tree/main/packages/create-remix/templates/fly-stack'>
            starter template
          </ExternalLink> works through deploying a Node based Docker container
          with your application code on top of it. They also pack in a PostgreSQL database for good measure.
          This way Remix can act as its <ExternalLink href='https://remix.run/blog/remix-vs-next#why-the-apps-are-fast'>own CDN</ExternalLink> custom
          tailored to your needs. If you go down this route, keep in mind that now it's you who has to operate a CDN. of course, most of it is
          automated by the infrastructure providers but nonetheless, it's your responsibility to plan and take care of this functionality.
        </Paragraph>
        <Paragraph minorNext>
          Fly can help you <ExternalLink href='https://fly.io/docs/reference/scaling/#autoscaling'>
            auto-scale
          </ExternalLink> and <ExternalLink href='https://fly.io/docs/reference/metrics/'>
            monitor
          </ExternalLink> your applications. Working with it is mainly a configuration file and CLI based experience and
          requires more effort than some of the other alternatives like Vercel or CloudFlare Pages but is way more efficient
          than trying to manually achieve the same setup and offers greater customization and control over your stack.
        </Paragraph>
        <Paragraph minorNext>
          These are the other two scenarios we are interested in, manual operations as the worst case and
          using an end-to-end integrated solution like Netlify or Architect where you <Code>push</Code> to Git or type <Code>deploy --production</Code> to
          a CLI and everything else is taken care of by the tools.
        </Paragraph>
        <Paragraph minorNext>
          For the bare bones solution, you are most likely to use a Docker image and deploy it somewhere like <ExternalLink href='https://www.heroku.com/'>
            Heroku
          </ExternalLink>, <ExternalLink href='https://www.digitalocean.com/'>
            DigitalOcean
          </ExternalLink>, or your own VM / hardware. You will either use the host's observability and maintenance solutions or go down
          the <ExternalLink href='https://geekflare.com/nodejs-monitoring-tools/'>
            classic
          </ExternalLink> <ExternalLink href='https://medium.com/iquii/good-practices-for-high-performance-and-scalable-node-js-applications-part-1-3-bb06b6204197'>
            way
          </ExternalLink> of DIY. This option has the highest upfront cost and highest risk but comes with the lowest monthly bill (when you get it right).
        </Paragraph>
        <Paragraph minorNext>
          The high-end setup uses an integrated CI/CD, cloud hosting and compute platform with 0 maintenance needs, built-in CDN and web security
          solutions and a bunch of zero setup extras, hard to put into a full sentence:
          <Flex justify='flex-start' my='10px'>
            <UnorderedList pl='0px' ml='30px' mr={ulMr} spacing={2} lineHeight={1.3} >
              <ListItem>
                Immutable deployments
              </ListItem>
              <ListItem>
                Analytics
              </ListItem>
              <ListItem>
                Performance monitoring
              </ListItem>
              <ListItem>
                Site speed enhancements
              </ListItem>
              <ListItem>
                Globally distributed, high performance storage options (even encrypted)
              </ListItem>
              <ListItem>
                A ton of 1 click integrations with popular 3rd party services
              </ListItem>
              <ListItem>
                Team management and role base access management
              </ListItem>
              <ListItem>
                API protection
              </ListItem>
              <ListItem>
                Bot Management
              </ListItem>
              <ListItem>
                Load balancing
              </ListItem>
              <ListItem>
                and more...
              </ListItem>
            </UnorderedList>
          </Flex>
          CloudFlare delivers most of these, but Vercel and Netlify also has a lot of the points checked and
          their immutable deployments help a lot when you need to roll back changes when eventually something goes wrong.
          In summary the base stack of Remix allows it to meet all your operational preferences.
        </Paragraph>
        <Paragraph minorNext>
          <b>Customer support</b>: React and JS come into play here again as it has integration packages for many of the biggest customer support service
          providers: <ExternalLink href='https://github.com/B3nnyL/react-zendesk'>
            Zendesk
          </ExternalLink>, <ExternalLink href='https://github.com/pozil/salesforce-react-integration'>
            SalesForce
          </ExternalLink>, <ExternalLink href='https://github.com/Personare/react-freshdesk-widget'>
            FreshDesk
          </ExternalLink>, <ExternalLink href='https://github.com/devrnt/react-use-intercom'>
            Intercom
          </ExternalLink>. But the native web-sdks/clients of these services <i>(and many more)</i> are also available and often provide more functionality.
          I really like innovative tools like: <ExternalLink href='https://www.revechat.com/live-chat-saas/'>
            ReveChat
          </ExternalLink> with co-browsing functionality and <ExternalLink href='https://marker.io/'>
            Marker.io
          </ExternalLink> with its in-app screen capture and annotation feature for bug reporting.
        </Paragraph>
        <Paragraph minorNext>
          To help with resolving customer issues there are 3rd party services that collect error information across your stack: <ExternalLink href='https://www.bugsnag.com/'>
            Bugsnag
          </ExternalLink>, <ExternalLink href='https://rollbar.com/discover/'>
            Rollbar
          </ExternalLink>, <ExternalLink href='https://raygun.com/'>
            Raygun
          </ExternalLink>, <ExternalLink href='https://therootcause.io/'>
            RootCause
          </ExternalLink> or <ExternalLink href='https://catchjs.com/#jserr'>
            CatchJs
          </ExternalLink>. All these can help you decrease issue resolution times, improve customer satisfaction and in the end increase revenue.
        </Paragraph>
        <SubScore data={stage9score}/>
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
        <Paragraph minorNext>
          <b>Short description</b>: The final phase is about collecting technical and user feedback about the usage of the product.
          The goal is to turn these into actionable insights, learning the best ways to extend or improve the solution.
          The developer concerns are about how well can we collect and process these data.
        </Paragraph>
        <Paragraph minorNext>
          <b>Remix</b>: Strictly speaking, the last stage is also outside of the responsibility of these types of frameworks. However
          you can integrate everything that the native web platform offers, so let's take a quick look at the options.
        </Paragraph>
        <Paragraph minorNext>
          <b>User feedback</b>: One of the most valuable assets for any commercial product. It can be collected through
          reviews, surveys, in-app messaging, emails, even phone calls and SMS. There's an endless number of 3rd party solutions
          in this category, but some of the major ones are: <ExternalLink href='https://feedier.com/platform'>
            Feedier
          </ExternalLink>, <ExternalLink href='https://userpilot.com/product/user-sentiment'>
            Userpilot
          </ExternalLink>, <ExternalLink href='https://www.apptentive.com/features/apptentive-for-web/'>
            Apptentive
          </ExternalLink>, <ExternalLink href='https://instabug.com/product/user-surveys'>
            Instabug
          </ExternalLink>, <ExternalLink href='https://www.appcues.com/use-case/nps-surveys'>
            Appcues
          </ExternalLink> or <ExternalLink href='https://www.appzi.com/'>
            Appzi
          </ExternalLink>. You can also use the already mentioned ReveChat and Marker.io for this purpose.
        </Paragraph>
        <Paragraph minorNext>
          There are simpler tools with explicit React support like: <ExternalLink href='https://feedback.fish/help/react'>
            Feedback Fish
          </ExternalLink>, <ExternalLink href='https://github.com/rishipr/feeder-react-feedback'>
            Feeder
          </ExternalLink> or <ExternalLink href='https://github.com/markmur/react-slack-feedback'>
            React Slack Feedback
          </ExternalLink>.
        </Paragraph>
        <Paragraph minorNext>
          <b>Analytics:</b> You might want to have fine grained insights into the  usage patterns of the application.
          Who are your users? Where are they coming from? There are many options but the most well known is of course <ExternalLink href='analytics.google.com'>
            Google Analytics
          </ExternalLink>. You might want to be GDPR compliant and use <ExternalLink href='https://matomo.org/'>
            Matomo
          </ExternalLink> or go even more privacy focused with <ExternalLink href='https://plausible.io/'>
            Plausible
          </ExternalLink> and <ExternalLink href='https://usefathom.com/'>
            Fathom Analytics
          </ExternalLink> while staying GDPR complaint too.
        </Paragraph>
        <Paragraph minorNext>
          <b>User insights:</b> Gaining rich insights into customer journeys, conversion and engagement statistics
          are essential to many businesses and is supported by tools such as <ExternalLink href='https://www.hotjar.com/'>
            Hotjar
          </ExternalLink>, <ExternalLink href='https://www.plerdy.com/'>
            Plerdy
          </ExternalLink>, <ExternalLink href='https://mouseflow.com/'>
            Mouseflow
          </ExternalLink>, <ExternalLink href='https://www.freshworks.com/crm/features/event-tracking/'>
            Freshmarketer
          </ExternalLink> and the GDPR compliant <ExternalLink href='https://hockeystack.com/'>
            HockeyStack
          </ExternalLink>.
        </Paragraph>
        <Paragraph minorNext>
          All in all, the availability of the tools built for the web is an awesome, but very much expected, standard property
          of these metaframeworks. It's only worth noting, as your options could be more restricted if Remix was targeting a different platform. <i>
            (eg. Linux desktop)
          </i>
        </Paragraph>
        <SubScore data={stage10score}/>
        <PostHeading id='procon'>
          Pros &amp; Cons
        </PostHeading>
        <Paragraph minorNext>
          I hope you found the insights you were looking for while following Remix along the Code To Money Road
          or you got answers to your open questions.
          Let's do a quick recap of the highest impact properties of the framework than can make or break the case for its adoption.
        </Paragraph>
        <Paragraph bg='#eef9f1' p='12px' mx={proconMx}>
          <Text fontWeight='bold' fontSize='1.1rem' display='flex' alignItems='center' color='#008357'><ChakraImage src='/img/blog/review/pro1.svg' w='40px' mr='10px'/>PROS (14)</Text>
          <Flex justify='flex-start' >
            <OrderedList
              pl='10px'
              ml={proconListMl}
              mr={proconListMr}
              my='15px'
              spacing={4}
              lineHeight={1.45}
              color='#008357'
              fontWeight='bold'
              letterSpacing='0.2px'
            >
              <ListItem>
                The framework architecture maximizes site loading speed, leading to better user experience.
              </ListItem>
              <Divider borderColor='#5e5e5e' />
              <ListItem>
                The framework architecture minimizes overall network payloads, leading to better connectivity on low-quality internet access. 
              </ListItem>
              <Divider borderColor='#5e5e5e' />
              <ListItem>
                The built-in tools and conventions make it really easy to create HTTP APIs, speeding up development time and lowering maintenance needs.
              </ListItem>
              <Divider borderColor='#5e5e5e' />
              <ListItem>
                The built-in tools and conventions make it really easy to automatically keep the UI state in sync with the data living on the backend.
                Thanks to this implementing CRUD like functionality is a breeze.
              </ListItem>
              <Divider borderColor='#5e5e5e' />
              <ListItem>
                The built-in tools and conventions also make it easy to create optimistic UI updates that automatically reconcile with the final results.
              </ListItem>
              <Divider borderColor='#5e5e5e' />
              <ListItem>
                The built-in tools and conventions for error handling enable graceful UI degradation, improving user experience, and require low
                development effort.
              </ListItem>
              <Divider borderColor='#5e5e5e' />
              <ListItem>
                Out of the box implementation for common web app functionalities like scroll restoration, cookie and session handling and
                asset preloading further improve developer productivity and boost the delivered user experience.
              </ListItem>
              <Divider borderColor='#5e5e5e' />
              <ListItem>
                Support for creating interactive sites without using JavaScript, this way products can be more appealing to privacy focused users groups.
              </ListItem>
              <Divider borderColor='#5e5e5e' />
              <ListItem>
                The use of web standards makes it easier to pick up the framework and teaches transferrable skills to developers,
                boosting their motivation.
              </ListItem>
              <Divider borderColor='#5e5e5e' />
              <ListItem>
                The framework architecture supports easy deployment to cutting-edge-platforms, reducing the required dev&amp;ops effort by multitudes. 
              </ListItem>
              <Divider borderColor='#5e5e5e' />
              <ListItem>
                The support for edge &amp; serverless computing makes Remix an ideal match for highly dynamic sites in terms of authentication and customization.  
              </ListItem>
              <Divider borderColor='#5e5e5e' />
              <ListItem>
                All of these properties combined make Remix a uniquely productive tool for full stack development.
              </ListItem>
              <Divider borderColor='#5e5e5e' />
              <ListItem>
                High-quality official documentation.
              </ListItem>
              <Divider borderColor='#5e5e5e' />
              <ListItem>
                Helpful and growing community.
              </ListItem>
            </OrderedList>
          </Flex>
        </Paragraph>
        <Paragraph bg='#fdf2f2' p='12px' mx={proconMx}>
          <Text fontWeight='bold' fontSize='1.1rem' display='flex' alignItems='center' color='#b12323'><ChakraImage src='/img/blog/review/con1.svg' w='35px' mr='15px'/>CONS (8)</Text>
          <Flex justify='flex-start'>
            <OrderedList
              pl='10px'
              ml={proconListMl}
              mr={proconListMr}
              my='15px'
              spacing={6}
              lineHeight={1.45}
              fontWeight='bold'
              letterSpacing='0.2px'
              color='#b12323'
            >
              <ListItem>
                If you want to take advantage of every optimization Remix provides, your data handling will be tightly coupled to your URL structure.
                This might have unforeseen consequences as your application grows and the format or displaying of data changes that will
                require changing the existing URLs.
              </ListItem>
              <Divider borderColor='#5e5e5e' />
              <ListItem>
                You will need to carefully plan your loader/action and UI composition to prevent overloading
                the backend with revalidation requests for non-changing data with frequently executed actions.
              </ListItem>
              <Divider borderColor='#5e5e5e' />
              <ListItem>
                You will also need to be very conscious about your caching strategy, what is the optimal setup
                for your content update, usage and traffic patterns? Do you want to go with a traditional CDN or a custom
                solution? There are no easy to follow best practices that answer these questions yet.
              </ListItem>
              <Divider borderColor='#5e5e5e' />
              <ListItem>
                Serving cached content from a DB at the edge creates storage and execution costs.
                Static resources served from a CDN don't.
              </ListItem>
              <Divider borderColor='#5e5e5e' />
              <ListItem>
                Client-side logic heavy apps can't easily take advantage of state management libraries
                as Remix can only SSR your app based on data available on the backend. This leaves an unanswered
                question for the community to figure out: How to integrate lots of client side only state?
              </ListItem>
              <Divider borderColor='#5e5e5e' />
              <ListItem>
                The scalability of form actions. Forms can get very complex with nested or dynamic fields, autosave functionality,
                client side validation and more. It's not yet clear if there are walls in complexity that might stop
                the built-in mechanism from properly working or simply make them cumbersome to use.
              </ListItem>
              <Divider borderColor='#5e5e5e' />
              <ListItem>
                Remix is currently deployed as a single serverless function. How far can it scale as the number of concurrent users grows?
                There are plans to support splitting an app to multiple functions based on routes, but nothing official is out yet.
              </ListItem>
              <Divider borderColor='#5e5e5e' />
              <ListItem>
                Missing best practices and well-known drawbacks  as it's a new tool, with no widespread adoption so far.
              </ListItem>
            </OrderedList>
          </Flex>
        </Paragraph>
        <PostHeading id='score'>
          Final Score
        </PostHeading>
        <Paragraph>
          <b>Description</b>: Here's a bit of additional info to help you better understand the results.
          The 'Final Score' is the sum total of every impact point gathered on the road. The 'Own Score'
          is the number of impact points generated by Remix itself, so ecosystem
          and platform benefits are excluded from this value. There are some basic statistics
          for every element of the Financial API to offer more context and clarify how Remix does in each area.
        </Paragraph>
        <FinalScore data={finalStats} />
        <Paragraph minorNext>
          <b>Interpretation</b>: So what's the meaning of all this? The higher total impact a tool has, the more business / financial
          benefits it delivers. Separating the own score of a technology is useful for comparison between tools. The
          total value is more meaningful for adoption decisions. Keep in mind that the total values are not a representation of
          how well Remix does in each and every situation. Your specific business/project needs might match up with the lowest scores of
          some areas. What the total value shows is the general potential of Remix, or how likely it is to match the typical needs of
          web-based products.
        </Paragraph>
        <Paragraph>
          To make a well-grounded decision about adoption, you first and foremost need to identify your own project needs and
          check how Remix can meet them. I believe I covered everything that one might be looking for, but if you miss something,
          let me know and I will try to update the review! And by the way, if you are unsure how to find the relevant
          properties of Remix for your business case, here comes the business impact summary. If you need more insights,
          then the Full Context Development book goes much deeper into matching technologies with business needs. <InternalLink href='/book'>Check it out!</InternalLink> <i>(The article continues below the tweet)</i>
        </Paragraph>
        <Paragraph display='flex' minW='100%' w='100%'>
          <TwitterTweetEmbed
            tweetId={'1504038839802908672'}
            options={{ width: 500, align: 'center'}}
          />
        </Paragraph>
        <PostHeading id='impact'>
          Business Impact
        </PostHeading>
        <Paragraph minorNext>
          <b>Description</b>: This chart shows the impact of the Financial API over the 4 Business Values and the detailed
          mechanism of how you get from the impact of Remix we identified so far to financial results. It can help you
          find the right selling points while discussing the benefits of the framework with business minded professionals.
        </Paragraph>
        <Paragraph minorNext>
          <b>How does this work?</b> The graph is weighted. It starts by dividing the total score of each type by the number of
          second-level factors they are connected to and propagates the resulting value until reaching the last elements where they accumulate.
          This shows the generally expected financial impact of Remix. There are checks at each new connection to cap the passed on
          value based on the real world impact of the next step. This ensures that the final values are realistic.
        </Paragraph>
        <Paragraph>
          <b>Remarks</b>: The impact of the improvements in customer experience might seem minuscule, but in reality they
          are substantial, it's just that the insane productivity boost scales it down drastically in comparison. Another important
          point to keep in mind is that productivity indirectly improves customer experience. It's represented on the chart, and discussed
          in much more detail in the book.
        </Paragraph>
        <BusinessImpact />
        <Flex w='95%' px='20px' mx='auto'>
          <Quote>
            <Text>
              Of course, this is still not the complete picture, but an overview of the most important mechanisms. If you are interested
              in understanding the elements and connections of the graph in detail, you can find it covered in <InternalLink href='/book'>
                Chapter 3
              </InternalLink> of the Full Context Development Book. It can be extremely helpful in selling your ideas to management
              and, more importantly, understanding the business impact of our work.
            </Text>
          </Quote>
        </Flex>
        <PostHeading id='conclusions' mt='20px'>
          Conclusions
        </PostHeading>
        <Paragraph minorNext>
          In summary, Remix is the perfect productivity and customer experience booster for applications targeting a global audience
          where site loading speeds are business critical and the user interactions involve data directly
          represented in a database or ephemeral in nature.
          <Quote>
            <>
              Hereby I declare Remix the new "King of CRUD UI". All hail the king!
              <Text fontStyle='normal' display='inline-block' ml='5px'>🤴</Text>
            </>
          </Quote>
          I would recommend using alternatives for the following cases:
          <Flex justify='flex-start'>
            <UnorderedList pl='10px' ml='30px' mr={ulMr} my='15px' spacing={2} lineHeight={1.4}>
              <ListItem>
                Fully static sites: <ExternalLink href='https://astro.build'>Astro</ExternalLink> or
                anything from this <ExternalLink href='https://jamstack.org/generators/'>list</ExternalLink>.
              </ListItem>
              <ListItem>
                The need to utilize client side state management libraries: <ExternalLink href='https://nextjs.org/'>Next.js</ExternalLink> paired
                with this <ExternalLink href='https://github.com/kirill-konshin/next-redux-wrapper'>library</ExternalLink> in case you also want SSR.
              </ListItem>
              <ListItem>
                Targeting a geographically small location: your choice of FE technologies, standard hosting with Docker support
                and <ExternalLink href='https://appwrite.io/'>AppWrite</ExternalLink>.
              </ListItem>s
            </UnorderedList>
          </Flex>
        </Paragraph>
        <Paragraph>
          With this I conclude the first full context review! How was it? Let me know in the comments! I appreciate any and all feedback as I plan
          to improve the review format for delivering more insights in a more engaging way.
          If you would like to read a similar review of some other technology, let me know that as well. Thanks and keep safe Everyone!
        </Paragraph>
      </>
    </PostLayout>
  )
}

const svg = "PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMDAgMTY4Ij48ZGVmcy8+PHBhdGggZmlsbD0iIzQ2NDM0NCIgZD0iTTAgMGgzMDB2MTY4SDB6Ii8+PGcgZmlsbC1vcGFjaXR5PSIuNSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLjYgLjYpIHNjYWxlKDEuMTcxODgpIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNzMgNjRoMTExdjIySDczeiIvPjxlbGxpcHNlIGN4PSIxMzkiIGN5PSIxMjIiIGZpbGw9IiMwNjA1MDYiIHJ4PSIyNTUiIHJ5PSIzOCIvPjxjaXJjbGUgcj0iMSIgZmlsbD0iIzA5MDkwOSIgdHJhbnNmb3JtPSJtYXRyaXgoLTI1Mi41NTkxIDM1LjE5ODA1IC02LjM2NjA2IC00NS42Nzg4NyA5MyAyMC4zKSIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMTIuOSA3Ny40bC00Ny0xOS4yIDguNy0yLjkgMTMuOCAxLjZ6Ii8+PHBhdGggZmlsbD0iIzEwMGYxMCIgZD0iTTE4MC41IDc1LjNMMjIwIDIxLjFsNjUuNiA0Ny42LTM5LjQgNTQuMnoiLz48Y2lyY2xlIHI9IjEiIGZpbGw9IiMwZTBjMGUiIHRyYW5zZm9ybT0ibWF0cml4KC00My45NDg5NCAtMy43MjM3NSAxLjgwNTQgLTIxLjMwNzg4IDI1IDcyLjkpIi8+PHBhdGggZmlsbD0iI2VkZWZlZSIgZD0iTTEwMyA4M2w0Ny0xOC04NiA1eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xNTUgNTZoOHYyMmgtOHoiLz48cGF0aCBkPSJNMTMyLjQgODYuM2wtNiAuMy0uOC0xNyA2LS4yeiIvPjxwYXRoIGZpbGw9IiMzMTMwMzEiIGQ9Ik00NS4xIDE1OUwxMDAgNTUuN2wtNi41IDIyLjUtMTA1LTE3Ljd6Ii8+PHBhdGggZmlsbD0iI2ZhZmFmYSIgZD0iTTkwLjcgNTQuNmwxMS42LTEuMi0zNC41IDUuMSAyNi43IDkuN3oiLz48ZWxsaXBzZSBjeD0iMTQzIiBjeT0iOTkiIGZpbGw9IiMxODE3MTciIHJ4PSI0IiByeT0iMzAiLz48L2c+PC9zdmc+"