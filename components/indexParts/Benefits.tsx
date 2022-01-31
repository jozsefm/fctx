import { Flex, Text, List, ListItem, ListIcon, Image, Link, Icon } from '@chakra-ui/react'
import { sloganFontSize } from 'constants/styles/indexStyles'
import { motion, animate, AnimationOptions, MotionStyle, MotionValue, useMotionValue } from 'framer-motion'
import { FunctionComponent, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import NextLink from 'next/link'
import styled from '@emotion/styled'
import { MdCheckCircle } from 'react-icons/md'
import { IntersectionObserver as IO } from 'contexts/IntersectionProvider'
import { RevealPath } from 'components/RevealPath'
import { LinkButton } from 'elements/Button'
import { darkTextColor, darkTextColorAlpha } from 'constants/styles/commonStyles'
import { HiOutlineBookOpen } from 'react-icons/hi'
import { IoBookOutline, IoMapOutline } from 'react-icons/io5'
import { GoBook } from 'react-icons/go'

export const closeExplanationActiveStyles = {
  boxShadow: 'var(--chakra-shadows-outline)'
}

const CarouselSection = styled(Flex)`
  overflow: hidden;
`

const exploreMaxW = { base: '400px', md: '630px' }
const exploreFs = { base: '16px', md: '20px' }
const devLevelFs = { base: '4rem' }
const devDescFs = { base: '1.7rem' }
const devTextFs = { base: '1.15rem' }

const carouselMinH = ['80vh']

export default function BelowFold4() {
  const CarouselThree = useMemo(() => {
    return () => 
    <Flex direction={{ base: 'column', md: 'row' }} maxW='100%' minH='80vh' w='100%' justify='space-between' align='center' pos='relative' key='c3'>
      <Flex width='60%' backgroundImage='url(dev-level/senior.jpg)' backgroundPosition='50% 80%' backgroundRepeat='no-repeat' minH='inherit' align='flex-start' justify='center'>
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
      <Flex pos='absolute' w='100%' h='100%' bg='linear-gradient(90deg, transparent 0%, #212020 60%, #212020 100%)' justify='flex-end'>
        <Flex width='40%' justify='flex-start' px='4%' direction='column' align='flex-end'>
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
            lineHeight='1.5'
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
          <Flex w='100%' justify='flex-end' mt='50px'>
            <List color='white' lineHeight='1.7' maxW='100%'>
              <ListItem display='flex'>
                <ListIcon as={MdCheckCircle} color='#59d543' pos='relative' top='2px' fontSize='1.7rem'/>
                <Text fontWeight='700' fontSize='1.2rem'>
                  Start greenfield projects with confidence
                </Text>
              </ListItem>
              <ListItem display='flex' mt='15px'>
                <ListIcon as={MdCheckCircle} color='#59d543' pos='relative' top='2px' fontSize='1.7rem'/>
                <Text fontWeight='700' fontSize='1.2rem'>
                  Improve the financial performance of existing products 
                </Text>
              </ListItem>
              <ListItem display='flex' mt='15px'>
                <ListIcon as={MdCheckCircle} color='#59d543' pos='relative' top='2px' fontSize='1.7rem'/>
                <Text fontWeight='700' fontSize='1.2rem'>
                  Make stakeholders (at least more) happy
                </Text>
              </ListItem>
              <ListItem display='flex' mt='15px'>
                <ListIcon as={MdCheckCircle} color='#59d543' pos='relative' top='2px' fontSize='1.7rem'/>
                <Text fontWeight='700' fontSize='1.2rem'>
                  Put real world impact and achievements on your CV
                </Text>
              </ListItem>
            </List>
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  }, [])

  return (
    <>
      <Flex direction='column' align='center' minH='1000px' w='100%' maxW='1920px' mt='300px' pos='relative' pt='120px'>
        <Text
          as='h3'
          mt='100px'
          mb='50px'
          textAlign='center'
          fontSize={sloganFontSize}
          fontWeight='700'
          color={darkTextColor}
          lineHeight='1.2'
          letterSpacing='-1px'
          maxW='720px' 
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
          <Flex align='center' justify='center'>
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
            <Text textAlign='center' fontSize='1.1rem' color='#fff' lineHeight='32px' w='100%' maxW='68px'>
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
        <Flex direction={{ base: 'column', md: 'row' }} w='100%' pos='absolute' zIndex='-1' justify='space-between' px={{ base: '20px', md: '150px' }} maxW='1920px' top='-130px'>
          <Image src='/roadmap/steps-desktop.png' />
        </Flex>
        <Flex direction={{ base: 'column', md: 'row' }} w='100%' pos='absolute' zIndex='-4' justify='space-between' px={{ base: '20px', md: '150px' }} maxW='1920px' top='-130px'>
          <IO w='100%' position='relative' align='flex-end'>
            <RevealPath duration={4}>
              <Flex minW='100%' h='100%' bg='white' zIndex='1' />
            </RevealPath>
            <Image src='/roadmap/path-desktop.png' />
          </IO>
        </Flex>

        <CarouselSection
          direction='column'
          position='relative'
          minH='700px'
          maxH='810px'
          w='100%'
          pointerEvents='auto'
        >
          <Flex w='100%' minH={carouselMinH}>
            <CarouselThree />
          </Flex>
        </CarouselSection>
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