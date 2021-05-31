import Head from '../components/Head'
import { useContext, useEffect, useState } from 'react'
import { UserContext } from 'contexts/UserProvider'
import { Flex, Heading, Text } from '@chakra-ui/react'
import styled from '@emotion/styled'
import Fade from 'react-reveal/Fade'

const Transitions = styled(Flex)`
  div.react-reveal {
    position: absolute;
    left:0;
    right: 0;
  }
`

const fontSizes = ['3rem', '2.8rem', '65px', '80px']
const headingTextStyles = {
  ['-webkit-background-clip']: 'text',
  ['background-clip']: 'text',
  ['-webkit-box-decoration-break']: 'clone',
  ['box-decoration-break']: 'clone',
  ['-webkit-text-fill-color']: 'transparent',
}
const headingMts = {base: null, lg: '25px'}
const spacerHeights = ['110px', '125px', '175px']
const forThoseMb = ['30px', '30px']
const initAnimationState = {
  1: true,
  2: false,
  3: false,
  4: false,
  5: false,
  6: false,
  7: false,
  8: false,
  9: false,
}

export default function Index() {
  const { user } = useContext(UserContext)
  const [animationState, setAnimationState] = useState(initAnimationState)
  
  useEffect(() => {
    let counter = 1
    const setTimer = () => setTimeout(() => {
      const next = counter === 9 ? 1 : counter + 1
      setAnimationState({
        ...initAnimationState,
        1: false,
        [counter]: false
      })

      setTimeout(() => {
        setAnimationState({
          ...initAnimationState,
          1: false,
          [next]: true
        } as any)
      }, 1000)

      if (counter >= 9) {
        counter = 1
      } else {
        counter++
      }

    setTimer()
    }, 3000)

    setTimer()
  }, [])

  return (
    <>
      <Head />
      {!user.loggedIn && (
        <Flex
          h='auto'
          w='100%'
          bg='transparent'
          direction='column'
        >
          <Heading
            as='h1'
            mt={headingMts}
            color='transparent'
            textAlign='center'
            letterSpacing='1px'
            fontFamily='Poppins, sans-serif'
            fontSize={fontSizes}
            fontWeight='bold'
            textDecoration='none'
            bg='linear-gradient(-70deg,#a2facf,#64acff)'
            bgClip='text'
            {...(headingTextStyles)}
          >
            Full Context Software Development
          </Heading>
          <Flex h={spacerHeights}></Flex>
          <Text textAlign='center' fontWeight='700' fontSize='1.2rem' color='rgb(53, 61, 77)' mb={forThoseMb}>For anyone who wants to</Text>
          <Transitions direction='column' maxW='100vw'>
            <Fade top opposite when={animationState['1']}>
              <Flex direction='column' h='150px' justify='center'>
                <Text textAlign='center' fontWeight='700' fontSize='2rem' color='#4ffbc2'>LEAD</Text>
                <Text as='span' textAlign='center' fontWeight='700' fontSize='1.4rem' color='#555' p='0 15px'>successful development projects</Text>
              </Flex>
            </Fade>
            <Fade top opposite when={animationState['2']}>
              <Flex direction='column' h='150px' justify='center'>
                <Text textAlign='center' fontWeight='700' fontSize='2rem' color='#77b6ff'>EVALUATE</Text>
                <Text as='span' textAlign='center' fontWeight='700' fontSize='1.4rem' color='#555' p='0 15px'>the impact of a code change on the financial success of the product</Text>
              </Flex>
            </Fade>
            <Fade top opposite when={animationState['3']}>
              <Flex direction='column' h='150px' justify='center'>
                <Text textAlign='center' fontWeight='700' fontSize='2rem' color='#fb4fe0'>KNOW</Text>
                <Text as='span' textAlign='center' fontWeight='700' fontSize='1.4rem' color='#555' p='0 15px'>how to make optimal tech decisions</Text>
              </Flex>
            </Fade>
            <Fade top opposite when={animationState['4']}>
              <Flex direction='column' h='150px' justify='center'>
                <Text textAlign='center' fontWeight='700' fontSize='2rem' color='#fbc04f'>UNDERSTAND</Text>
                <Text as='span' textAlign='center' fontWeight='700' fontSize='1.4rem' color='#555' p='0 15px'>what the heck is business value and how to deliver it</Text>
              </Flex>
            </Fade>
            <Fade top opposite when={animationState['5']}>
              <Flex direction='column' h='150px' justify='center'>
                <Text textAlign='center' fontWeight='700' fontSize='2rem' color='#8d40d9'>GAIN</Text>
                <Text as='span' textAlign='center' fontWeight='700' fontSize='1.4rem' color='#555' p='0 15px'>timeless knowledge in the ever changing field of programming</Text>
              </Flex>
            </Fade>
            <Fade top opposite when={animationState['6']}>
              <Flex direction='column' h='150px' justify='center'>
                <Text textAlign='center' fontWeight='700' fontSize='2rem' color='#ff6c00'>INCREASE</Text>
                <Text as='span' textAlign='center' fontWeight='700' fontSize='1.4rem' color='#555' p='0 15px'>their delivery performance as sofware developers</Text>
              </Flex>
            </Fade>
            <Fade top opposite when={animationState['7']}>
              <Flex direction='column' h='150px' justify='center'>
                <Text textAlign='center' fontWeight='700' fontSize='2rem' color='#40d9d9'>CHANGE</Text>
                <Text as='span' textAlign='center' fontWeight='700' fontSize='1.4rem' color='#555' p='0 15px'>the industry of software engineering for the better</Text>
              </Flex>
            </Fade>
            <Fade top opposite when={animationState['8']}>
              <Flex direction='column' h='150px' justify='center'>
                <Text textAlign='center' fontWeight='700' fontSize='2rem' color='#411be7'>SATISFY</Text>
                <Text as='span' textAlign='center' fontWeight='700' fontSize='1.4rem' color='#555' p='0 15px'>the real needs of their users</Text>
              </Flex>
            </Fade>
            <Fade top opposite when={animationState['9']}>
              <Flex direction='column' h='150px' justify='center'>
                <Text textAlign='center' fontWeight='700' fontSize='2rem' color='#45d940'>OPTIMIZE</Text>
                <Text as='span' textAlign='center' fontWeight='700' fontSize='1.4rem' color='#555' p='0 15px'>the performance of the development process</Text>
              </Flex>
            </Fade>
          </Transitions>
        </Flex>
      )}
      {user.loggedIn && (
        <Flex
          h='calc(100vh - 146px)'
          w='100%'
          bg='transparent'
          justify='center'
        >
          <Heading
            as='h1'
            color='transparent'
            textAlign='center'
            letterSpacing='1px'
            fontFamily='Poppins, sans-serif'
            fontSize={fontSizes}
            fontWeight='bold'
            textDecoration='none'
            bg='linear-gradient(-70deg,#a2facf,#64acff)'
            bgClip='text'
            {...(headingTextStyles)}
          >Welcome Inside Developer</Heading>
        </Flex>
      )}
    </>
  )
}