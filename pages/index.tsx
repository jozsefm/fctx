import Head from '../components/Head'
import { useContext, useEffect, useState } from 'react'
import { UserContext } from 'contexts/UserProvider'
import { Box, Flex, Heading, List, ListItem, Text, UnorderedList, useBreakpointValue } from '@chakra-ui/react'
import styled from '@emotion/styled'
import { useViewportScroll, useTransform } from 'framer-motion'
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
    font-weight: 700;
    font-size: 1.9rem;
    line-height: 3rem;
    font-family: Helvetica Neue, Helvetica, Arial, sans-serif;
    color: #4b90eacf;
    animation: textChange infinite 13s linear 2s;
  }
`

const CarouselSection = styled(Flex)`
  &:after {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    background: #00000008;
    clip-path: polygon(106% 0%, 0% 100%, 100% 100%);
    top: 0px;
    z-index: -1;
  }
  &:before {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    background: #42424208;
    clip-path: polygon(102% 0%, 0% 200%, 100% 100%);
    top: 0px;
    z-index: -1;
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
const spacerHeights = ['200px', '200px', '200px']
const spacerMts = ['0', '30px', '30px']
const forThoseMt = ['40px', '30px', '50px']
const forThoseMb = ['50px', '30px']
const opacityRange: any = [0, 1]
const yOpacityRange = [200, 0]
const featuresW = ['100%']
const headerImgW = { base: 280, sm: 280 * 1.15, md: 280 * 1.25 }
const headerImgH = { base: 200, sm: 200 * 1.15, md: 200 * 1.25 }

export default function Index() {
  const [ windowHeight, setWindowHeight ] = useState(0)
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
              hts='1px 1px 3px #df0606'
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
              hts='1px 1px 3px #000'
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
              hts='1px 1px 3px #710082'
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
              fontFamily='Poppins,sans-serif'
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
            backgroundColor='#2cbaff'
            paddingTop='100px'
            position='relative'
            top='-100px'
            zIndex='-1'
            minH='90vh'
            w='100%'
            pointerEvents='auto'
          >
            <Flex
              as='button'
              onClick={null}
              backgroundColor='var(--chakra-colors-blackAlpha-300)'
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
              onClick={null}
              backgroundColor='var(--chakra-colors-blackAlpha-300)'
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
            <CarouselItem>
              <Text
                fontSize='1.85rem'
                fontWeight='700'
                fontFamily='Poppins,sans-serif'
                color='white'
                mt='55px'
                p='0 15px'
                textAlign='center'
                textShadow='2px 2px 4px #8a8a8a'
              >
                Fully understand how developer decisions affect
              </Text>
              <UnorderedList
                fontSize='1.4rem'
                fontWeight='600'
                fontFamily='Poppins,sans-serif'
                color='white'
                mt='60px'
                p='0 35px'
                spacing={2.5}
                textShadow='1px 1px 1px #8a8a8a'
                textAlign='left'
                maxW='270px'
              >
                <ListItem>User satisfaction</ListItem>
                <ListItem>Organizational performance</ListItem>
                <ListItem>Financial success</ListItem>
              </UnorderedList>
              <Text
                fontSize='1.5rem'
                fontWeight='700'
                fontFamily='Poppins,sans-serif'
                color='white'
                mt='60px'
                mb='60px'
                p='0 15px'
                textAlign='center'
                textShadow='2px 2px 4px #8a8a8a'
              >
                So you can make <br />
                rock solid technical choices
              </Text>
            </CarouselItem>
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

function CarouselItem({ children }) {
  return <Flex direction='column' align='center'>
    {children}
  </Flex>
}