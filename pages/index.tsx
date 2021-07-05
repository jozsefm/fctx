import { FunctionComponent, Ref, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { Flex, Heading, List, ListIcon, ListItem, Text, Button, Icon, useColorModeValue, Box, Center, Stack, Divider } from '@chakra-ui/react'
import { CheckIcon, ExternalLinkIcon } from '@chakra-ui/icons'
import styled from '@emotion/styled'
import { motion, useViewportScroll, useTransform, MotionStyle, MotionValue, AnimationOptions, useMotionValue } from 'framer-motion'
import { CgPlayButtonO } from 'react-icons/cg'
import { MdCheckCircle } from 'react-icons/md'
import Image from 'next/image'
import Head from 'components/Head'
import { UserContext } from 'contexts/UserProvider'
import { FaBalanceScale, FaMoneyBill, FaStreetView } from 'react-icons/fa'
import { GiStack } from 'react-icons/gi'
import { IoSpeedometerOutline } from 'react-icons/io5'
import { ScrollIndicator } from 'components/ScrollIndicator'
import { FeatureBox } from 'components/FeatureBox'
import { closeExplanationActiveStyles, carouselControlHoverStyles } from 'elements/Button'
import { IoMdArrowDropleft, IoMdArrowDropright } from 'react-icons/io'
import { RevealBox } from 'components/RevealBox'
import { IntersectionObserver } from 'contexts/IntersectionProvider'
import { BackgroundContext } from 'contexts/BackgroundProvider'

const AnimatedText = styled(Text)`
  @keyframes textChange {
    0%{
      content: 'Programmers';
    }

    25%{
      content: 'CTOs';
    }

    40%{
      content: 'Software Engineers';
    }

    55%{
      content: 'Entrepreneurs';
    }

    70%{
      content: 'Software Architects';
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

const fontSizes = ['2.7rem', '2.9rem', '65px', '80px']
const headingLh = ['2.8rem', '3.1rem', '68px', '83px']
const headingTextStyles = {
  ['-webkit-background-clip']: 'text',
  ['background-clip']: 'text',
  ['-webkit-box-decoration-break']: 'clone',
  ['box-decoration-break']: 'clone',
  ['-webkit-text-fill-color']: 'transparent',
}
const headingMts = {base: null, lg: '25px'}
const spacerHeights = ['100px', '200px', '200px']
const spacerMts = ['0', '30px', '30px']
const forThoseMt = ['40px', '30px', '50px']
const callToActionMb = ['350px', '30px']
const opacityRange: any = [0, 1]
const yOpacityRange = [200, 0]
const featuresW = ['100%']

const carouselSecondaryW = ['305px']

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

const maxCarousel = 2

const carouselWrapMaxW = ['345px']
const carouselWrapPaddingL = ['20px']
const carouselMinH = ['600px']

export default function Index() {
  const [windowHeight, setWindowHeight] = useState(0)
  const [ activeCarousel, setActiveCarousel ] = useState(0)
  const { user } = useContext(UserContext)
  const { scrollY } = useViewportScroll()
  const { setBgView } = useContext(BackgroundContext)

  useEffect(() => {
    setBgView('index')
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

  const CarouselOne = useMemo(() => {
    return () => <IntersectionObserver key='c1'>
      <RevealBox delayOrder={0}>
        <Flex direction='column' maxW={carouselWrapMaxW} pl={carouselWrapPaddingL} m='0 auto'>
          <Flex direction='column' align='flex-start'>
            <Text
              fontSize='2.4rem'
              fontWeight='700'
              fontFamily='Inter,sans-serif'
              letterSpacing='0.02rem'
              mt='55px'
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
            pl='40px'
          >
            <ListItem><ListIcon as={MdCheckCircle} color='#64acff' />User satisfaction</ListItem>
            <ListItem><ListIcon as={MdCheckCircle} color='#64acff' />Delivery performance</ListItem>
            <ListItem><ListIcon as={MdCheckCircle} color='#64acff' />Financial success</ListItem>
          </List>
          <Text
            fontSize='1.5rem'
            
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
        </Flex>
      </RevealBox>
    </IntersectionObserver>
  }, [carouselSecondaryW, carouselWrapMaxW, carouselWrapPaddingL])

  const CarouselTwo = useMemo(() => {
    return () => <IntersectionObserver key='c2'>
      <RevealBox delayOrder={1}>
        <Flex direction='column' maxW={carouselWrapMaxW} pl={carouselWrapPaddingL} m='0 auto'>
          <Flex direction='column' align='flex-start'>
            <Text
              fontSize='2.4rem'
              fontWeight='700'
              fontFamily='Inter,sans-serif'
              letterSpacing='0.02rem'
              mt='55px'
              textAlign='start'
              color='#8b6bff'
            >
              Gain a unique
            </Text>
            <Text
              fontSize='1.85rem'
              fontWeight='700'
              fontFamily='Inter,sans-serif'
              letterSpacing='0.02rem'
              color='white'
              textAlign='start'
              w={carouselSecondaryW}
            >
              perspective on development that's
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
            pl='15px'
          >
            <ListItem><ListIcon as={MdCheckCircle} color='#8b6bff' />The own of the best seniors</ListItem>
            <ListItem><ListIcon as={MdCheckCircle} color='#8b6bff' />Never been formalized</ListItem>
            <ListItem><ListIcon as={MdCheckCircle} color='#8b6bff' />A key to career progress</ListItem>
          </List>
          <Text
            fontSize='1.5rem'
            fontWeight='400'
            fontFamily='Inter,sans-serif'
            color='white'
            mt='60px'
            mb='60px'
            w={carouselSecondaryW}
            textAlign='start'
          >
            So you can deliver <Text
              as='span'
              color='white'
              textDecoration='underline'
            >better solutions</Text> to the real business problems.
          </Text>
        </Flex>
      </RevealBox>
    </IntersectionObserver>
  }, [carouselSecondaryW, carouselWrapMaxW, carouselWrapPaddingL])

  const CarouselThree = useMemo(() => {
    return () => <IntersectionObserver key='c3'>
      <RevealBox delayOrder={1}>
        <Flex direction='column' maxW={carouselWrapMaxW} pl={carouselWrapPaddingL} m='0 auto'>
          <Flex direction='column' align='flex-start'>
            <Text
              fontSize='2.2rem'
              fontWeight='700'
              fontFamily='Inter,sans-serif'
              letterSpacing='0.02rem'
              mt='55px'
              textAlign='start'
              color='#45d940'
            >
              Learn the timeless
            </Text>
            <Text
              fontSize='1.85rem'
              fontWeight='700'
              fontFamily='Inter,sans-serif'
              letterSpacing='0.02rem'
              color='white'
              textAlign='start'
              w={carouselSecondaryW}
            >
              and technology independent aspects of the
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
            pl='35px'
          >
            <ListItem><ListIcon as={MdCheckCircle} color='#45d940' />Development process</ListItem>
            <ListItem><ListIcon as={MdCheckCircle} color='#45d940' />Programming tools</ListItem>
            <ListItem><ListIcon as={MdCheckCircle} color='#45d940' />Business environment</ListItem>
          </List>
          <Text
            fontSize='1.5rem'
            fontWeight='400'
            fontFamily='Inter,sans-serif'
            color='white'
            mt='60px'
            mb='60px'
            w={carouselSecondaryW}
            textAlign='start'
          >
            So you can become <Text
              as='span'
              color='white'
              textDecoration='underline'
            >more productive</Text> regardless the tools you use
          </Text>
        </Flex>
      </RevealBox>
    </IntersectionObserver>
  }, [carouselSecondaryW, carouselWrapMaxW, carouselWrapPaddingL])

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
          fontFamily='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Oxygen,Ubuntu,Cantarell,Fira Sans,Droid Sans,Helvetica Neue,sans-serif'
        >
          <Heading
            maxW='1200px'
            as='h1'
            mt={headingMts}
            color='transparent'
            textAlign='center'
            letterSpacing='1px'
            lineHeight={headingLh}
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
          <Flex h={spacerHeights} mt={spacerMts} justify='center' align='center' zIndex='1'></Flex>
          <Text textAlign='start' fontSize='1.7rem' color='#000' fontWeight='700' lineHeight='1.1' m='0 auto 35px auto' w='70%' minW='292px' pos='relative' left='10px'>
            Learn to make <Text as='span' color='#1779ea'>optimal tech decisions</Text>, that meet the real project needs.
          </Text>

          <Button pointerEvents='auto' variant='outline' colorScheme='blue' textAlign='center' color='#fff' fontWeight='500' fontSize='1rem' mb='15px' boxShadow='0px 5px 15px 0px #c1c1c1' bg='#1779ea' border='none' minW='200px'>
            START RIGHT NOW
          </Button>
          <Button pointerEvents='auto' variant='outline' colorScheme='blue' textAlign='center' color='#000' fontWeight='500' fontSize='1rem' mb='20px' boxShadow='0px 5px 15px 0px #c1c1c1' minW='199px'>
            READ FREE CHAPTERS
          </Button>
          <Text textAlign='center' fontSize='1.1rem' color='#000' lineHeight='1.6rem' w='80%'  mb='5px'>
            or
          </Text>
          <Icon as={CgPlayButtonO} fontSize='4rem' color='#2b6cb094' mb='15px'/>
          <Text textAlign='center' fontSize='1.3rem' color='#000' lineHeight='1.6rem' w='80%' mb='30px'>
            Watch the intro
          </Text>

          <Text textAlign='center' fontSize='1.4rem' color='#000' fontWeight='700' lineHeight='1.1' mb='35px' w='80%' minW='265px' >
            Who on Earth needs help with making tech decisions? 
          </Text>

          <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='30px' w='90%' p='0 20px' fontFamily='Roboto, georgia, serif'>
            The default obesession of most developers is to find the <Text as='span' fontStyle='italic'>best</Text> programming tools and techniques, that make life easy for everyone involved. 
          </Text>
          <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='30px' w='90%' p='0 20px' fontFamily='Roboto, georgia, serif'>
            The problem is that <Text as='span' fontStyle='italic'>our definition</Text> of best, is <Text as='span' textDecor='underline'>not always aligned</Text> with what's best for the product or the users or the organization.
          </Text>

          <Text textAlign='start' fontSize='1.6rem' color='#000' fontWeight='700' lineHeight='1.1' mb='30px' w='90%' minW='260px' padding='0 0 0 20px' >
            That's why we need to have a <Text as='span' color='#1779ea'>Full Context</Text> view of our work to do even better <Text as='span' fontSize='1.4rem'>💪</Text>
          </Text>

          <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='30px' w='90%' p='0 20px' fontFamily='Roboto, georgia, serif'>
            Software engingeers were <Text as='span' textDecor='underline'>not taught</Text> how to <Text as='span' fontWeight='bold'>optimize</Text> business results through the technical choices they make.
          </Text>

          <Text textAlign='center' fontSize='1.75rem' color='#000' fontWeight='700' lineHeight='1.1' w='90%' mb='40px' decoration='underline'>
            Until now
          </Text>

          {/* <Text textAlign='start' fontSize='1.75rem' color='#000' fontWeight='700' lineHeight='1.1' mb='30px' w='100%' minW='260px' padding='0 0 0 40px' >
            That's why we need a <Text as='span' color='#1779ea'>Full Context</Text> view in our work.
          </Text> */}

          {/* <Button pointerEvents='auto' variant='outline' colorScheme='blue' textAlign='center' color='#2d2d2d' fontWeight='500' fontSize='1rem' mb='30px' boxShadow='0px 5px 15px 0px #5d5d5d8c' >
            START FOR FREE
          </Button>
          <Icon as={CgPlayButtonO} fontSize='4rem' color='#2b6cb094' mb='20px'/>
          <Text textAlign='center' fontSize='1.3rem' color='#000' lineHeight='1.6rem' w='80%'  mb='20px'>
            Watch the intro
          </Text>
          <Text textAlign='center' fontSize='1.1rem' color='#000' lineHeight='1.6rem' w='80%'  mb='20px'>
            or
          </Text>
          <Text textAlign='center' fontSize='1rem' color='#000' lineHeight='1.6rem' w='80%' >
            learn how the system helps you to
          </Text> */}

          {/* <Text textAlign='center' fontSize='1.75rem' color='#000' fontWeight='700' lineHeight='1.1' mb='30px' w='75%' minW='260px' >
            What is the <Text as='span' color='#1779ea'>real job</Text><br /> of developers?
          </Text>
          <Text textAlign='start' fontSize='1.2rem' color='#000' lineHeight='1.1' mb='15px' w='90%' p='0 10px 0 15px' >
            We provide <Text as='span' fontWeight='bold'>technical</Text> solutions to <Text as='span' fontWeight='bold'>human</Text> problems.
          </Text>
          <Text textAlign='start' fontSize='1.2rem' color='#000' lineHeight='1.1' mb='30px' w='90%' p='0 10px 0 15px' >
            Our task is to satisfy the needs of the users, the companies we work for and our own.
          </Text>
          <Text textAlign='center' fontSize='1.5rem' color='#000' fontWeight='700' lineHeight='1.1' mb='30px' w='90%' minW='260px' >
            Yet <Text as='span' color='#1779ea'>most</Text> of us doesn't know how to do that.
          </Text>
          <Text textAlign='start' fontSize='1.2rem' color='#000' lineHeight='1.1' mb='40px' w='90%' p='0 10px 0 15px' >
            We can't tell <Text as='span' textDecor='underline'>exactly how</Text> technical decisions influence financial outcomes, the market perception of the product, user experience or organizational effectiveness.
          </Text> */}

          {/* <Flex direction='column' w={featuresW} overflow='hidden' justify='center' align='center' m='10vh 0 6vh 0' p='75px 0 55px 0' bg='#212020' transform='skewY(-11deg)'>
            <FeatureBox
              windowHeight={windowHeight}
              hc='#45d940'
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
              hc='#ff6c00'
              heading='UNDERSTAND'
              hts={null}
              icon={FaMoneyBill}
              scrollY={scrollY}
              tc='#fff'
              ic='#fff'
              bg='#0d0d0d'
              bs='0 20px 25px -5px rgb(0, 0, 0),0 10px 10px -5px rgb(100, 100, 100)'
              text='What the heck is business value and how to deliver it'                
            />
            <FeatureBox 
              windowHeight={windowHeight}
              hc='#fb4fe0'
              heading='EVALUATE'
              hts={null}
              icon={FaBalanceScale}
              scrollY={scrollY}
              tc='#fff'
              ic='#fff'
              bg='#0d0d0d'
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
              hc='#4ffbc2'
              heading='LEAD'
              hts='1px 1px 3px #000'
              icon={FaStreetView}
              scrollY={scrollY}
              tc='#fff'
              ic='#fff'
              bg='#0d0d0d'
              bs='0 20px 25px -5px rgb(0, 0, 0),0 10px 10px -5px rgb(100, 100, 100)'
              text='Successful IT projects'
              maxW='375px'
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
          </Flex> */}
          <Flex direction='column' w={featuresW} overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#212020'>
            <IntersectionObserver>
              <RevealBox delayOrder={0}>
                <Flex justify='center' align='center' m='50px 0 40px 0' direction='column'>
                  <Text textAlign='start' fontSize='1.75rem' color='white' fontWeight='700' lineHeight='1.1' mb='40px' w='80%' minW='260px' padding='0 0 0 20px'>
                    From the Full Context Sofware Development <Text as='span' color='blue.500'>online book</Text> you can learn exactly that and much more ...
                  </Text>
                  
                  <Button pointerEvents='auto' variant='outline' colorScheme='blue' textAlign='center' color='#fff' fontWeight='500' fontSize='0.9rem' mb='40px' boxShadow='0px 5px 15px 0px #000' minW='199px'>
                    CHECK THE TABLE OF CONTENTS
                  </Button>

                  <Text textAlign='start' fontSize='16px' color='#fff' lineHeight='1.3' mb='30px' w='72%' minW='285px' p='0 20px' fontFamily='Roboto, georgia, serif'>
                    The material will equip you with an invaluable mindset and practical tools to handle technical questions of any scale by teaching you:
                  </Text>
                </Flex>
              </RevealBox>
            </IntersectionObserver>
          </Flex>
          <Flex direction='column' w={featuresW} overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#fff'>
            <IntersectionObserver>
              <RevealBox delayOrder={0}>
                <Flex justify='center' align='center' mt='30px' direction='column'>
                  <Text textAlign='center' fontSize='1.5rem' lineHeight='1.1' mb='10px' >
                    💳 + <Text as='span' fontSize='1.3rem' >👨‍💻</Text>
                  </Text>
                  <Text textAlign='start' fontSize='1.75rem' color='#000' fontWeight='700' lineHeight='1.1' mb='25px' w='90%' maxW='330px' pl='20px'>
                    What is business value for a software engineer
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='25px' w='70%' minW='292px' fontFamily='Roboto, georgia, serif'>
                    And what are the specific things only you can do to deliver it.
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='30px' w='70%' minW='292px' fontFamily='Roboto, georgia, serif'>
                    To help you deliver results that will improve the bottom line and increase your recognition
                  </Text>
                </Flex>
              </RevealBox>
            </IntersectionObserver>
          </Flex>
          <Divider orientation='horizontal' borderColor='#c7c7c7' w='86%'/>
          <Flex direction='column' w={featuresW} overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#fff'>
            <IntersectionObserver>
              <RevealBox delayOrder={0}>
                <Flex justify='center' align='center' mt='20px' direction='column'>
                  <Text textAlign='center' fontSize='1.3rem' lineHeight='1.1' mb='10px' >
                    ⛩️ + 📊
                  </Text>
                  <Text textAlign='center' fontSize='1.75rem' color='#000' fontWeight='700' lineHeight='1.1' mb='25px' w='85%'>
                    The 5 APIs to the business environment
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='25px' w='70%' minW='292px' fontFamily='Roboto, georgia, serif'>
                    Our gateways to influence the: Financial, User, Product, Organization and Developer aspects of the work
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='30px' w='70%' minW='292px' fontFamily='Roboto, georgia, serif'>
                    To give you the confidence that comes with knowing all relevant factors for making tech decisions of any size
                  </Text>
                </Flex>
              </RevealBox>
            </IntersectionObserver>
          </Flex>
          <Divider orientation='horizontal' borderColor='#c7c7c7' w='86%'/>
          <Flex direction='column' w={featuresW} overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#fff'>
            <IntersectionObserver>
              <RevealBox delayOrder={0}>
                <Flex justify='center' align='center' mt='20px' direction='column'>
                  <Text textAlign='center' fontSize='1.3rem' lineHeight='1.1' mb='10px' >
                    ⌛ + 🛠️
                  </Text>
                  <Text textAlign='center' fontSize='1.75rem' color='#000' fontWeight='700' lineHeight='1.1' mb='25px' w='85%'>
                    The timeless and technology independent properties
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='25px' w='70%' minW='292px' fontFamily='Roboto, georgia, serif'>
                    of any codebase, software product, system architecture and IT platform, plus their effects on the likelyhood of project success
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='30px' w='70%' minW='292px' fontFamily='Roboto, georgia, serif'>
                    So you can become more productive regardless the tools you use now or in the future
                  </Text>
                </Flex>
              </RevealBox>
            </IntersectionObserver>
          </Flex>
          <Divider orientation='horizontal' borderColor='#c7c7c7' w='86%'/>
          <Flex direction='column' w={featuresW} overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#fff'>
            <IntersectionObserver>
              <RevealBox delayOrder={0}>
                <Flex justify='center' align='center' mt='20px' direction='column'>
                  <Text textAlign='center' fontSize='1.3rem' lineHeight='1.1' mb='10px' >
                    🗺️ + 👨‍🔧
                  </Text>
                  <Text textAlign='center' fontSize='1.75rem' color='#000' fontWeight='700' lineHeight='1.1' mb='25px' w='85%'>
                    Practical ways to apply this knowledge
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='30px' w='70%' minW='292px' fontFamily='Roboto, georgia, serif'>
                    In the everyday programming work, high level decision making or project planning
                  </Text>
                </Flex>
              </RevealBox>
            </IntersectionObserver>
          </Flex>
          <Flex direction='column' w={featuresW} overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#212020' pos='relative'>
            <Flex pos='absolute' top='0' w='0' h='0' borderLeft='12px solid transparent' borderRight='12px solid transparent' borderTop='12px solid white' />
            <Flex justify='center' align='center' m='50px 0 40px 0' direction='column'>
              <Text textAlign='center' fontSize='1rem' color='#fff' fontWeight='700' lineHeight='1.1' mb='15px'>
                Get the book
              </Text>
              <Text textAlign='center' fontSize='2rem' color='#fff' fontWeight='700' lineHeight='1.1' mb='15px'>
                Pricing
              </Text>
              <Text textAlign='center' fontSize='1.5rem' color='blue.500' fontWeight='700' lineHeight='1.1' mb='25px' w='80%' fontStyle='italic' >
                50% Early Access Discount until November 2021
              </Text>
              <DragSlider>
                <Card
                  key='personal'
                  title='Personal'
                  features={['Lifetime Online Access', 'Membership in the Community', 'The Right to Contribute', 'All Future Updates']}
                  first />
                <Card
                  key='team'
                  title='Organization'
                  features={['Flexible Team Sizing', 'Management Capabilities', 'Lifetime Online Access', 'All Future Updates']}
                />
              </DragSlider>
            </Flex>
          </Flex>
          <Flex direction='column' w={featuresW} overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#fff'>
            <Flex justify='center' align='center' mb='40px' direction='column'>
            <Text textAlign='center' fontSize='1.75rem' color='#000' fontWeight='700' lineHeight='1.1' mb='30px' w='90%' minW='260px' mt='30px'>
                About the author
              </Text>
              <Box mb='30px'>
                <Image width='180px' height='180px' priority src='/joe4.jpg' alt='A Picture of Joe the author - he looks handsome and radiates of development expertiese xD'/>
              </Box>
              <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='10px' w='90%' minW='292px' p='0 20px' fontFamily='Roboto, georgia, serif'>
                Hi! I'm Joe, a former lead frontend developer.
              </Text>
              <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='10px' w='90%' minW='292px' p='0 20px' fontFamily='Roboto, georgia, serif'>
                When I first started to prepare for applying to a lead position,
                I realized the burning lack of material that helps a newcomer to learn technical leadership, so I decided to fill that gap.
              </Text>
              <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='20px' w='90%' minW='292px' p='0 20px' fontFamily='Roboto, georgia, serif'>
                While on the task I also realized there's no established system that practicing leaders use in our industry to align tech decisions with
                expected business outcomes.
              </Text>
              <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='20px' w='90%' minW='292px' p='0 20px' fontFamily='Roboto, georgia, serif'>
                This book is the result of my attempt to meet both of these needs.
              </Text>
            </Flex>
          </Flex>

          {/* <Flex direction='column' w={featuresW} overflow='hidden' justify='center' align='center' m='-1px 0 0 0' p='15px 0 15px 0' bg='#212020'>
            <CarouselOne />
          </Flex>
          <Flex direction='column' w={featuresW} overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#585858'>
            <CarouselTwo />
          </Flex>
          <Flex direction='column' w={featuresW} overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#212020'>
            <CarouselThree />
          </Flex> */}
          {/* <CarouselSection
            direction='column'
            mb='150px'
            backgroundColor='#212020'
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
              zIndex='1'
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
              zIndex='1'
            >
              <IoMdArrowDropleft fontSize='1.2em'/>
            </Flex>
            <Flex w='100%' minH={carouselMinH}>
              <VirtualizedPage index={activeCarousel}>
                {({ index }) => {
                  if (index === 0) return <CarouselOne />
                  if (index === 1) return <CarouselTwo />
                  if (index === 2) return <CarouselThree />
                }}
              </VirtualizedPage>
            </Flex>
            <Flex w='100%' h='20px' align='center' justify='center' mb='40px'>
              <Flex as='button' w='25px' h='10px' borderRadius='5px' bg={activeCarousel === 0 ? '#000' : '#FFFFFF24'} mr='10px'/>
              <Flex as='button' w='25px' h='10px' borderRadius='5px' bg={activeCarousel === 1 ? '#000' : '#FFFFFF24'} mr='10px'/>
              <Flex as='button' w='25px' h='10px' borderRadius='5px' bg={activeCarousel === 2 ? '#000' : '#FFFFFF24'}/>
            </Flex>
          </CarouselSection> */}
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

const AlternateStyle = {
  bg: 'blue.500',
}

const Card = ({ first = false, title, features }) => {
  return (
    <Center py={6} pl={first ? '30px' : null} pr='30px'>
      <Box
        minW='290px'
        w='full'
        bg={useColorModeValue('white', 'gray.800')}
        boxShadow='2xl'
        rounded='md'
        overflow='hidden'>
        <Stack
          textAlign={'center'}
          p={6}
          color={useColorModeValue('gray.800', 'white')}
          align='center'>
          <Text
            fontSize='sm'
            fontWeight={500}
            bg={useColorModeValue('blue.50', 'blue.900')}
            p={2}
            px={3}
            color='blue.500'
            rounded='full'>
            {title}
          </Text>
          {first
            ? <Stack direction='row' align='center' justify='center'>
                <Text fontSize='3xl'>$</Text>
                <Text fontSize='6xl' fontWeight='800'>
                  33
                </Text>
                <Text color='gray.500' decoration='line-through'>$65</Text>
              </Stack>
            : <Flex direction='column' align='center' justify='center'>
                <Text fontSize='4xl' fontWeight='bold' mt='5px'>15% - 30%</Text>
                <Text fontSize='lg' mb='5px'>off the personal plan</Text>
              </Flex>
          }
        </Stack>

        <Box bg={useColorModeValue('gray.100', 'gray.900')} px={5} py={10}>
          <List spacing={3} pl={first ? null : 6}>
            {features.map((feature, i) => {
              return (
                <ListItem key={i}>
                  <ListIcon as={CheckIcon} color="blue.400" />
                  {feature}
                </ListItem>
              )
            })}
          </List>

          <Button
            pointerEvents='auto'
            mt={10}
            w='full'
            bg='blue.400'
            color='white'
            rounded='xl'
            boxShadow='0 5px 20px 0px rgb(72 129 187 / 43%)'
            _hover={AlternateStyle}
            _focus={AlternateStyle}>
            Start Learning
          </Button>
          <Text fontSize='sm' textAlign='center' color='#696969' mt='8px'>- or -</Text>
          <Text fontSize='sm' textAlign='center' color='#696969'>see <Text as='span' decoration='underline'>Features</Text> for details</Text>
        </Box>
      </Box>
    </Center>
  )
}

const Slider = styled(motion.div)`
  cursor: grab;
  display: flex;
`

const SliderWrapper = styled.div`
  overflow-x: hidden;
  pointer-events: auto;
  max-width: 100vw;
`

const DragSlider = ({
  children,
  bounceStiffness = 100, 
  bounceDamping = 10 
}) => {
  const ref: Ref<HTMLDivElement> = useRef(null)
  const x = useMotionValue(0)

  const [sliderWidth, setSliderWidth] = useState(0)
  const [sliderChildrenWidth, setSliderChildrenWidth] = useState(0)
  const [sliderConstraints, setSliderConstraints] = useState(0)

  useEffect(() => {
    const calcSliderChildrenWidth = () => {
      setSliderChildrenWidth(
        Array.from(ref.current.childNodes).reduce(
          (acc: number, node: HTMLElement) => acc + node.clientWidth,
          0
        )
      )
    }

    const calcSliderWidth = () => {
      setSliderWidth(ref.current.clientWidth)
    }
    
    const calcSliderConstraints = () => {
      setSliderConstraints(sliderChildrenWidth - sliderWidth)
    }

    calcSliderChildrenWidth()
    calcSliderWidth()
    calcSliderConstraints()

    window.addEventListener('resize', calcSliderChildrenWidth)
    window.addEventListener('resize', calcSliderWidth)
    window.addEventListener('resize', calcSliderConstraints)

    return () => {
      window.removeEventListener('resize', calcSliderChildrenWidth)
      window.removeEventListener('resize', calcSliderWidth)
      window.removeEventListener('resize', calcSliderConstraints)
    }
  }, [ref, sliderChildrenWidth, sliderWidth])

  const SliderWrap = useCallback(({ children }) => {
    return (
      <SliderWrapper>
        <Slider
          ref={ref}
          drag='x'
          initial={{ x: 0 }}
          style={{ x }}
          dragConstraints={{
            left: -sliderConstraints,
            right: 0
          }}
          dragTransition={{ bounceStiffness, bounceDamping }}
        >
          {children}
        </Slider>
      </SliderWrapper>
    )
  }, [children, sliderConstraints])

  return <SliderWrap>{children}</SliderWrap>
}