import { Text, Box, Flex } from '@chakra-ui/react'
import { TextProps } from '@chakra-ui/layout'
import styled from '@emotion/styled'
import React from 'react'

const textW80 = {base: '80%', md: '100%'}
const starterTextW = {base: '95%', sm: '100%'}
const textW90 = {base: '95%', md: '100%'}
const textP20 = {base: '0 20px', md: '0'}
const postHeadingFs = {base: '1.5rem', md: '1.8rem'}
const paragraphFs = { base: '0.9rem', md: '16px' }
const paragraphLh = { base: '22px', md: '26px' }
const quoteFs = { base: '1.05rem', md: '1.2rem' }
const headingPl = {
  base: 'calc(2.5% + 20px)',
  md: '0'
}

// for some freakin' reason the normal, generated emotion css class randomly doesn't appear on some of these paragraps
// whatever I do, even though it's the exact same component as the others. This is workaround to apply the margin  
const FixCssBug: any = styled.section`
  display: ${({display} : any) => {
    return display ? display : 'flex' 
  }};
  justify-content: center;
`

export const Paragraph = ({children, display = null, postStarter, minorNext, ...rest}: {children: any, display?: any, postStarter?: boolean, minorNext?: boolean } & TextProps) => {
  return (
    <FixCssBug display={display}>
      <Text textAlign='start' fontSize={paragraphFs} color='rgb(55, 65, 81)' lineHeight={paragraphLh} mb={minorNext ? '17.5px' : '35px'} w={postStarter ? starterTextW : textW90} p={textP20} mx='auto' {...rest}>{children}</Text>
    </FixCssBug>
  )
}

export const PostHeading = ({children, as = 'h2', display = null, id = null, postStarter, ...rest}: {children: any, as?: any, display?: any, id?: any, postStarter?: boolean} & TextProps) => {
  return (
    <Text {...rest} textAlign='start' fontSize={postHeadingFs} fontWeight='700' lineHeight='1.05' mb='15px' w={postStarter ? starterTextW : textW80} as={as} display={display} pl={headingPl}>
      {id ? <Box id={id} position='relative' top='-90px'/> : null}
      {children}
    </Text>
  )
}

export const Quote = ({children, bg = 'white', borderColor = '#343434a6', noMb = false}: {children: React.ReactChild, borderColor?: string, bg?: string, noMb?: boolean}) => {
  return (
    <Flex justify='flex-start' bg={bg} m={noMb ? '20px 0 0 0' : '20px 0 20px 0'} ml='2.5%' pos='relative'>
      <Flex w='10px' borderLeft='3px solid' borderColor={borderColor} mr='10px'></Flex>
      <Flex w='calc(100% - 10px)' py='15px' pr='15px'>
        <Text fontSize={quoteFs} lineHeight='1.2' fontFamily='ui-sans-serif' fontStyle='italic'>{children}</Text>
      </Flex>
    </Flex>
  )
}