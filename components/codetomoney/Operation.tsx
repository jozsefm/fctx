import {  ListItem, Flex, UnorderedList, Image as ChakraImage } from '@chakra-ui/react'
import { Paragraph} from 'components/blog/PostElements'
import Image from 'next/image'
import { stage9score } from 'constants/scores/remix'
import { Code, ExternalLink, ImageContribution, ImageWrapper, SubScore, ulMr } from 'components/reviews/common'

export default function Operation() {
  return (
    <>
      <ImageWrapper >
        <Image priority layout='fill' src='/img/blog/remix/operation2.jpg' objectFit='cover' objectPosition='0 65%'/>
        <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px' align='center'>
          <ChakraImage className='svg' width='90px' height='90px' src='/img/blog/remix/operation.svg' />
        </Flex>
      </ImageWrapper>
      <ImageContribution><a href='https://www.freepik.com/vectors/internet' target='_blank'>Internet vector created by macrovector - www.freepik.com</a></ImageContribution>
    </>
  )
}