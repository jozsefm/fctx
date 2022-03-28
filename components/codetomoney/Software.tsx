import { ListItem, Flex, UnorderedList, Image as ChakraImage } from '@chakra-ui/react'
import { Paragraph, PostList } from 'components/blog/PostElements'
import Image from 'next/image'
import { stage6score } from 'constants/scores/remix'
import { Code, ExternalLink, ImageContribution, ImageWrapper, SubScore, ulMr } from 'components/reviews/common'

export default function Software() {
  return (
    <>
      <ImageWrapper overlay='#00000087'>
        <Image priority layout='fill' src='/img/blog/remix/software1.jpg' objectFit='cover' objectPosition='0 51%'/>
        <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px' align='center'>
          <ChakraImage className='svg' width='90px' height='90px' src='/img/blog/remix/software.svg' />
        </Flex>
      </ImageWrapper>
      <ImageContribution><a href='https://www.freepik.com/photos/methodology' target='_blank'>Methodology photo created by rawpixel.com - www.freepik.com</a></ImageContribution>
    </>
  )
}