import Head from '../components/Head'
import { useCallback, useContext, useEffect, useState } from 'react'
import { UserContext } from 'contexts/UserProvider'
import { Flex, Heading, List, ListIcon, ListItem, Text, useBreakpointValue } from '@chakra-ui/react'
import styled from '@emotion/styled'
import { motion, useViewportScroll, useTransform, AnimatePresence } from 'framer-motion'
import { FaBalanceScale, FaMoneyBill, FaStreetView } from 'react-icons/fa'
import { BsClockHistory, BsGraphUp } from 'react-icons/bs'
import { GiStack } from 'react-icons/gi'
import { AiOutlineLaptop } from 'react-icons/ai'
import { IoSpeedometerOutline } from 'react-icons/io5'
import Image from 'next/image'
import { ScrollIndicator } from 'components/ScrollIndicator'
import { FeatureBox } from 'components/FeatureBox'
import { closeExplanationActiveStyles, carouselControlHoverStyles } from 'elements/Button'
import { IoMdArrowDropleft, IoMdArrowDropright } from 'react-icons/io'
import { MdCheckCircle } from 'react-icons/md'

const AnimatedText = styled(Text)`
  @keyframes textChange {
    0%{
      content: 'Programmers';
    }

    25%{
      content: 'CTOs';
    }

    40%{
      content: 'Software Architects';
    }

    55%{
      content: 'Entrepreneurs';
    }

    70%{
      content: 'IT Managers';
    }

    85%{
      content: 'Freelancers';
    }
  }

  &:after {
    content: 'Programmers';
    display: block;
    text-align: center;
    font-weight: 500;
    font-size: 1.9rem;
    line-height: 3rem;
    font-family: Rubik, Helvetica Neue, Helvetica, Arial, sans-serif;
    color: #4b90eacf;
    animation: textChange infinite 13s linear 2s;
  }
`

const CarouselSection = styled(Flex)`
  overflow: hidden;
`

const MotionDiv = styled(motion.div)`
  min-width: 100%;
  min-height: 90vh;
`

const fontSizes = ['2.85rem', '2.8rem', '65px', '80px']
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
const yOpacityRange = [200, 0]
const featuresW = ['100%']
const headerImgW = { base: 280, sm: 280 * 1.15, md: 280 * 1.25 }
const headerImgH = { base: 200, sm: 200 * 1.15, md: 200 * 1.25 }
const carouselSecondaryW = ['280px']

const carouselVariants = {
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      x: {
        type: 'tween',
        ease: 'easeIn',
        duration: 0.3,
        delay: 0.5,
      },
      default: {
        duration: 0.3,
        delay: 0.5,
      },
    }
  },
  hidden: {
    x: 400,
    opacity: 0,
    
  },
  leave: {
    x: -400,
    opacity: 0,
    transition: {
      x: {
        type: 'tween',
        ease: 'easeOut',
        duration: 0.2
      },
      default: {
        duration: 0.2
      },
    }
  }
}
const maxCarousel = 1

export default function Index() {
  const [windowHeight, setWindowHeight] = useState(0)
  const [ activeCarousel, setActiveCarousel ] = useState(0)
  const { user } = useContext(UserContext)
  const { scrollY } = useViewportScroll()
  const w = useBreakpointValue(headerImgW)
  const h = useBreakpointValue(headerImgH)

  useEffect(() => {
    const setValues = () => {
      setWindowHeight(window.innerHeight)
    }

    setValues()
    document.addEventListener('load', setValues)
    window.addEventListener('resize', setValues)

    return () => {
      document.removeEventListener('load', setValues)
      window.removeEventListener('resize', setValues)
    }
  }, [])

  const opacity = useTransform(
    scrollY,
    yOpacityRange,
    opacityRange
  )
  
  const nextCarousel = useCallback(() => {
    setActiveCarousel(activeCarousel === maxCarousel ? 0 : activeCarousel + 1 )
  }, [activeCarousel])
  
  const prevCarousel = useCallback(() => {
    setActiveCarousel(activeCarousel === 0 ? maxCarousel : activeCarousel - 1 )
  }, [activeCarousel])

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
            fontFamily='Inter, sans-serif'
            fontSize={fontSizes}
            fontWeight='700'
            textDecoration='none'
            bg='linear-gradient(-70deg,#a2facf,#64acff)'
            bgClip='text'
            {...(headingTextStyles)}
          >
            Full Context Software Development
          </Heading>
          <Flex h={spacerHeights} mt={spacerMts} justify='center' align='center' zIndex='1'>
            <Flex w={w} h={h} >
              <Image priority src='/blogging.svg' width={w || 1} height={h || 1} alt='Image of software code displayed on a monitor'/>
            </Flex>
          </Flex>

          <AnimatedText textAlign='center' fontWeight='700' fontSize='1.5rem' color='#000' mt={forThoseMt}  lineHeight='2rem'>Is a new system for</AnimatedText>
          <Text textAlign='center' fontWeight='700' fontSize='1.5rem' color='#000' mb={forThoseMb} lineHeight='1.4rem'>who want to ...</Text>
          <ScrollIndicator style={{ opacity }}/>

          <Flex direction='column' w={featuresW} overflow='hidden' justify='center' align='center' m='12vh 0 2vh 0' p='75px 0 55px 0' bg='#484848' transform='skewY(-11deg)'>
            <FeatureBox
              windowHeight={windowHeight}
              hc='#4ffbc2'
              heading='LEAD'
              hts='1px 1px 3px #000'
              icon={FaStreetView}
              scrollY={scrollY}
              tc='#fff'
              ic='#fff'
              bg='#0d0d0d'
              bs='0 20px 25px -5px rgb(0, 0, 0),0 10px 10px -5px rgb(100, 100, 100)'
              text='Successful development projects'
              maxW='375px'
            />
            <FeatureBox
              windowHeight={windowHeight}
              hc='#fb4fe0'
              heading='KNOW'
              hts={null}
              icon={GiStack}
              scrollY={scrollY}
              tc='#fff'
              ic='#fff'
              bg='#0d0d0d'
              bs='0 20px 25px -5px rgb(0, 0, 0),0 10px 10px -5px rgb(100, 100, 100)'
              text='How to make optimal tech decisions'                
            />
            <FeatureBox
              windowHeight={windowHeight}
              hc='#fbc04f'
              heading='UNDERSTAND'
              hts={null}
              icon={FaMoneyBill}
              scrollY={scrollY}
              tc='#000'
              ic='#000'
              bg='white'
              bs='0 20px 25px -5px rgb(0, 0, 0),0 10px 10px -5px rgb(100, 100, 100)'
              text="What the heck is business value and how to deliver it"                
            />
            <FeatureBox 
              windowHeight={windowHeight}
              hc='#e662f9'
              heading='EVALUATE'
              hts={null}
              icon={FaBalanceScale}
              scrollY={scrollY}
              tc='#000'
              ic='#000'
              bg='white'
              bs='0 20px 25px -5px rgb(0, 0, 0),0 10px 10px -5px rgb(100, 100, 100)'
              text='The impact of a code change on the financial results of the product'                
            />
            <FeatureBox
              windowHeight={windowHeight}
              hc='#45d940'
              heading='OPTIMIZE'
              hts='1px 1px 3px #000'
              icon={IoSpeedometerOutline}
              scrollY={scrollY}
              tc='#fff'
              ic='#fff'
              bg='#0d0d0d'
              bs='0 20px 25px -5px rgb(0, 0, 0),0 10px 10px -5px rgb(100, 100, 100)'
              text='The performance of the development process'                
            />
            <FeatureBox
              windowHeight={windowHeight}
              hc='#ff6c00'
              heading='GAIN'
              hts='1px 1px 3px #000'
              icon={BsClockHistory}
              scrollY={scrollY}
              tc='#fff'
              ic='#fff'
              bg='#0d0d0d'
              bs='0 20px 25px -5px rgb(0, 0, 0),0 10px 10px -5px rgb(100, 100, 100)'
              text='Timeless and technology independent professional knowledge'                
            />
            <FeatureBox
              windowHeight={windowHeight}
              hc='#411be7'
              heading='LEVEL UP'
              hts={null}
              icon={BsGraphUp}
              scrollY={scrollY}
              tc='#000'
              ic='#000'
              bg='white'
              bs='0 20px 25px -5px rgb(0, 0, 0),0 10px 10px -5px rgb(100, 100, 100)'
              text='To the next stage of their IT career'               
            />
            <FeatureBox
              windowHeight={windowHeight}
              hc='#40d9d9'
              heading='CHANGE'
              hts={null}
              icon={AiOutlineLaptop}
              scrollY={scrollY}
              tc='#000'
              ic='#000'
              bg='white'
              bs='0 20px 25px -5px rgb(0, 0, 0),0 10px 10px -5px rgb(100, 100, 100)'
              text='The industry of software engineering for the better'                
            />
            <Text
              fontSize='2.25rem'
              fontWeight='700'
              fontFamily='Inter,sans-serif'
              color='#fff'
              textShadow='2px 2px 4px black'
              transform='skewY(11deg)'
              mt='30px'
            >It helps you to
            </Text>
          </Flex>
          <CarouselSection
            direction='column'
            mb='150px'
            backgroundColor='#353535'
            paddingTop='20vh'
            position='relative'
            top='-20vh'
            zIndex='-1'
            minH='90vh'
            w='100%'
            pointerEvents='auto'
          >
            <Flex
              as='button'
              onClick={nextCarousel}
              backgroundColor='#FFFFFF24'
              h='40px'
              w='40px'
              borderRadius='50%'
              justifyContent='center'
              alignItems='center'
              color='rgb(234, 234, 234)'
              _hover={carouselControlHoverStyles}
              _active={closeExplanationActiveStyles}
              _focus={closeExplanationActiveStyles}
              pos='absolute'
              right='10px'
              top='calc(50% + 50px)'
            >
              <IoMdArrowDropright fontSize='1.2em'/>
            </Flex>
            <Flex
              as='button'
              onClick={prevCarousel}
              backgroundColor='#FFFFFF24'
              h='40px'
              w='40px'
              borderRadius='50%'
              justifyContent='center'
              alignItems='center'
              color='rgb(234, 234, 234)'
              _hover={carouselControlHoverStyles}
              _active={closeExplanationActiveStyles}
              _focus={closeExplanationActiveStyles}
              pos='absolute'
              left='10px'
              top='calc(50% + 50px)'
            >
              <IoMdArrowDropleft fontSize='1.2em'/>
            </Flex>
            <Flex w='100%' h='100%'>
              <AnimatePresence exitBeforeEnter>
                {activeCarousel === 0 ? <CarouselItem animKey='0'>
                  <Flex w='auto' m='0 auto' direction='column' align='flex-start'>
                    <Text
                      fontSize='2.2rem'
                      fontWeight='700'
                      fontFamily='Inter,sans-serif'
                      letterSpacing='0.02rem'
                      mt='55px'
                      p='0 15px'
                      textAlign='start'
                      color='#64acff'
                    >
                      Fully understand
                    </Text>
                    <Text
                      fontSize='1.85rem'
                      fontWeight='700'
                      fontFamily='Inter,sans-serif'
                      letterSpacing='0.02rem'
                      color='white'
                      p='0 15px'
                      textAlign='start'
                      w={carouselSecondaryW}
                    >
                      how developer decisions affect
                    </Text>
                  </Flex>
                  <List
                    fontSize='1.2rem'
                    fontWeight='400'
                    fontFamily='Inter,sans-serif'
                    color='white'
                    mt='60px'
                    w={carouselSecondaryW}
                    spacing={2.5}
                    textAlign='start'
                    pl='20px'
                  >
                    <ListItem><ListIcon as={MdCheckCircle} color="#64acff" />User satisfaction</ListItem>
                    <ListItem><ListIcon as={MdCheckCircle} color="#64acff" />Delivery performance</ListItem>
                    <ListItem><ListIcon as={MdCheckCircle} color="#64acff" />Financial success</ListItem>
                  </List>
                  <Text
                    fontSize='1.5rem'
                    fontWeight='200'
                    fontFamily='Inter,sans-serif'
                    color='white'
                    mt='60px'
                    mb='60px'
                    w={carouselSecondaryW}
                    textAlign='start'
                  >
                    So you can make <Text
                      as='span'
                      color='white'
                      textDecoration='underline'
                    >rock solid</Text> technical choices big and small
                  </Text>
                </CarouselItem> : null}
              </AnimatePresence>
              <AnimatePresence exitBeforeEnter>
                {activeCarousel === 1 ? <CarouselItem animKey='1'>
                  <Flex w='auto' m='0 auto' direction='column' align='flex-start'>
                    <Text
                      fontSize='2.2rem'
                      fontWeight='700'
                      fontFamily='Inter,sans-serif'
                      letterSpacing='0.02rem'
                      mt='55px'
                      p='0 15px'
                      textAlign='start'
                      color='#64acff'
                    >
                      Develop a unique mentality
                    </Text>
                    <Text
                      fontSize='1.85rem'
                      fontWeight='700'
                      fontFamily='Inter,sans-serif'
                      letterSpacing='0.02rem'
                      color='white'
                      p='0 15px'
                      textAlign='start'
                      w={carouselSecondaryW}
                    >
                      about software development
                    </Text>
                  </Flex>
                  <List
                    fontSize='1.2rem'
                    fontWeight='400'
                    fontFamily='Inter,sans-serif'
                    color='white'
                    mt='60px'
                    w={carouselSecondaryW}
                    spacing={2.5}
                    textAlign='start'
                    pl='20px'
                  >
                    <ListItem><ListIcon as={MdCheckCircle} color="#64acff" />Senior 100X developers</ListItem>
                    <ListItem><ListIcon as={MdCheckCircle} color="#64acff" />Unformulated yet known</ListItem>
                    <ListItem><ListIcon as={MdCheckCircle} color="#64acff" />Leads to optimal results</ListItem>
                  </List>
                  <Text
                    fontSize='1.5rem'
                    fontWeight='200'
                    fontFamily='Inter,sans-serif'
                    color='white'
                    mt='60px'
                    mb='60px'
                    w={carouselSecondaryW}
                    textAlign='start'
                  >
                    So you can make <Text
                      as='span'
                      color='white'
                      textDecoration='underline'
                    >rock solid</Text> technical choices big and small
                  </Text>
                </CarouselItem> : null}
              </AnimatePresence>
            </Flex>
            <Flex w='100%' h='20px' align='center' justify='center' mb='40px'>
              <Flex as='button' w='25px' h='10px' borderRadius='5px' bg={activeCarousel === 0 ? '#000' : '#FFFFFF24'} mr='10px'/>
              <Flex as='button' w='25px' h='10px' borderRadius='5px' bg={activeCarousel === 1 ? '#000' : '#FFFFFF24'}/>
            </Flex>
          </CarouselSection>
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
            fontFamily='Inter,sans-serif'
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

function CarouselItem({ children, animKey }) {
  return <MotionDiv
    key={animKey}
    variants={{...carouselVariants}}
    initial='hidden'           
    animate='visible'
    exit='leave'
  >
    <Flex direction='column' align='center' w='100%' h='100%'>
      {children}
    </Flex>
  </MotionDiv>
}