import { Flex, Text, Heading, Image, Box, useDisclosure, Collapse, Button, Icon } from '@chakra-ui/react'
import { useCallback, useContext, useEffect, useState } from 'react'
import styled from '@emotion/styled'
import { BackgroundContext } from 'contexts/BackgroundProvider'
import { BlogTags } from 'components/blog/BlogTags'
import { LatestPosts } from 'components/blog/LatestPosts'
import { NewsletterSubscribe } from 'components/NewsletterSubscribe'
import commentBox from 'commentbox.io'
import { ChatIcon } from '@chakra-ui/icons'
import { IoMdEye } from 'react-icons/io'
import { HiOutlineChevronDoubleDown } from 'react-icons/hi'

const contentMt = { base: '0', md: '-20vh', lg: '-30vh' }
const contentP = { base: 0, md: 12 }
const contentBorderH = { base: 0, md: 'calc(20vh)', lg: 'calc(30vh)' }
const contentPt = { base: '40px', md: 12 }
const contentW = { base: '100%', md: '80%' }
const metaPublishJustify = { base: 'center', md: 'flex-end' }
const metaOtherJustify = { base: 'center', md: 'flex-start' }
const metaWrapJustify = { base: 'center', md: 'space-between' }
const metaWrapMb = { base: '20px', md: '50px' }
const metaRowDir: any = { base: 'column', md: 'row-reverse'}
const metaOtherMt: any = { base: '5px', md: '0' }

const sidePostsD = { base: 'none', '2xl': 'flex'}
const commentW = { base: '90%', md: '80%'}
const titleP = { base: '2%', md: '2%'}

const headerH = { base: '50vh', md: '100vh'}
const headerMaxH = { md: '90vh', lg: '100vh'}
const imageT = { base: '64px', md: '0'}
const headingSize: any = { base: '3xl', md: '4xl', lg: '5xl', xl: '7xl'}
const headingLH = { base: 'var(--chakra-fontSizes-4xl)', md: 'var(--chakra-fontSizes-5xl)', lg: 'var(--chakra-fontSizes-6xl)', xl: 'var(--chakra-fontSizes-8xl)' }
const headingMt = { base: '15vh', md: '25vh' }

const LayoutFixer = () => <Flex
  display={sidePostsD}
  visibility='hidden'
  maxW='18%'
  m='3'
  p='3'
  w='100%'
/>

const CommentWrapper = styled.section`
  width: 100%;

  .comment-collapse {
    width: 100%
  }
`

const contentBorder = '6px solid #32b997'
const contentHeadBT = {
  base: 'none',
  md: '6px solid #32b997'
}

export function PostLayout({ title, tags, svg, imgSrc, imgSrcSet = null, imgAlt, publishDate, updateDate = null, children, emphasis = false, views = null }) {
  const { setBgView } = useContext(BackgroundContext)
  const imgDataUri = `data:image/svg+xml;base64,${svg}`
  const [imgLoaded, setImgLoaded] = useState(false)
  const { isOpen, onToggle } = useDisclosure()

  const onImgLoaded = useCallback(() => {
    setTimeout(() => setImgLoaded(true), 200)
  }, [])

  useEffect(() => {
    setBgView('blogPost')
    let removeComments = () => { }
    
    try {
      removeComments = commentBox(process.env.NEXT_PUBLIC_COMMENT_BOX_KEY)
    } catch (error) { // worng projectId throws an app crushing runtime exception, how nice of them...
      console.error(error)
    }

    return () => {
      setBgView('generic')
      removeComments()
    }
  }, []) 

  return (
    <>
      <Flex
        h='auto'
        mt='0'
        w='100%'
        direction='column'
        align='center'
        fontFamily="'Raleway', sans-serif"
        fontWeight='500'
        color='rgb(55, 65, 81)'
      >
        <Flex
          w='100%'
          h={headerH}
          minH='290px'
          maxH={headerMaxH}
          direction='column'
          align='center'
          justify='flex-start'
          bg='transparent'
          color='white'
          zIndex='2'
          pointerEvents='none'
        >
          <Heading maxW='1240px' as='h1' fontSize={headingSize} lineHeight={headingLH} mt={headingMt} textAlign='center' textShadow='0 0 5px black' px={titleP} >{title}</Heading>
          <Flex maxW='1240px' w='80%' justify='center' align='center' mt='25px' ><BlogTags tags={tags} justify='center' alt emphasis={emphasis}/></Flex>
        </Flex>
        <Flex
          pos='absolute'
          top={imageT}
          w='100%'
          h={headerH}
          minH='290px'
          overflow='hidden'
          zIndex='1'
        >
          <Image
            w='100%'
            fit='cover'
            filter={imgLoaded ? 'brightness(0.6)' : 'brightness(0.6) blur(12px)'}
            transform={imgLoaded ? null : 'scale(1.03)'}
            transition={imgLoaded ? 'transform 200ms ease-in-out' : null}
            onLoad={onImgLoaded}
            src={imgSrc}
            srcSet={imgSrcSet}
            fallbackSrc={imgDataUri}
            alt={imgAlt}

          />
        </Flex>

        <Flex position='relative' w='100%' align='flex-start' justify='space-evenly' direction='row' zIndex='1' borderTop={contentHeadBT}>
          <LayoutFixer />
          <Flex
            maxW='940px'
            w={contentW}
            minH='100vh'
            direction='column'
            align='center'
            mb='20px'
            mt={contentMt}
            bg='white'
            p={contentP}
            pt={contentPt}
            borderTopLeftRadius='12px'
            borderTopRightRadius='12px'
            position='relative'
          >
            <Flex
              w='100%'
              top='0'
              h={contentBorderH}
              position='absolute'
              borderTop={contentBorder}
              borderLeft={contentBorder}
              borderRight={contentBorder}
              borderTopLeftRadius='12px'
              borderTopRightRadius='12px'
              pointerEvents='none'
            />
            <Flex
              maxW='720px'
              w='100%'
              justify={metaWrapJustify}
              mb={metaWrapMb}
              direction={metaRowDir}
              fontFamily='Inter,Oxygen,Ubuntu,Cantarell,Fira Sans,Droid Sans,Helvetica Neue,sans-serif'
            >
              <Flex
                w='100%'
                justify={metaPublishJustify}
                color='gray'
                align='center'
                fontSize='.9rem'
              >
                <Text mr='5px'>Published on:</Text>
                <Text mr='10px'>{publishDate.toLocaleDateString()}</Text>
                <Text mr='5px'>by:</Text>
                <Image
                  borderRadius='full'
                  boxSize='40px'
                  src='/img/joe2.jpg'
                  alt={`Avatar of Joe`}
                  mr='5px'
                />
                <Text>Joe</Text>
              </Flex>
              <Flex
                w='100%'
                justify={metaOtherJustify}
                color='gray'
                align='center'
                fontSize='.75rem'
                mt={metaOtherMt}
              >
                {updateDate ? <>
                  <Text mr='5px'>Last updated:</Text>
                  <Text mr='10px'>{updateDate.toLocaleDateString()}</Text>
                  {views ? <>
                    <Text mr='10px'>—</Text>
                    <Text lineHeight='0.5rem' mr='3px'><Icon fontSize='1.2rem' opacity='0.7' as={IoMdEye} /></Text>
                    <Text mr='5px'>Views:</Text>
                    <Text>{views}k</Text>
                  </> : null}
                </> : null}
              </Flex>
            </Flex>
            <Flex maxW='720px' direction='column' align='flex-start'>
              {children}
              <Flex w='100%' justify='center'>
                <Icon color='#4c5e82' fontSize='1.5rem' as={HiOutlineChevronDoubleDown} />
              </Flex>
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
            borderRadius='md'
            border='1px solid #e0e0e0'
          />
        </Flex>
        <Flex mb='50px' maxW='90%' w='600px' direction='column' align='center'>
          <Text fontFamily='Gerogia, serif' fontStyle='italic' mb='60px' fontSize='1.4rem' textAlign='center'>If you want to get notified when similar content is coming out</Text>
          <NewsletterSubscribe />
          <Button onClick={onToggle} mt='50px' leftIcon={<ChatIcon />}>Show Comments</Button>
        </Flex>
        <CommentWrapper>
          <Collapse in={isOpen} animateOpacity className='comment-collapse'>
            <Box
              minW='100%'
            >
              <Box className="commentbox" maxW='900px' w={commentW} m='0 auto 100px auto'/>
            </Box>
          </Collapse>
        </CommentWrapper>
      </Flex>
    </>
  )
}