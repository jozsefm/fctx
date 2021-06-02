import Head from '../components/Head'
import { useContext, useEffect, useState } from 'react'
import { UserContext } from 'contexts/UserProvider'
import { Flex, Heading, Text, Icon } from '@chakra-ui/react'
import styled from '@emotion/styled'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBalanceScale, FaMoneyBill, FaStreetView } from 'react-icons/fa'
import { BsClockHistory, BsGraphUp } from 'react-icons/bs'
import { GiStack } from 'react-icons/gi'
import { AiOutlineLaptop } from 'react-icons/ai'
import { IoSpeedometerOutline } from 'react-icons/io5'
import { RiUserFollowLine } from 'react-icons/ri'

const Presence = styled(motion.div)`
  display: flex;
  flex-direction: column;
  height: 200px;
  justify-content: center;
  align-items: center;
  /* background-color: #2edfb6;
  background-color: #64acff;
  background-color: #4d1bff;
  background-color: #ff77255e; */
  background-color: #f2f2f2;
  border: 2px solid #b3b3b387;
  border-radius: 10px;
  margin: 0 25px;
  padding: 10px;
  box-shadow: 0px 0px 8px #75757569;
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
const forThoseMb = ['10px', '30px']
const initAnimationState = {
  0: true,
  1: false,
  2: false,
  3: false,
  4: false,
  5: false,
  6: false,
  7: false,
  8: false,
}

const transitionDurations = [
  { out: 4000, in: 1100 },
  { out: 5000, in: 1100 },
  { out: 4500, in: 1100 },
  { out: 4500, in: 1100 },
  { out: 4500, in: 1100 },
  { out: 4500, in: 1100 },
  { out: 4500, in: 1100 },
  { out: 4500, in: 1100 },
  { out: 4500, in: 1100 },
]

const animationInitial = { x: -200, opacity: 0 }
const animationAnimate = { x: 0, opacity: 1 }
const animationExit = { x: 200, opacity: 0 }
const animationTransition = {
  x: { type: "spring", stiffness: 300, damping: 30 },
  opacity: { duration: 0.2 }
}

export default function Index() {
  const { user } = useContext(UserContext)
  const [ carouselCounter, setCarouselCounter ] = useState(0)
  const [ animationTimoutId, setAnimationTimeoutId ] = useState(0 as any)
  const [ animationState, setAnimationState ] = useState(initAnimationState)
  
  useEffect(() => {
    const currentTimeoutId = setTimeout(() => {
      const next = carouselCounter === 8 ? 0 : carouselCounter + 1

      setAnimationState({
        ...initAnimationState,
        0: false,
        [carouselCounter]: false
      })

      setTimeout(() => {
        setAnimationState({
          ...initAnimationState,
          0: false,
          [next]: true
        } as any)
      }, transitionDurations[carouselCounter].in)

      if (carouselCounter >= 8) {
        setCarouselCounter(0)
      } else {
        setCarouselCounter(carouselCounter + 1)
      }
    }, transitionDurations[carouselCounter].out)

    setAnimationTimeoutId(currentTimeoutId)
    
  }, [carouselCounter])

  return (
    <>
      <Head />
      {!user.loggedIn && (
        <Flex
          h='auto'
          w='100%'
          bg='transparent'
          direction='column'
          align='center'
        >
          <Heading
            maxW='1200px'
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
          <Flex></Flex>
          <Flex h={spacerHeights}></Flex>

          <Text textAlign='center' fontWeight='700' fontSize='1.2rem' color='#000'>Is for</Text>
          <Text textAlign='center' fontWeight='700' fontSize='1.1rem' color='#000' >EVERY PROGRAMMER</Text>
          <Text textAlign='center' fontWeight='700' fontSize='1.2rem' color='#000' mb={forThoseMb}>who wants to</Text>

          <Flex direction='column' maxW='100vw' overflow='hidden' h='240px' justify='center' align='center'>
            <AnimatePresence>{
              animationState['0']
                ? <Presence
                    key='0'
                    initial={animationInitial}
                    animate={animationAnimate}
                    exit={animationExit}
                    transition={animationTransition}
                  >
                    <Icon color='black' as={FaStreetView} fontSize='2rem'/>
                    <Text textAlign='center' fontWeight='700' fontSize='2rem' color='#4ffbc2'>LEAD</Text>
                    <Text as='span' textAlign='center' fontWeight='700' fontSize='1.4rem' color='#000'>successful development projects</Text>
                  </Presence>
                : null
            }</AnimatePresence>
            <AnimatePresence>{
              animationState['1']
                ? <Presence
                    key='1'
                    initial={animationInitial}
                    animate={animationAnimate}
                    exit={animationExit}
                    transition={animationTransition}
                  >
                    <Icon color='black' as={GiStack} fontSize='2rem'/>
                    <Text textAlign='center' fontWeight='700' fontSize='2rem' color='#fb4fe0'>KNOW</Text>
                    <Text as='span' textAlign='center' fontWeight='700' fontSize='1.4rem' color='#000'>how to make optimal tech decisions</Text>
                  </Presence>
                : null
            }</AnimatePresence>
            <AnimatePresence>{
              animationState['2']
                ? <Presence
                    key='2'
                    initial={animationInitial}
                    animate={animationAnimate}
                    exit={animationExit}
                    transition={animationTransition}
                  >
                    <Icon color='black' as={FaMoneyBill} fontSize='2rem'/>
                    <Text textAlign='center' fontWeight='700' fontSize='2rem' color='#fbc04f'>UNDERSTAND</Text>
                    <Text as='span' textAlign='center' fontWeight='700' fontSize='1.4rem' color='#000'>what the heck is business value and how to deliver it</Text>
                  </Presence>
                : null
            }</AnimatePresence>
            <AnimatePresence>{
              animationState['3']
                ? <Presence
                    key='3'
                    initial={animationInitial}
                    animate={animationAnimate}
                    exit={animationExit}
                    transition={animationTransition}
                  >
                    <Icon color='black' as={FaBalanceScale} fontSize='2rem'/>
                    <Text textAlign='center' fontWeight='700' fontSize='2rem' color='#77b6ff'>EVALUATE</Text>
                    <Text as='span' textAlign='center' fontWeight='700' fontSize='1.4rem' color='#000'>the impact of a code change on the financial success of the product</Text>
                  </Presence>
                : null
            }</AnimatePresence>
            <AnimatePresence>{
              animationState['4']
              ? <Presence
                    key='4'
                    initial={animationInitial}
                    animate={animationAnimate}
                    exit={animationExit}
                    transition={animationTransition}
                  >
                    <Icon color='black' as={BsGraphUp} fontSize='2rem'/>
                    <Text textAlign='center' fontWeight='700' fontSize='2rem' color='#ff6c00'>INCREASE</Text>
                    <Text as='span' textAlign='center' fontWeight='700' fontSize='1.4rem' color='#000'>their delivery performance</Text>
                  </Presence>
                : null
              }</AnimatePresence>
            <AnimatePresence>{
              animationState['5']
                ? <Presence
                    key='5'
                    initial={animationInitial}
                    animate={animationAnimate}
                    exit={animationExit}
                    transition={animationTransition}
                  >
                    <Icon color='black' as={BsClockHistory} fontSize='2rem'/>
                    <Text textAlign='center' fontWeight='700' fontSize='2rem' color='#8d40d9'>GAIN</Text>
                    <Text as='span' textAlign='center' fontWeight='700' fontSize='1.4rem' color='#000'>timeless knowledge in the ever changing field of programming</Text>
                  </Presence>
                : null
            }</AnimatePresence>
            <AnimatePresence>{
              animationState['6']
                ? <Presence
                    key='6'
                    initial={animationInitial}
                    animate={animationAnimate}
                    exit={animationExit}
                    transition={animationTransition}
                  >
                    <Icon color='black' as={AiOutlineLaptop} fontSize='2rem'/>
                    <Text textAlign='center' fontWeight='700' fontSize='2rem' color='#40d9d9'>CHANGE</Text>
                    <Text as='span' textAlign='center' fontWeight='700' fontSize='1.4rem' color='#000'>the industry of software engineering for the better</Text>
                  </Presence>
                : null
            }</AnimatePresence>
            <AnimatePresence>{
              animationState['7']
                ? <Presence
                    key='7'
                    initial={animationInitial}
                    animate={animationAnimate}
                    exit={animationExit}
                    transition={animationTransition}
                  >
                    <Icon color='black' as={RiUserFollowLine} fontSize='2rem'/>
                    <Text textAlign='center' fontWeight='700' fontSize='2rem' color='#411be7'>SATISFY</Text>
                    <Text as='span' textAlign='center' fontWeight='700' fontSize='1.4rem' color='#000'>the real needs of their users</Text>
                  </Presence>
                : null
            }</AnimatePresence>
            <AnimatePresence>{
              animationState['8']
                ? <Presence
                    key='8'
                    initial={animationInitial}
                    animate={animationAnimate}
                    exit={animationExit}
                    transition={animationTransition}
                  >
                    <Icon color='black' as={IoSpeedometerOutline} fontSize='2rem'/>
                    <Text textAlign='center' fontWeight='700' fontSize='2rem' color='#45d940'>OPTIMIZE</Text>
                    <Text as='span' textAlign='center' fontWeight='700' fontSize='1.4rem' color='#000'>the performance of the development process</Text>
                  </Presence>
                : null
            }</AnimatePresence>
          </Flex>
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