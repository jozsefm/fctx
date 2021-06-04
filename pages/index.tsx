import Head from '../components/Head'
import { useContext, useEffect, useState } from 'react'
import { UserContext } from 'contexts/UserProvider'
import { Flex, Heading, Text } from '@chakra-ui/react'
import styled from '@emotion/styled'
import { motion, useViewportScroll, useTransform } from 'framer-motion'
import { FaBalanceScale, FaMoneyBill, FaStreetView } from 'react-icons/fa'
import { BsClockHistory } from 'react-icons/bs'
import { GiStack } from 'react-icons/gi'
import { AiOutlineLaptop } from 'react-icons/ai'
import { IoSpeedometerOutline } from 'react-icons/io5'
import Image from 'next/image'
import { ScrollIndicator } from 'components/ScrollIndicator'
import { FeatureBox } from 'components/FeatureBox'
import { HiOutlineDotsHorizontal } from 'react-icons/hi'

const ImgWrapper = styled.div`
  display: flex;
  width: 280px;
  height: 200px;
`

const AnimatedText = styled(Text)`
  @keyframes textChange {
    0%{
      content: 'Freelancers';
    }

    15%{
      content: 'All Programmers';
    }

    30%{
      content: 'CTOs';
    }

    45%{
      content: 'Software Architects';
    }

    60%{
      content: 'Entrepreneurs';
    }

    75%{
      content: 'IT Managers';
    }
  }

  &:after {
    content: 'Freelancers';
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
const yOpacityRange = [200, 0];

export default function Index() {
  const [ clientHeight, setClientHeight ] = useState(0)
  const { user } = useContext(UserContext)
  const { scrollY } = useViewportScroll()

  useEffect(() => {
    const setValues = () => {
      setClientHeight(document.documentElement.scrollHeight)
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
            <ImgWrapper>
              <Image priority src='/blogging.svg' width={280} height={200} alt='Image of software code displayed on a monitor'/>
            </ImgWrapper>
          </Flex>

          <AnimatedText textAlign='center' fontWeight='700' fontSize='1.5rem' color='#000' mt={forThoseMt}  lineHeight='2rem'>Is a new system for</AnimatedText>
          <Text textAlign='center' fontWeight='700' fontSize='1.5rem' color='#000' mb={forThoseMb} lineHeight='1.4rem'>who want to ...</Text>
          <ScrollIndicator style={{ opacity }}/>

          <Flex direction='column' maxW='100vw' overflow='hidden' justify='center' align='center' m='10vh 0' p='75px 0' bg='#484848' transform='skewY(-11deg)'>
            <FeatureBox
              clientHeight={clientHeight}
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
            />
            <FeatureBox
              clientHeight={clientHeight}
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
              clientHeight={clientHeight}
              hc='#fbc04f'
              heading='UNDERSTAND'
              hts='1px 1px 3px #000'
              icon={FaMoneyBill}
              scrollY={scrollY}
              tc='#000'
              ic='#000'
              bg='white'
              bs='0 20px 25px -5px rgb(0, 0, 0),0 10px 10px -5px rgb(100, 100, 100)'
              text='What the heck is business value and how to affect it as developers'                
            />
            <FeatureBox
              clientHeight={clientHeight}
              hc='#e662f9'
              heading='EVALUATE'
              hts='1px 1px 3px #710082'
              icon={FaBalanceScale}
              scrollY={scrollY}
              tc='#000'
              ic='#000'
              bg='white'
              bs='0 20px 25px -5px rgb(0, 0, 0),0 10px 10px -5px rgb(100, 100, 100)'
              text='The impact of a code change on the financial success of the product'                
            />
            <FeatureBox
              clientHeight={clientHeight}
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
              clientHeight={clientHeight}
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
              clientHeight={clientHeight}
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
            <FeatureBox
              clientHeight={clientHeight}
              hc='#411be7'
              heading='AND MUCH MORE'
              hts={null}
              icon={HiOutlineDotsHorizontal}
              scrollY={scrollY}
              tc='#000'
              ic='#000'
              bg='white'
              bs='0 20px 25px -5px rgb(0, 0, 0),0 10px 10px -5px rgb(100, 100, 100)'
              text='To help You create amazing code'                
            />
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