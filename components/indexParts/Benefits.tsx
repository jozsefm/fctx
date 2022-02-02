import { Flex, Text, List, ListItem, ListIcon, Image, Link, Icon, Box } from '@chakra-ui/react'
import { sloganFontSize } from 'constants/styles/indexStyles'
import { motion, MotionStyle, MotionValue } from 'framer-motion'
import { FunctionComponent, useMemo } from 'react'
import NextLink from 'next/link'
import { MdCheckCircle } from 'react-icons/md'
import { IntersectionObserver as IO } from 'contexts/IntersectionProvider'
import { RevealPath } from 'components/RevealPath'
import { LinkButton } from 'elements/Button'
import { darkTextColor, darkTextColorAlpha } from 'constants/styles/commonStyles'
import { IoBookOutline, IoMapOutline } from 'react-icons/io5'

export const closeExplanationActiveStyles = {
  boxShadow: 'var(--chakra-shadows-outline)'
}

const exploreMaxW = { base: '400px', md: '630px' }
const exploreFs = { base: '16px', md: '20px' }
const devLevelFs = { base: '4rem' }
const devDescFs = { base: '1.7rem' }
const devTextFs = { base: '1rem', mb: '1.15rem' }
const colDir: any = {
  base: 'column',
  md: 'row'
}
const headerMx: any = {
  base: '3%',
  md: '0'
}
const desktopDisplay: any = {
  base: 'none',
  md: 'block'
}
const mobileDisplay: any = {
  base: 'block',
  md: 'none'
}
const sectionMt: any = {
  base: '80px',
  md: '215px',
  xl: '300px'
}
const sectionPt: any = {
  base: '0',
  xl: '120px'
}
const heroW: any = {
  base: '100%',
  lg: '60%'
}
const heroContentPos: any = {
  base: 'static',
  lg: 'absolute'
}
const heroContentW: any = {
  base: '100%',
  lg: '40%'
}
const heroContentMb: any = {
  base: '100px',
  lg: '0'
}
const heroContentLh: any = {
  base: '1.5',
  lg: '1.5'
}
const heroListFs: any = {
  base: '1.05rem',
  lg: '1rem',
  xl: '1.2rem'
}
const heroListLh: any = {
  base: '1.5',
  lg: '1.7'
}
const heroBg: any = {
  base: 'linear-gradient(0deg, #fff 0%, #212020c7 25%, #212020e1 50%, #000 100%)',
  lg: 'linear-gradient(90deg, transparent 0%, #212020 60%, #212020 100%)'
}
const heroColDir: any = {
  base: 'column',
  lg: 'row'
}
const heroListJst: any = {
  base: 'center',
  lg: 'flex-end'
}
const sloganMt: any = {
  base: '100px',
  md: '60px',
  lg: '100px',
  xl: '20px',
  '2xl': '100px',
}

const carouselMinH = {
  base: '80vh',
  lg: '950px',
  xl: '900px',
  '2xl': '750px'
}

export default function BelowFold4() {
  return (
    <>
      <Flex direction='column' align='center' minH='1000px' w='100%' maxW='1920px' mt={sectionMt} pos='relative' pt={sectionPt}>
        <Text
          display={mobileDisplay}
          as='h3'
          mb='50px'
          textAlign='center'
          fontSize={sloganFontSize}
          fontWeight='700'
          color={darkTextColor}
          lineHeight='1.2'
          letterSpacing='-1px'
          maxW='720px'
          mx={headerMx}
        >
          It's a long way that leads from a new deployment to monthly recurring revenue
        </Text>
        <Box display={mobileDisplay} mb='60px' pos='relative'>
          <Box display={mobileDisplay} minH='1500px' minW='100%' >
            <Image src='/roadmap/steps-mobile.png' />
          </Box>
          <Box display={mobileDisplay} minH='1500px' minW='100%' pos='absolute' zIndex='-4' left='0' top='0' >
            <IO w='100%' position='relative' align='flex-end'>
              <RevealPath duration={8} direction='horizontal'>
                <Flex minW='100%' h='100%' bg='white' zIndex='1' />
              </RevealPath>
              <Image src='/roadmap/path-mobile.png' />
            </IO>
          </Box>
        </Box>
        <Box display={desktopDisplay}>
          <Flex direction={'row'} w='100%' pos='absolute' left='0' zIndex='-1' justify='space-between' px='5%' maxW='1920px' top='-130px'>
            <Image src='/roadmap/steps-desktop.png' />
          </Flex>
          <Flex direction={'row'} w='100%' pos='absolute' left='0' zIndex='-4' justify='space-between' px='5%' maxW='1920px' top='-130px'>
            <IO w='100%' position='relative' align='flex-end'>
              <RevealPath duration={4}>
                <Flex minW='100%' h='100%' bg='white' zIndex='1' />
              </RevealPath>
              <Image src='/roadmap/path-desktop.png' />
            </IO>
          </Flex>
        </Box>
        <Text
          display={desktopDisplay}
          as='h3'
          mt={sloganMt}
          mb='50px'
          textAlign='center'
          fontSize={sloganFontSize}
          fontWeight='700'
          color={darkTextColor}
          lineHeight='1.2'
          letterSpacing='-1px'
          maxW='720px'
          mx={headerMx}
        >
          It's a long way that leads from a new deployment to monthly recurring revenue
        </Text>

        <Flex direction='column' mb='130px'>
          <Text
            fontSize={exploreFs}
            fontWeight='500'
            lineHeight='28px'
            letterSpacing='-0.5px'
            maxW={exploreMaxW}
            color='rgb(55, 65, 81)'
            textAlign='center'
            px='15px'
            mb='80px'
          >
            And only you, as a developer, can prepare the product to pass many of its stages successfully. Even beyond the CI/CD pipeline. Let's explore it together by:
          </Text>
          <Flex align='center' justify='center' direction={colDir}>
            <LinkButton
              justifyContent='space-between'
              lh='2.5rem'
              size='sm'
              height='2.5rem'
              variant='outline'
              colorScheme='green'
              textAlign='center'
              color='#fff'
              fontWeight='500'
              fontSize='0.9rem'
              bg='#3ec348'
              border='none'
              w='auto'
              minW='210px'
              _hover={AlternateStartStyle}
              _focus={AlternateStartStyle}
              leftIcon={<Icon as={IoBookOutline} fontSize='1.8rem' />}
            >
              <Link href='/book' as={NextLink} passHref><Text as='a' h='100%' w='100%' pl='30px !important' fontSize='md'>Reading The Book</Text></Link>
            </LinkButton>
            <Text textAlign='center' fontSize='1.1rem' color='#000000' lineHeight='32px' w='100%' maxW='68px'>
              or
            </Text>
            <LinkButton
              justifyContent='space-between'
              lh='2.5rem'
              size='sm'
              height='2.5rem'
              variant='outline'
              colorScheme='blue'
              textAlign='center'
              color='#000000'
              fontWeight='500'
              fontSize={checkToCFs}
              w='auto'
              minW='250px'
              _hover={AlternateCheckStyle}
              _focus={AlternateCheckStyle}
              _active={AlternateActiveStyle}
              leftIcon={<Icon as={IoMapOutline} fontSize='1.8rem' />}
            >
              <Link href='/roadmap' as={NextLink} passHref><Text as='a' h='100%' w='100%' pl='30px !important' fontSize='md'>Checking The Roadmap</Text></Link>
            </LinkButton>
          </Flex>
        </Flex>
        <Flex
          direction='column'
          position='relative'
          w='100%'
        >
          <Flex w='100%' minH={carouselMinH}>
            <Flex direction={heroColDir} maxW='100%' minH={carouselMinH} w='100%' justify='space-between' align='center' pos='relative'>
              <Flex width={heroW} backgroundImage='url(dev-level/senior.jpg)' backgroundPosition='50% 80%' backgroundRepeat='no-repeat' minH={carouselMinH} align='flex-start' justify='center'>
                <Text
                  mt='150px'
                  as='h3'  
                  textAlign='center'
                  fontSize={devLevelFs}
                  fontWeight='700'
                  color='white'
                  lineHeight='1.2'
                  letterSpacing='-1px'
                  zIndex='1'
                >
                  For Senior And <br /> Lead Developers
                </Text>
              </Flex>
              <Flex pos={heroContentPos} direction={heroColDir} w='100%' h='100%' bg={heroBg} justify='flex-end'>
                <Flex width={heroContentW} justify='flex-start' px='4%' direction='column' align='flex-end'  mb={heroContentMb}>
                  <Text
                    mt='120px'
                    as='h3'
                    textAlign='start'
                    fontSize={devDescFs}
                    fontWeight='700'
                    color='white'
                    lineHeight='1.5'
                    letterSpacing='-1px'
                  >
                    Many sofware engineers are in the dark when it comes to financial results
                  </Text>
                  <Text
                    mt='50px'
                    as='h3'
                    textAlign='start'
                    fontSize={devTextFs}
                    fontWeight='400'
                    color='white'
                    lineHeight={heroContentLh}
                    letterSpacing='-1px'
                    maxW='100%'
                  >
                    Yet a part of our task is to ensure the solutions we write will meet the real project needs:
                    - satisfying the users, generating as much profit as possible while keeping development costs down
                    and developer happiness up. Navigating these connections used to be a mess and I wanted to change that!
                    I will teach you how the unique skillset of a programmer enables you to create impact that no other
                    profession could produce.
                    By getting a solid grip on these topics you will be able to:     
                  </Text>
                  <Flex w='100%' justify={heroListJst} mt='50px'>
                    <List color='white' lineHeight={heroListLh} maxW='100%'>
                      <ListItem display='flex'>
                        <ListIcon as={MdCheckCircle} color='#59d543' pos='relative' top='2px' fontSize='1.7rem'/>
                        <Text fontWeight='700' fontSize={heroListFs}>
                          Start greenfield projects with confidence
                        </Text>
                      </ListItem>
                      <ListItem display='flex' mt='15px'>
                        <ListIcon as={MdCheckCircle} color='#59d543' pos='relative' top='2px' fontSize='1.7rem'/>
                        <Text fontWeight='700' fontSize={heroListFs}>
                          Improve the financial performance of existing products 
                        </Text>
                      </ListItem>
                      <ListItem display='flex' mt='15px'>
                        <ListIcon as={MdCheckCircle} color='#59d543' pos='relative' top='2px' fontSize='1.7rem'/>
                        <Text fontWeight='700' fontSize={heroListFs}>
                          Make stakeholders (at least more) happy
                        </Text>
                      </ListItem>
                      <ListItem display='flex' mt='15px'>
                        <ListIcon as={MdCheckCircle} color='#59d543' pos='relative' top='2px' fontSize='1.7rem'/>
                        <Text fontWeight='700' fontSize={heroListFs}>
                          Put real world impact and achievements on your CV
                        </Text>
                      </ListItem>
                    </List>
                  </Flex>
                </Flex>
              </Flex>
            </Flex>
          </Flex>
        </Flex>
      </Flex>
    </>
  )
}

interface PageProps {
  index: number
  renderPage: (props: { index: number }) => JSX.Element
  x: MotionValue
  clientWidth: any //it's only used here to have something to trigger a rerender when the clientWidth changes
}

const pageStyle: MotionStyle = {
  position: 'absolute',
  width: '100%',
  height: '100%',
};

export const Page: FunctionComponent<PageProps> = ({ index, renderPage, x, clientWidth }) => {
  const child = useMemo(() => renderPage({ index }), [index, renderPage]);

  return (
    <motion.div
      style={{
        ...pageStyle,
        maxWidth: clientWidth,
        x,
        left: `${index * 100}%`,
        right: `${index * 100}%`,
      }}
    >
      {child}
    </motion.div>
  );
};

const AlternateStartStyle = {
  bg: 'green.500',
}

const AlternateCheckStyle = {
  bg: darkTextColor,
  color: 'white'
}

const AlternateActiveStyle = {
  bg: darkTextColorAlpha,
  color: 'white'
}

const checkToCFs = {base: '0.8rem', md: '0.9rem'}