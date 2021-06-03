import Head from '../components/Head'
import { Ref, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { UserContext } from 'contexts/UserProvider'
import { Flex, Heading, Text, Icon } from '@chakra-ui/react'
import styled from '@emotion/styled'
import { motion, AnimatePresence, useViewportScroll, useTransform } from 'framer-motion'
import { FaBalanceScale, FaMoneyBill, FaStreetView } from 'react-icons/fa'
import { BsClockHistory, BsGraphUp } from 'react-icons/bs'
import { GiStack } from 'react-icons/gi'
import { AiOutlineLaptop } from 'react-icons/ai'
import { IoSpeedometerOutline } from 'react-icons/io5'
import { RiUserFollowLine } from 'react-icons/ri'
import Image from 'next/image'
import { ScrollIndicator } from 'components/ScrollIndicator'

const ImgWrapper = styled.div`
  display: flex;
  width: 280px;
  height: 200px;
`

const AnimatedText = styled(Text)`
  @keyframes textChange {
    0%{
      content: 'All Programmers';
    }

    15%{
      content: 'Freelancers';
    }

    30%{
      content: 'CTOs';
    }

    45%{
      content: 'System Architects';
    }

    60%{
      content: 'Entrepreneurs';
    }

    75%{
      content: 'IT Managers';
    }
  }

  &:after {
    content: 'All Programmers';
    display: block;
    text-align: center;
    font-weight: 700;
    font-size: 1.9rem;
    line-height: 3rem;
    font-family: Courier New;
    color: #4b90eacf;
    animation: textChange infinite 13s linear 2s;
  }
`

const Presence: any = styled(motion.div)`
  display: flex;
  flex-direction: column;
  height: 200px;
  justify-content: center;
  align-items: center;
  background-color: ${({ bgc }: any) => bgc};
  padding: 10px;
  width: 100%;
`

const animationInitial = { x: -200, opacity: 0 }
const animationAnimate = { x: 0, opacity: 1 }
const animationExit = { x: 200, opacity: 0 }
const animationTransition = {
  x: { type: 'spring', stiffness: 300, damping: 30 },
  opacity: { duration: 0.2 }
}

const fontSizes = ['3rem', '2.8rem', '65px', '80px']
const headingTextStyles = {
  ['-webkit-background-clip']: 'text',
  ['background-clip']: 'text',
  ['-webkit-box-decoration-break']: 'clone',
  ['box-decoration-break']: 'clone',
  ['-webkit-text-fill-color']: 'transparent',
}
const headingMts = {base: null, lg: '25px'}
const spacerHeights = ['200px', '200px', '200px']
const spacerMts = ['0', '30px', '30px']
const forThoseMt = ['40px', '30px', '50px']
const forThoseMb = ['50px', '30px']
const opacityRange: any = [0, 1]
const yOpacityRange = [350, 0];

export default function Index() {
  const { user } = useContext(UserContext)
  const { scrollY } = useViewportScroll();

  const opacity = useTransform(
    scrollY,
    yOpacityRange,
    opacityRange
  ) 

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
          <Flex h={spacerHeights} mt={spacerMts} justify='center' align='center' zIndex='1'>
            <ImgWrapper>
              <Image priority src='/blogging.svg' width={280} height={200} alt='Image of software code displayed on a monitor'/>
            </ImgWrapper>
          </Flex>

          <AnimatedText textAlign='center' fontWeight='700' fontSize='1.4rem' color='#000' mt={forThoseMt}  lineHeight='2rem'>Is a new system for</AnimatedText>
          <Text textAlign='center' fontWeight='700' fontSize='1.4rem' color='#000' mb={forThoseMb} lineHeight='1.4rem'>who want to ...</Text>
          <ScrollIndicator style={{ opacity }}/>

          <Flex direction='column' maxW='100vw' overflow='hidden' justify='center' align='center' mt='10vh'>
            <AnimatePresence>{
              <Presence
                key='0'
                initial={animationInitial}
                animate={animationAnimate}
                exit={animationExit}
                transition={animationTransition}
                bgc='#4d1bff'
              >
                <Icon color='white' as={FaStreetView} fontSize='2rem'/>
                <Text textAlign='center' fontWeight='700' fontSize='2rem' color='#4ffbc2'>LEAD</Text>
                <Text as='span' textAlign='center' fontWeight='700' fontSize='1.4rem' color='#fff'>successful development projects</Text>
              </Presence>
            }</AnimatePresence>
            <AnimatePresence>{
              <Presence
                key='1'
                initial={animationInitial}
                animate={animationAnimate}
                exit={animationExit}
                transition={animationTransition}
                bgc='#2edfb6'
              >
                <Icon color='black' as={GiStack} fontSize='2rem'/>
                <Text textAlign='center' fontWeight='700' fontSize='2rem' color='#fb4fe0'>KNOW</Text>
                <Text as='span' textAlign='center' fontWeight='700' fontSize='1.4rem' color='#000'>how to make optimal tech decisions</Text>
              </Presence>
            }</AnimatePresence>
            <AnimatePresence>{
              <Presence
                key='2'
                initial={animationInitial}
                animate={animationAnimate}
                exit={animationExit}
                transition={animationTransition}
                bgc='#64acff'
              >
                <Icon color='black' as={FaMoneyBill} fontSize='2rem'/>
                <Text textAlign='center' fontWeight='700' fontSize='2rem' color='#fbc04f'>UNDERSTAND</Text>
                <Text as='span' textAlign='center' fontWeight='700' fontSize='1.4rem' color='#000'>what the heck is business value and how to deliver it</Text>
              </Presence>
            }</AnimatePresence>
            <AnimatePresence>{
              <Presence
                key='3'
                initial={animationInitial}
                animate={animationAnimate}
                exit={animationExit}
                transition={animationTransition}
                bgc='#ff77255e'
              >
                <Icon color='black' as={FaBalanceScale} fontSize='2rem'/>
                <Text textAlign='center' fontWeight='700' fontSize='2rem' color='#77b6ff'>EVALUATE</Text>
                <Text as='span' textAlign='center' fontWeight='700' fontSize='1.4rem' color='#000'>the impact of a code change on the financial success of the product</Text>
              </Presence>
            }</AnimatePresence>
            <AnimatePresence>{
               <Presence
                  key='4'
                  initial={animationInitial}
                  animate={animationAnimate}
                  exit={animationExit}
                  transition={animationTransition}
                  bgc='#f2f2f2'
                >
                  <Icon color='black' as={BsGraphUp} fontSize='2rem'/>
                  <Text textAlign='center' fontWeight='700' fontSize='2rem' color='#ff6c00'>INCREASE</Text>
                  <Text as='span' textAlign='center' fontWeight='700' fontSize='1.4rem' color='#000'>their delivery performance</Text>
                </Presence>
              }</AnimatePresence>
            <AnimatePresence>{
              <Presence
                key='5'
                initial={animationInitial}
                animate={animationAnimate}
                exit={animationExit}
                transition={animationTransition}
              >
                <Icon color='black' as={BsClockHistory} fontSize='2rem'/>
                <Text textAlign='center' fontWeight='700' fontSize='2rem' color='#8d40d9'>GAIN</Text>
                <Text as='span' textAlign='center' fontWeight='700' fontSize='1.4rem' color='#000'>something that is timeless on the ever changing field of programming</Text>
              </Presence>
            }</AnimatePresence>
            <AnimatePresence>{
              <Presence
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
            }</AnimatePresence>
            <AnimatePresence>{
              <Presence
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
            }</AnimatePresence>
            <AnimatePresence>{
              <Presence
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