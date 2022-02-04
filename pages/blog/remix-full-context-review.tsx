import { OrderedList, ListItem, Flex, Text, Box, Link } from '@chakra-ui/react'
import { IMG_DATA, POST_DATES, POST_TAGS } from 'constants/blogPosts'
import { PostLayout } from 'components/blog/PostLayout'
import { Paragraph, PostHeading } from 'components/blog/PostElements'
import { NextSeo } from 'next-seo'
import { useContext, useMemo, useRef } from 'react'
import { createPortal } from 'react-dom'
import NextLink from 'next/link'
import { MobileContext } from 'contexts/MobileProvider'
import Image from 'next/image'

const postSEO = {
  title: "Remix - Full Context Review • Blog • Full Context Development",
  description: "Find out what kinds of projects can the Remix react meta-framework benefit financially and by how much.",
  canonical: 'https://www.fullcontextdevelopment.com/blog/remix-full-context-review',
  openGraph: {
    url: 'https://www.fullcontextdevelopment.com/blog/remix-full-context-review',
    title: 'Remix - Full Context Review',
    description: "Are you curious how good Remix can be for your project? Let's find out together!",
    site_name: 'Full Context Development Blog',
    type: 'article',
    images: [
      {
        url: 'https://www.fullcontextdevelopment.com/blog/social/remix-review.png',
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

const withToCSectionW: any = {
  base: '90%',
  md: '100%'
}

const tocW: any = {
  base: '100%',
  sm: '255px'
}

const tocM: any = {
  base: '0',
  sm: '0 20px 20px 20px',
  md: '0 20px 20px 0'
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
      textDecor='underline'
      fontWeight='bold'
      _hover={linkHoverStyle}
      transition={linkTransition}
    >{children}
    </Text>
  </Link>
}

const ExternalLink = ({children, href}) => {
  return <Link
    href={href}
    target='_blank'
    textDecor='underline'
    fontWeight='bold'
    _hover={linkHoverStyle}
    transition={linkTransition}
  >{children}</Link>
}

const ToCItem = ({children, href}) => {
  return <ListItem _hover={tocItemHoverStyle} ml='12px'><a href={href}>{children}</a></ListItem>
}

const linkTransition = 'color 0.2s ease-out'

const ImageWrapper = ({ children, overlay = '#00000038' }) => (
  <Flex w='100%' h='120px' pos='relative' mt='30px' borderRadius='xl' sx={{ span: { 'border-radius': '0.75rem' }, 'img:not(.svg)': { filter: 'blur(2px)' } }}>
    {children}
    <Flex pos='absolute' top='0' bottom='0' left='0' right='0' bg={overlay} zIndex='1' borderRadius='xl' />
  </Flex>
)
const ImageContribution = ({ children }) => <Text w='100%' mb='20px' mt='8px' fontSize='0.7rem' textAlign='center' color='#565656'>{children}</Text>

export default function Post() {
  const { isMobile } = useContext(MobileContext)
  const desktopToc = useRef()
  const mobileToc = useRef()

  const tocTarget = useMemo(() => {
    return isMobile ? mobileToc.current : desktopToc.current
  }, [isMobile, mobileToc.current, desktopToc.current])

  return (
    <PostLayout
      title='Remix - Full Context Review'
      tags={POST_TAGS.remix}
      svg={svg}
      imgAlt={IMG_DATA.remix.alt}
      imgSrc={IMG_DATA.remix.src}
      publishDate={POST_DATES.remix.published}
      emphasis
    >
      <NextSeo {...postSEO} />
      <>
        <Box w={withToCSectionW}>
          <Flex ref={desktopToc} display={tocContainerDesktopDisplay} w={tocW} h='330px' m={tocM} float='left' direction='column' p='8px' bg='whitesmoke' borderRadius='md' fontFamily='Rubik' color='#42555e' border='1px solid #cbcbcb'/>
          <PostHeading id='remix' postStarter>
            What is Remix?
          </PostHeading>
          <Paragraph display='inline' postStarter>
            <ExternalLink href='https://remix.run'>Remix</ExternalLink> is a new React.js based metaframework. If you are unfamiliar with metaframeworks in the frontend world, simply put they are
            technologies built on top of existing frameworks like React or Svelte that extend them with additonal functionality to improve developer productivity.
            Common examples are steamlined routing and deployment.
            In our case Remix joined the group of metaframeworks that expand the scope of React into the server side, the familiy of full-stack web
            frameworks like Next.js, Gatsby, Redwood, Blitz.js and others. It's initially developed by two reputable programmers in the React space: <ExternalLink href='https://twitter.com/ryanflorence'>Ryan Florence</ExternalLink> and <ExternalLink href='https://twitter.com/mjackson'>Michael Jackson</ExternalLink> but
            the team is expanding with other big names such as <ExternalLink href='https://twitter.com/kentcdodds'>Kent C. Dodds</ExternalLink>.
            How is Remix different from the existing solutions? What are its biggest selling points?
            Of course, it has many interesting technical properties that can help you work more productively and we will walk through each of them,
            but the main focus of this article will be discovering how the design choices of this framework can influence your project's financial performance.
            Because in the end that's how we all make decisions, right? :)
            {/* From the technical perspective it's features like the composable
            routing using the React Router approach vs the now de-facto file system based method, heavy focus on web fundamentals and embracing modern edge infrastructure
            at the core design of the framework. I'm sure if you are interested in Remix you have already heard about these and more in detail. It's not the goal of this
            post to recounwhat others have already said.  */}
          </Paragraph>
          <Flex ref={mobileToc} display={tocContainerMobileDisplay} w={tocW} h='330px' m={tocM} float='left' direction='column' p='8px' bg='whitesmoke' borderRadius='md' fontFamily='Rubik' color='#42555e' border='1px solid #cbcbcb'/>
          <ToC target={tocTarget}>
            <>
              <Text w='100%' textAlign='center' fontSize='0.8rem' mt='3px' mb='10px'>TABLE OF CONTENTS</Text>
              <OrderedList fontSize='0.8rem' pointerEvents='all'>
                <ToCItem href='#remix'>What is Remix?</ToCItem>
                <ToCItem href='#fullcontext'>What is a Full Context Review?</ToCItem>
                <ToCItem href='#idea'>Stage 1: Business Idea</ToCItem>
                <ToCItem href='#strategy'>Stage 2: Business Strategy</ToCItem>
                <ToCItem href='#orgproc'>Stage 3: Organization & Processes</ToCItem>
                <ToCItem href='#product'>Stage 4: Product Strategy</ToCItem>
                <ToCItem href='#design'>Stage 5: Product Design</ToCItem>
                <ToCItem href='#sofware'>Stage 6: Sofware Design</ToCItem>
                <ToCItem href='#implementation'>Stage 7: Implementation</ToCItem>
                <ToCItem href='#delivery'>Stage 8: Delivery</ToCItem>
                <ToCItem href='#operation'>Stage 9: Operation</ToCItem>
                <ToCItem href='#feedback'>Stage 10: Feedback</ToCItem>
                <ToCItem href='#summary'>Summary</ToCItem>
                <ToCItem href='#score'>Final Score</ToCItem>
              </OrderedList>
            </>
          </ToC>
        </Box>
        <PostHeading id='fullcontext'>
          What is a Full Context Review?
        </PostHeading>
        <Paragraph>
          From a sufficiently high level point of view, the developers' job is not to create code but to create value.
          A Full Context Review helps you to evaluate programming tools and technologies in that light. It's written for
          sofware engineers but structured around the factors of financial performance. However, it's concerned about more
          than simply costs and revenue. It covers all aspects of the <InternalLink href='/blog/what-is-full-context-development#three-tasks' newTab>3 real tasks</InternalLink> of a developer.
          By the end of the review you will have a clear picture of what types of projects can benefit from Remix and by how much.
          We will use the <InternalLink href='/roadmap' newTab>Code to Money Roadmap</InternalLink> as our guide to explore the 
          10 stages of the development lifecycle and how much value can Remix provide at each. Let's get started! <Text as='span' fontFamily='Roboto' fontStyle='italic'>
            (I recommend checking out the roadmap after reading the article if you haven't already.)
          </Text>
        </Paragraph>
        <ImageWrapper>
          <Image layout='fill' src='/blog/remix/idea2.jpg' objectFit='cover' objectPosition='0 -177px' />
          <Flex pos='relative' zIndex='2' margin='0 auto'>
            <Image className='svg' width='90px' height='90px' src='/blog/remix/idea.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution>Photo by <a href="https://unsplash.com/@flo_?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Floriane Vita</a> on <a href="https://unsplash.com/?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Unsplash</a></ImageContribution>
        <PostHeading id='idea'>
          Stage 1: Business Idea
        </PostHeading>
        <Paragraph>
          Until I became a lead developer - maybe in part thanks to my inexperience - I really liked these articles. I lacked the self-reflection and wider perspective
          that shines a different light on these reviews. They often end with the seemingly wise conclusions. "There's no best tool. They have different pros and cons
          and you need to pick the right one for the job." When I finally had the responsibility to pick the right one for a job with major money on the line, I started to wonder.
          How can I explain to the stakeholders which one is the right one <b>in our situation</b>? None of these articles hint at the <b>benefits</b> those
          technical properties bring to the table from the business point of view. How am I supposed to tell if React or Vue will offer a better user experience for our target audience?
          Or how would they affect our release performance? How much faster will we resolve production issues if we use AWS DynamoDB vs our own hosted PostgreSQL database?
          And how much would that improve our overall customer satisfaction?
          Nothing that interested the people I had to sell my ideas to was outlined directly in these articles.
        </Paragraph>
        <ImageWrapper>
          <Image layout='fill' src='/blog/remix/strategy1.jpg' objectFit='cover' objectPosition='0 -244px' />
          <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px'>
            <Image className='svg' width='90px' height='90px' src='/blog/remix/strategy.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution><a href='https://www.freepik.com/photos/people' target='_blank'>People photo created by tirachardz - www.freepik.com</a></ImageContribution>
        <PostHeading id='strategy'>
          Stage 2: Business Vision & Mission & Strategy
        </PostHeading>
        <Paragraph>
          Until I became a lead developer - maybe in part thanks to my inexperience - I really liked these articles. I lacked the self-reflection and wider perspective
          that shines a different light on these reviews. They often end with the seemingly wise conclusions. "There's no best tool. They have different pros and cons
          and you need to pick the right one for the job." When I finally had the responsibility to pick the right one for a job with major money on the line, I started to wonder.
          How can I explain to the stakeholders which one is the right one <b>in our situation</b>? None of these articles hint at the <b>benefits</b> those
          technical properties bring to the table from the business point of view. How am I supposed to tell if React or Vue will offer a better user experience for our target audience?
          Or how would they affect our release performance? How much faster will we resolve production issues if we use AWS DynamoDB vs our own hosted PostgreSQL database?
          And how much would that improve our overall customer satisfaction?
          Nothing that interested the people I had to sell my ideas to was outlined directly in these articles.
        </Paragraph>
        <ImageWrapper>
          <Image layout='fill' src='/blog/remix/org1.jpg' objectFit='cover' objectPosition='0 -212px' />
          <Flex pos='relative' zIndex='2' margin='0 auto'>
            <Image className='svg' width='90px' height='90px' src='/blog/remix/org.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution>Photo by <a href="https://unsplash.com/@hugorrocha?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Hugo Rocha</a> on <a href="https://unsplash.com/s/photos/sticky?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Unsplash</a></ImageContribution>
        <PostHeading id='orgproc'>
          Stage 3: Organization & Processes
        </PostHeading>
        <Paragraph>
          Until I became a lead developer - maybe in part thanks to my inexperience - I really liked these articles. I lacked the self-reflection and wider perspective
          that shines a different light on these reviews. They often end with the seemingly wise conclusions. "There's no best tool. They have different pros and cons
          and you need to pick the right one for the job." When I finally had the responsibility to pick the right one for a job with major money on the line, I started to wonder.
          How can I explain to the stakeholders which one is the right one <b>in our situation</b>? None of these articles hint at the <b>benefits</b> those
          technical properties bring to the table from the business point of view. How am I supposed to tell if React or Vue will offer a better user experience for our target audience?
          Or how would they affect our release performance? How much faster will we resolve production issues if we use AWS DynamoDB vs our own hosted PostgreSQL database?
          And how much would that improve our overall customer satisfaction?
          Nothing that interested the people I had to sell my ideas to was outlined directly in these articles.
        </Paragraph>
        <ImageWrapper>
          <Image layout='fill' src='/blog/remix/product4.jpg' objectFit='cover' objectPosition='0 -183px' />
          <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px'>
            <Image className='svg' width='90px' height='90px' src='/blog/remix/product.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution><a href='https://www.freepik.com/photos/flowers' target='_blank'>Flowers photo created by rawpixel.com - www.freepik.com</a></ImageContribution>
        <PostHeading id='product'>
          Stage 4: Product Strategy
        </PostHeading>
        <Paragraph>
          Until I became a lead developer - maybe in part thanks to my inexperience - I really liked these articles. I lacked the self-reflection and wider perspective
          that shines a different light on these reviews. They often end with the seemingly wise conclusions. "There's no best tool. They have different pros and cons
          and you need to pick the right one for the job." When I finally had the responsibility to pick the right one for a job with major money on the line, I started to wonder.
          How can I explain to the stakeholders which one is the right one <b>in our situation</b>? None of these articles hint at the <b>benefits</b> those
          technical properties bring to the table from the business point of view. How am I supposed to tell if React or Vue will offer a better user experience for our target audience?
          Or how would they affect our release performance? How much faster will we resolve production issues if we use AWS DynamoDB vs our own hosted PostgreSQL database?
          And how much would that improve our overall customer satisfaction?
          Nothing that interested the people I had to sell my ideas to was outlined directly in these articles.
        </Paragraph>
        <ImageWrapper overlay='#00000066'>
          <Image layout='fill' src='/blog/remix/design2.jpg' objectFit='cover' objectPosition='0 0' />
          <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px'>
            <Image className='svg' width='90px' height='90px' src='/blog/remix/design.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution>Photo by <a href="https://unsplash.com/@themephotos?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Theme Photos</a> on <a href="https://unsplash.com/s/photos/design?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Unsplash</a></ImageContribution>
        <PostHeading id='design'>
          Stage 5: Product Design
        </PostHeading>
        <Paragraph>
          Until I became a lead developer - maybe in part thanks to my inexperience - I really liked these articles. I lacked the self-reflection and wider perspective
          that shines a different light on these reviews. They often end with the seemingly wise conclusions. "There's no best tool. They have different pros and cons
          and you need to pick the right one for the job." When I finally had the responsibility to pick the right one for a job with major money on the line, I started to wonder.
          How can I explain to the stakeholders which one is the right one <b>in our situation</b>? None of these articles hint at the <b>benefits</b> those
          technical properties bring to the table from the business point of view. How am I supposed to tell if React or Vue will offer a better user experience for our target audience?
          Or how would they affect our release performance? How much faster will we resolve production issues if we use AWS DynamoDB vs our own hosted PostgreSQL database?
          And how much would that improve our overall customer satisfaction?
          Nothing that interested the people I had to sell my ideas to was outlined directly in these articles.
        </Paragraph>
      </>
    </PostLayout>
  )
}

const svg = "PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMDAgMzAwIj48ZGVmcy8+PHBhdGggZmlsbD0iIzIyMmQ0MSIgZD0iTTAgMGgzMDB2MzAwSDB6Ii8+PGcgZmlsbC1vcGFjaXR5PSIuNSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLjYgLjYpIHNjYWxlKDEuMTcxODgpIj48Y2lyY2xlIHI9IjEiIGZpbGw9IiNmZmYiIHRyYW5zZm9ybT0ibWF0cml4KC0yMzIuMTc4NzIgLS40MTYwNiAuMDY2MTMgLTM2LjkwNTE5IDEzNi4zIDMpIi8+PGNpcmNsZSBjeD0iMzQiIGN5PSIyNDUiIHI9IjY4IiBmaWxsPSIjZmZjY2EzIi8+PGVsbGlwc2UgY3g9IjI1MyIgY3k9IjkwIiBmaWxsPSIjZmZmIiByeD0iNiIgcnk9Ijg3Ii8+PHBhdGggZD0iTTE3OCAzOEwxMzUtNWwtMTAgNjF6Ii8+PGNpcmNsZSByPSIxIiBmaWxsPSIjODA2YzVjIiB0cmFuc2Zvcm09Im1hdHJpeCgxNjUuNTQ5MjIgLTQ3LjA2MjMyIDUuMjI4NSAxOC4zOTIxIDE0NC4xIDIzNC42KSIvPjxjaXJjbGUgcj0iMSIgZmlsbD0iIzczODY4YyIgdHJhbnNmb3JtPSJtYXRyaXgoOS44NjU0MiAxMTcuNDg0MTggLTMwLjA1NDcyIDIuNTIzNzcgMi42IDgwLjYpIi8+PGNpcmNsZSByPSIxIiBmaWxsPSIjMTMwMjAwIiB0cmFuc2Zvcm09Im1hdHJpeCgtMjMuODk4NSAzOS40NjExMyAtNzUuMDY5MzQgLTQ1LjQ2MzYxIDExNy4zIDE1MCkiLz48Y2lyY2xlIHI9IjEiIGZpbGw9IiNlZGM1YmUiIHRyYW5zZm9ybT0ibWF0cml4KC0yLjI4NTIgMTMuMjI5OTIgLTQzLjM4NDkyIC03LjQ5Mzg4IDYyLjQgMjIxLjQpIi8+PGNpcmNsZSByPSIxIiBmaWxsPSIjYzJjYmM5IiB0cmFuc2Zvcm09Im1hdHJpeCgtMTIuMzMxNTggMjguMDk5NDYgLTY1LjIyMjc3IC0yOC42MjMzMiAxOTQgMCkiLz48Y2lyY2xlIHI9IjEiIGZpbGw9IiM2MzFkMDAiIHRyYW5zZm9ybT0icm90YXRlKDIyLjEgLTU4NSAxMTQuNSkgc2NhbGUoNjIuMzg4NyA5LjM1MDU1KSIvPjxwYXRoIGZpbGw9IiMwOGJhZmYiIGQ9Ik0xMCAxNjNoNTJ2OEgxMHoiLz48Y2lyY2xlIHI9IjEiIGZpbGw9IiMzMTZhOTAiIHRyYW5zZm9ybT0icm90YXRlKDE2MS4yIDMwIDQ0KSBzY2FsZSgzMy42MDEzNiAxNi4yNzE5KSIvPjwvZz48L3N2Zz4="