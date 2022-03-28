import { ListItem, Flex, Text, UnorderedList, Image as ChakraImage } from '@chakra-ui/react'
import { Paragraph, PostList } from 'components/blog/PostElements'
import Image from 'next/image'
import { stage8score } from 'constants/scores/remix'
import { ExternalLink, ImageContribution, ImageWrapper, SubScore, ulMr } from 'components/reviews/common'

export default function Delivery() {
  return (
    <>
      <ImageWrapper lessBlur>
        <Image priority layout='fill' src='/img/blog/remix/dv18.jpg' objectFit='cover' objectPosition='0 35%'/>
        <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px' align='center'>
          <ChakraImage className='svg' width='90px' height='90px' src='/img/blog/remix/delivery.svg' />
        </Flex>
      </ImageWrapper>
      <ImageContribution><a href='https://pixabay.com/illustrations/monitor-binary-binary-system-1307227/' target='_blank'>Binary System image from pixabay.com</a></ImageContribution>
    </>
  )
}