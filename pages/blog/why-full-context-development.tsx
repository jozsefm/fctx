import { Flex, Text, Heading, Image, Code } from '@chakra-ui/react'
import Head from 'components/Head'
import { useCallback, useContext, useEffect, useState } from 'react'
import { BackgroundContext } from 'contexts/BackgroundProvider'
import { BlogTags } from 'components/blog/BlogTags'
import { IMG_DATA, POST_DATES, POST_TAGS } from 'constants/blogPosts'
import { CustomLink } from 'components/CustomLink'
import styled from '@emotion/styled'
import { LatestPosts } from 'components/blog/LatestPosts'
import { NewsletterSubscribe } from 'components/NewsletterSubscribe'
import fs from 'fs'
import { join } from 'path'

const textW80 = {base: '80%', md: '100%'}
const textW90 = {base: '90%', md: '100%'}
const textP20 = {base: '0 20px', md: '0'}
const introHeaderFs = {base: '1.5rem', md: '1.8rem'}
const introTextFs = { base: '1rem', md: '16px' }
const contentMt = { base: '0', md: '-30vh' }
const contentP = { base: 0, md: 12 }
const contentPt = { base: '40px', md: 12 }
const contentW = { base: '100%', md: '80%' }
const metaJustify = { base: 'center', md: 'flex-end' }

const sidePostsD = { base: 'none', '2xl': 'flex'}
  
// for some freakin' reason the normal, generated emotion css class randomly doesn't appear on some of these paragraps
// whatever I do, even though it's the exact same component as the others. This is workaround to apply the margin  
const FixCssBug = styled.section`
  display: flex;
  justify-content: center;
`

const Paragraph = ({children}) => {
  return (
    <FixCssBug>
      <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='35px' w={textW90} p={textP20}>{children}</Text>
    </FixCssBug>
  )
}

const PostHeading = ({children}) => {
  return (
    <Text textAlign='start' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} as='h2'>
      {children}
    </Text>
  )
}

const LayoutFixer = () => <Flex
  display={sidePostsD}
  visibility='hidden'
  maxW='18%'
  m='3'
  p='3'
  w='100%'
/>

const headerH = { base: 'calc(100vh - 90px)', md: '100vh' }
const imageT = { base: '64px', md: '0'}

export default function Post({ svg }) {
  const { setBgView } = useContext(BackgroundContext)
  const imgDataUri = `data:image/svg+xml;base64,${svg}`
  const [imgLoaded, setImgLoaded] = useState(false)
  const onImgLoaded = useCallback(() => {
    setTimeout(() => setImgLoaded(true), 200)
  }, [])

  useEffect(() => {
    setBgView('blogPost')
  }, [])

  return (
    <>
      <Head title='Why Do We Need Full Context Development • Blog • Full Context Development' />
      <Flex
        h='auto'
        w='100%'
        direction='column'
        align='center'
        fontFamily='Inter,Oxygen,Ubuntu,Cantarell,Fira Sans,Droid Sans,Helvetica Neue,sans-serif'
        bg='#efefef75'
      >
        <Flex
          w='100%'
          h={headerH}
          direction='column'
          align='center'
          justify='flex-start'
          bg='transparent'
          color='white'
          zIndex='2'
        >
          <Heading maxW='1200px' as='h1' size='4xl' lineHeight='4xl' mt='25vh' textAlign='center' textShadow='0 0 5px black'>Why Do We Need Full Context Development</Heading>
          <Flex maxW='1200px' w='80%' justify='center' align='center' mt='25px' ><BlogTags tags={POST_TAGS.why} justify='center' alt emphasis/></Flex>
        </Flex>
        <Flex
          pos='absolute'
          top={imageT}
          w='100%'
          h={headerH}
          overflow='hidden'
          zIndex='1'
        >
          <Image
            w='100%'
            fit='cover'
            filter={imgLoaded ? null : 'blur(12px)'}
            transform={imgLoaded ? null : 'scale(1.03)'}
            transition={imgLoaded ? 'transform 200ms ease-in-out' : null}
            onLoad={onImgLoaded}
            src={IMG_DATA.why.src}
            fallbackSrc={imgDataUri}
            alt={IMG_DATA.why.alt}

          />
        </Flex>

        <Flex position='relative' w='100%' align='flex-start' justify='space-evenly' direction='row' zIndex='1'>
          <LayoutFixer />
          <Flex
            maxW='940px'
            w={contentW}
            direction='column'
            align='center'
            mb='70px'
            mt={contentMt}
            bg='white'
            p={contentP}
            pt={contentPt}
            borderTopLeftRadius='12px'
            borderTopRightRadius='12px'
            boxShadow='xl'
          >
            <Flex
              maxW='720px'
              w='100%'
              justify={metaJustify}
              color='gray'
              align='center'
              mb='50px'
              fontSize='.9rem'
            >
              <Text mr='5px'>Published on</Text>
              <Text mr='10px'>{POST_DATES.why.published.toLocaleDateString()}</Text>
              <Text mr='5px'>by:</Text>
              <Image
                borderRadius='full'
                boxSize='40px'
                src='/joe3.jpg'
                alt={`Avatar of Joe`}
                mr='5px'
              />
              <Text>Joe</Text>
            </Flex>
            <Flex maxW='720' direction='column' align='center'>
              <PostHeading>
                Everything is ready
              </PostHeading>
              <Paragraph>
                Today is the day when I'm releasing the results of more than 1.5 years of work. It's the real start of my
                mission: helping all developers to make better tech decisions every day. I'm full of excitement, hope and anxiety.
                This is my first online product as well as the first piece of professional content I ever published.
                In this post you can learn about how I created all this, how far I got and where I will take the things from now on.
                You will get to know me a little bit better as I'm also sharing some of my personal experiences.
                I'm sure, you don't need an introduction to what the Full Context Development book is about but in case you do,
                just check the <CustomLink to='/'>homepage</CustomLink> or the <CustomLink to='/book'>free sections</CustomLink> of the book.
                Let's get started!
              </Paragraph>
              <PostHeading>
                Right now
              </PostHeading>
              <Paragraph>
                The site is launching in early access. The released features are working, and you can access the full content of the book.
                But the design of the UI is not final, and there are some rough edges in the functionality. It's also my first time running a service on my own,
                so I don't dare to call the initial status a complete product.
              </Paragraph>
              <PostHeading>
                I owe you a confession
              </PostHeading>
              <Paragraph>
                Speaking about running a service on my own. Through the whole site the communication is done as <Code>"we"</Code>, but in all honesty <Code>"me"</Code> would be the correct term.
                I wrote the book alone, and I built this site myself. Then why the plural? Multiple reasons. First, it's in respect to
                all the people who supported me, my wife, family and friends and also my accountant. You wouldn't be able to read this without their efforts.
                Second is, if the initial reactions are positive I plan to hire help and I wanted to avoid reviewing all the texts once the site
                is operated by a team. Please forgive my lazyness! 🙇‍♂️
              </Paragraph>
              <PostHeading>
                Deadline
              </PostHeading>
              <Paragraph>
                I made this September the deadline to release this book. On a side note, I'm already 2 times over my initial estimation about the time this project would take,
                but the most crucial factor is that we expect our second children this November.
                I wanted to ensure when I will need to help my wife, I will be able to leave the book and the site in a state that meets everyones high expectations.
                I guess it's gona be a rough ride. Releasing a product is no smaller task than the arrival of a new baby and I want to give my best to every reader
                and also the little girl that's coming.
              </Paragraph>
              <PostHeading>
                What's missing
              </PostHeading>
              <Paragraph>
                There are a lot of things I plan to release, and some I planned to have in the intial version, but couldn't make it. It
                hurts my perfectionist feelings to leave them like this, but I know better.
                The biggest missing one is the contribution functionality. I hope I will have the time to finish that before the the idea gains traction.
                The contribution channels are open in the meantime and I will keep my promise about only using the submissions there once I
                can give the credit to the authors. Many smaller features didn't make it that has visible signes in the app, like deleting user accounts
                and teams, or creating new teams under and organization. Tags are purely decorational for the blog right now, I couldn't add comments yet,
                and there's not a lot of content on the social media platforms <Text as='span' fontFamily='Roboto' fontStyle='italic'>(not zero though)</Text>.
                These are top priority on my todo list for the first month, but your feedback can change anything so let me know what you would like to have!
              </Paragraph>
            </Flex>
          </Flex>
          <LatestPosts
            display={sidePostsD}
            position='sticky'
            justify='center'
            maxW='18%'
            w='100%'
            m='3'
            mt='6'
            p='6'
            right='0'
            top='80px'
            bg='white'
            boxShadow='xl'
            borderRadius='lg'
            border='1px solid #e0e0e0'
            posts={[
              { title: 'Launching The Book', link: '/blog/launching-the-book' },
              { title: 'Why Do We Need Full Context Development', link: '/blog/why-full-context-development' }
            ]}
          />
        </Flex>
        <Flex mb='150px' maxW='90%' w='600px' direction='column' align='center'>
          <Text fontFamily='Gerogia, serif' fontStyle='italic' mb='60px' fontSize='1.4rem' textAlign='center'>If you want to get notified when similar content is coming out</Text>
          <NewsletterSubscribe />
        </Flex>
      </Flex>
    </>
  )
}

export async function getStaticProps() {
  const svgFile = join(process.cwd(), '/preview/blog/why.svg')
  let svg = ''
  try {
    const fileContents = fs.readFileSync(svgFile, { encoding:'utf8' })
    const buffer = Buffer.from(fileContents, 'utf-8')
    svg = buffer.toString('base64')
  } catch (err) {
      console.log(err)
  }

  return {
    props: {
      svg
    },
  }
}