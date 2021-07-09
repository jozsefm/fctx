import withSession, { SSRHandlerWithSession } from 'lib/session'
import { Flex, Heading, Text, LinkBox, LinkOverlay } from '@chakra-ui/react'
import { TimeIcon } from '@chakra-ui/icons'
import Head from 'components/Head'
import { useContext } from 'react'
import { MobileContext } from 'contexts/MobileProvider'
import useExternalColorModeValue from 'hooks/useExternalColorModeValue'

export const getServerSideProps = withSession(async function (props) {
  const { req, res } = props
  const user = req.session.get('user')

  if (user === undefined) {
    res.setHeader('location', '/')
    res.statusCode = 302
    res.end()
  }
  
  return { props: {} }
  
} as SSRHandlerWithSession)

export default function BookOverview() {
  const { isMobile } = useContext(MobileContext)
  
  return <>
    <Head title='Book Overview • Full Context Development'/>
    <Flex direction='column' justify='flex-start' align='center' h='100%' minH='100vh' mt='60px' bg={useExternalColorModeValue('#f9f9f9', '#444')}>
      <Text textAlign='center' fontSize='1.8rem' lineHeight='1.1' mt='10px' >
        📖
      </Text>
      <Heading
        as='h1'
        size={isMobile ? 'lg' : '3xl'}
        color={useExternalColorModeValue('black', 'white')}
        textAlign='center'
        p={['10px 20px 10px 20px']}
        mb='5px'
      >
        Full Context Sofware Development
      </Heading>
      <Text textTransform='uppercase' fontSize='0.9rem' mb='25px' color='#666' >Table of contents</Text>
      <LinkBox
        as={Flex}
        direction='column'
        w='90%'
        maxW='350px'
        bg={useExternalColorModeValue('white', '#444')}
        borderRadius='10px'
        boxShadow='xl'
        minH='150px'
        p='15px'
      >

          <Flex direction='column' w='100%'>
            <Flex direction='row' justify='space-between' mt='-8px'>
              <Flex>
                <Text fontSize='1.3rem'>💻</Text>
              </Flex>
              <Flex color='#888' mt='4px'>
                <Text fontSize='0.8rem' lineHeight='1.3rem' mr='10px'>Last Updated:</Text> <Text fontSize='0.8rem' lineHeight='1.3rem'>09.07.2021</Text>
              </Flex>
            </Flex>
            <Flex direction='row' justify='space-between'>
              <Flex>
                <LinkOverlay href='/book/chapter-1'>
                  <Text textTransform='uppercase' fontSize='0.85rem' ml='2px'>Chapter 1.</Text>
                </LinkOverlay>
              </Flex>
              <Flex color='#888' mt='4px'>
                <TimeIcon mr='5px' fontSize='0.85rem'/> <Text fontSize='0.8rem' lineHeight='0.8rem'>~ 20 min</Text>
              </Flex>
            </Flex>
            <Text mt='-5px' textTransform='uppercase' fontWeight='bold' fontSize='1.15rem'>Redefine Software</Text>
          </Flex>

        <Text mt='20px' as='span' fontSize='0.8rem' fontWeight='bold'>DESCRIPTION: <Text as='span' fontSize='0.9rem' lineHeight='1rem' fontWeight='400'>The book starts off with asking then answering some of the most fundamental questions about our work. Questions we usually don't even think about,
          yet they shape the way we do software development down to the core. </Text>
        </Text>
      </LinkBox>
    </Flex>
  </>
}