import { Ref, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { Flex, List, ListIcon, ListItem, Text, useColorModeValue, Box, Center, Stack, Link } from '@chakra-ui/react'
import { CheckIcon } from '@chakra-ui/icons'
import styled from '@emotion/styled'
import { motion, useMotionValue } from 'framer-motion'
import Image from 'next/image'
import NextLink from 'next/link'
import { RevealBox } from 'components/RevealBox'
import { IntersectionObserver as IO } from 'contexts/IntersectionProvider'
import { MobileContext } from 'contexts/MobileProvider'
import { LinkButton } from 'elements/Button'

const onlineBookFs = {base: '1.6rem', md: '2.7rem'}
const onlineBookP = {base: '0 0 0 15px', md: '0'}
const onlineBookDescFs = {base: '1.1rem', md: '1.4rem'}
const onlineBookDescP = {base: '0 15px', md: '0 55px', lg: '0'}
const onlineBookDescMw = {base: 'unset', lg: '670px'}
const onlineBookDescW = {base: '80%', md: '100%'}
const onlineBookMb = {base: '40px', md: '70px'}
const checkToCMb = {base: '40px', md: '80px'}
const checkToCFs = {base: '0.9rem', md: '1rem'}
const startButtonsDir: any = {base: 'column', md: 'row'}
const callToActionMaxW = { base: '305px', sm: '400px', md: '670px' }
const bookRowDir: any = { base: 'column-reverse', lg: 'row' }
const bookRowM: any = { base: '50px 0 40px 0', md: '50px 0 40px 50px' }
const coverImageL: any = { xl: '70px' }

const AlternateStartStyle = {
  bg: 'blue.600',
}
const AlternateCheckStyle = {
  bg: '#404040',
}

export default function BelowFold3() {
  const { isMobile } = useContext(MobileContext)

  return (
    <>
      <Flex direction='column' w='100%' overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#212020' mb='60px'>
        <IO>
          <RevealBox>
            <Flex w='100%' direction={bookRowDir} align='center'>
              <Flex justify='center' align='center' m={bookRowM} direction='column' maxW='880px'>
                <Text textAlign={isMobile ? 'start' : 'start'} fontSize={onlineBookFs} color='white' fontWeight='700' lineHeight='1.2' mb={onlineBookMb} w='100%' minW='305px' maxW={callToActionMaxW} padding={onlineBookP}>
                  With the Full Context Sofware Development online book you can <Text as='span' color='blue.500'>level up your
                  technical decision making skills</Text> and much more
                </Text>
                <Flex mb={checkToCMb} direction={startButtonsDir} w='100%' maxW={callToActionMaxW} justify='flex-start' align='center'>
                  <LinkButton
                    lh='40px'
                    variant='outline'
                    colorScheme='blue'
                    textAlign='center'
                    color='#fff'
                    fontWeight='500'
                    fontSize='1rem'
                    boxShadow='0px 5px 15px 0px #000'
                    bg='#3182cee0'
                    border='none'
                    w='200px'
                    minW='200px'
                    _hover={AlternateStartStyle}
                    _focus={AlternateStartStyle}
                  >
                    <Link href='/signup' as={NextLink}>START RIGHT NOW</Link>
                  </LinkButton>
                  <Text textAlign='center' fontSize='1.1rem' color='#fff' lineHeight='40px' w='100%' maxW='68px'>
                    or
                  </Text>
                  <LinkButton
                    lh='40px'
                    variant='outline'
                    colorScheme='blue'
                    textAlign='center'
                    color='#fff'
                    fontWeight='500'
                    fontSize={checkToCFs}
                    boxShadow='0px 5px 15px 0px #000'
                    w='240px'
                    minW='200px'
                    _hover={AlternateCheckStyle}
                    _focus={AlternateCheckStyle}
                  >
                    <Link href='/book' as={NextLink}>READ THE FREE CHAPTERS</Link>
                  </LinkButton>
                </Flex>
                <Text textAlign='start' fontSize={onlineBookDescFs} color='#fff' lineHeight='28px' mb='30px' w={onlineBookDescW} maxW={onlineBookDescMw} minW='285px' p={onlineBookDescP} >
                  The material will equip you with an invaluable mindset and practical tools to handle technical questions of any scale by teaching you:
                </Text>
              </Flex>
              <Flex my='25px' justify='center' h='90%' position='relative' left={coverImageL}>
                <Image width={445 * (isMobile ? 0.6 : 1)} height={583 * (isMobile ? 0.6 : 1)} src='/book.png' layout='intrinsic' alt='The slick, futuristic looking cover design of the book' />
              </Flex>
            </Flex>
          </RevealBox>
        </IO>
      </Flex>
    </>
  )
}