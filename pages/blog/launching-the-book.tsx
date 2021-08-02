import { Flex, Text, Heading, Image, Code } from '@chakra-ui/react'
import Head from 'components/Head'
import { useContext, useEffect } from 'react'
import { BackgroundContext } from 'contexts/BackgroundProvider'
import { BlogTags } from 'components/blog/BlogTags'
import { POST_DATES, POST_TAGS } from 'constants/blogPosts'

const textW80 = {base: '80%', md: '100%'}
const textW90 = {base: '90%', md: '100%'}
const textP20 = {base: '0 20px', md: '0'}
const introHeaderFs = {base: '1.5rem', md: '1.8rem'}
const introTextFs = { base: '1rem', md: '16px' }
const contentMt = { base: '0', md: '-35vh' }
const contentP = { base: 0, md: 12 }
const contentPt = { base: '40px', md: 12 }
const contentW = { base: '100%', md: '80%' }
const metaJustify = { base: 'center', md: 'flex-end' }

const navBarCustomBg = {
  content: '" "',
  pos: 'absolute',
  top: 0,
  height: '120px',
  width: '100%',
  zIndex: '-1',
  backgroundColor: 'black'
}

export default function Features() {
  const { setBgView } = useContext(BackgroundContext)

  useEffect(() => {
    setBgView('blog')
  }, [])

  return (
    <>
      <Head title='Launching The Book • Blog • Full Context Development' />
      <Flex
        h='auto'
        w='100%'
        direction='column'
        align='center'
        fontFamily='Inter,Oxygen,Ubuntu,Cantarell,Fira Sans,Droid Sans,Helvetica Neue,sans-serif'
        bg='#efefef75'
        _before={navBarCustomBg}
      >
        <Flex
          w='100%'
          h='calc(100vh - 91px)'
          direction='column'
          align='center'
          justify='flex-start'
          bg='linear-gradient(180deg, rgba(0,0,0,1) 20%, #212020 100%)'
          bgImage='url(/blog/launching.jpg)'
          bgPos='top'
          bgRepeat='no-repeat'
          bgSize='cover'
          color='white'
        >
          <Heading maxW='1200px' as='h1' size='4xl' lineHeight='4xl' mt='25vh' textAlign='center' textShadow='0 0 5px black'>Launching The Book</Heading>
          <Flex maxW='1200px' w='80%' justify='center' align='center' mt='25px' ><BlogTags tags={POST_TAGS.launch} justify='center' alt /></Flex>
        </Flex>

        <Flex
          maxW='1000px'
          w={contentW}
          direction='column'
          align='center'
          mb='100px'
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
            <Text mr='10px'>{POST_DATES.launch.published.toLocaleDateString()}</Text>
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
            <Text textAlign='start' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} as='h2'>
              It's time! 🎉
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='35px' w={textW90} p={textP20} >
              I'm full of excitement, hope and anxiety. Today, I'm releasing the results of more than 1.5 years of work
              spent exclusiviely on writing the Full Context Development online book and building this platform. It's the real start of my
              mission: helping all developers to make better tech decisions, every day with a complete system.
              I'm quite sure, by the time you read this, you don't need an introduction to what's this is all about,
              but if you do just check the homepage or the free sections of the book.
              Here I want to share some behind the sceens information about the done work and my personal experience while I recount the current situation and future plans.
            </Text>
            <Text textAlign='start' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} as='h2'>
              Right now
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='35px' w={textW90} p={textP20} >
              The site is launching in early access. The released features are working, and you can access the full content of the book.
              But the design of the UI is not final, and there are some rough edges in the functionality. It's also my first time running a service on my own,
              so I don't dare to call the initial status a complete product.
            </Text>
            <Text textAlign='start' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} as='h2'>
              I owe you a confession
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='35px' w={textW90} p={textP20} >
              Speaking about running a service on my own. Through the whole site the communication is done as <Code>"we"</Code>, but in all honesty <Code>"me"</Code> would be the correct term.
              I wrote the book alone, and I built this site myself. Then why the plural? Multiple reasons. First, it's in respect to
              all the people who supported me, my wife, family and friends and also my accountant. You wouldn't be able to read this without their efforts.
              Second is, if the initial reactions are positive I plan to hire help and I wanted to avoid reviewing all the texts once the site
              is operated by a team. Please forgive my lazyness! 🙇‍♂️
            </Text>
            <Text textAlign='start' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} as='h2'>
              Deadline
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='35px' w={textW90} p={textP20} >
              I made this September the deadline to release this book. On a side note, I'm already 2 times over my initial estimation about the time this project would take,
              but the most crucial factor is that we expect our second children this November.
              I wanted to ensure when I will need to help my wife, I will be able to leave the book and the site in a state that meets everyones high expectations.
              I guess it's gona be a rough ride. Releasing a product is no smaller task than the arrival of a new baby and I want to give my best to every reader
              and also the little girl that's coming.
            </Text>
            <Text textAlign='start' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} as='h2'>
              What's missing
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='35px' w={textW90} p={textP20} >
              There are a lot of things I plan to release, and some I planned to have in the intial version, but couldn't make it. It
              hurts my perfectionist feelings to leave them like this, but I know better.
              The biggest missing one is the contribution functionality. I hope I will have the time to finish that before the the idea gains traction.
              The contribution channels are open in the meantime and I will keep my promise about only using the submissions there once I
              can give the credit to the authors. Many smaller features didn't make it that has visible signes in the app, like deleting user accounts
              and teams, or creating new teams under and organization. Tags are purely decorational for the blog right now, I couldn't add comments yet,
              and there's not a lot of content on the social media platforms <Text as='span' fontFamily='Roboto' fontStyle='italic'>(not zero though)</Text>.
              These are top priority on my todo list for the first month, but your feedback can change anything so let me know what you would like to have!
            </Text>
          </Flex>

        </Flex>
      </Flex>
    </>
  )
}