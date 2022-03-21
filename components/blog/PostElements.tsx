import { Text, Box, Flex, Icon, UnorderedList } from '@chakra-ui/react'
import { TextProps } from '@chakra-ui/layout'
import styled from '@emotion/styled'
import React from 'react'
import { FaHashtag } from 'react-icons/fa'
import { ulMr } from 'components/reviews/common'

const starterTextW = {base: '95%', md: '100%'}
const textW90 = {base: '95%', md: '100%'}
const textP20 = {base: '0 20px', md: '0'}
const postHeadingFs = {base: '2rem'}
const paragraphFs = { base: '18px' }
const paragraphLh = { base: '30px' }
const quoteFs = { base: '1.075rem', md: '1.2rem' }
const headingPl = {
  base: 'calc(2.5% + 20px)',
  md: '0'
}
const hashHover = {
  '&:hover .hash': {
    color: 'inherit'
  }
}

// for some freakin' reason the normal, generated emotion css class randomly doesn't appear on some of these paragraps
// whatever I do, even though it's the exact same component as the others. This is workaround to apply the margin  
const FixCssBug: any = styled.section`
  display: ${({display} : any) => {
    return display ? display : 'flex' 
  }};
  ${({update} : any) => {
  return update
    ? `
        background: #f3f6fb;
        margin-bottom: 15px;
        width: 95%;
        margin: 0 auto 15px auto;

        & > p {
          padding-left: 9px;
          padding-right: 9px;
        }

        @media screen and (min-width: 48em) {
          width: 103%;
          padding-left: 10px;
          padding-right: 10px;
          margin: 0 0 15px 0;
          left: -10px;
          position: relative;
          
          & > P {
            padding-left: 0;
            padding-right: 0;
          }
        }
      `
    : null
  }};
  justify-content: center;
`

const updateMap: any = {}

const getUpdate = (update) => {
  if (!updateMap[update]) {
    updateMap[update] = {
      content: `"Update: ${update}"`,
      display: 'block',
      position: 'absolute',
      color: '#000000d1',
      background: '#f8f8f8',
      top: '-33px',
      left: '-1px',
      fontSize: '0.7rem',
      lineHeight: '0.9rem',
      padding: '1px 3px',
      fontWeight: 'bold',
      border: '1px solid #d7d7d7',
      borderRadius: '5px',
      whiteSpace: 'nowrap',
    }
  }
  return updateMap[update]
}

export const Paragraph = ({children, display = null, postStarter, minorNext, update = null, ...rest}: {children: any, display?: any, postStarter?: boolean, minorNext?: boolean, update?: string } & TextProps) => {
  return (
    <FixCssBug display={display} update={update}>
      <Text textAlign='start' fontSize={paragraphFs} color='rgb(18, 18, 18)' lineHeight={paragraphLh} mb={update ? '8px': minorNext ? '40px' : '48px'} w={postStarter ? starterTextW : textW90} p={textP20} mx='auto' mt={update ? '8px' : null} _before={update ? getUpdate(update) : null} position={update ? 'relative' : null} {...rest}>{children}</Text>
    </FixCssBug>
  )
}

export const PostHeading = ({children, as = 'h2', display = null, id = null, postStarter, ...rest}: {children: any, as?: any, display?: any, id?: any, postStarter?: boolean} & TextProps) => {
  return (
    <Text {...rest} textAlign='start' fontSize={postHeadingFs} fontWeight='700' lineHeight='1.05' mb='15px' w={postStarter ? starterTextW : '100%'} as={id ? 'a' : as} display={display ? display : postStarter ? 'block' : id ? 'block' : null} px={headingPl} href={id? `#${id}` : null} sx={hashHover}>
      {id && !postStarter ? <Box className='hash' w='0' h='0' pos='relative' color='#8181818f'>
        <Icon fontSize='1.1rem' position='absolute' left='-25px' top='4px' as={FaHashtag}/>
      </Box> : null}
      {id ? <Box id={id} position='relative' top='-90px'/> : null}
      {children}
    </Text>
  )
}

export const Quote = ({children, bg = 'white', borderColor = '#343434a6', noMb = false}: {children: React.ReactChild, borderColor?: string, bg?: string, noMb?: boolean}) => {
  return (
    <Flex justify='flex-start' bg={bg} m={noMb ? '35px 0 0 0' : '35px 0 35px 0'} ml='2.5%' pos='relative'>
      <Flex w='10px' borderLeft='3px solid' borderColor={borderColor} mr='10px'></Flex>
      <Flex w='calc(100% - 10px)' py='15px' pr='15px'>
        <Text fontSize={quoteFs} lineHeight='1.2' fontFamily='ui-sans-serif' fontStyle='italic'>{children}</Text>
      </Flex>
    </Flex>
  )
}

export const PostList = ({ children, minor = false, noMb = false }) => {
  return (
    <Flex justify='flex-start'>
      <UnorderedList pl='10px' ml='30px' mr={ulMr} my={!noMb ? minor ? '25px': '50px' : null} mb={noMb? '0' : null} mt={noMb? minor ? '25px': '50px' : null} spacing={4} lineHeight={1.5}>
        { children }
      </UnorderedList>
    </Flex>
  )
}