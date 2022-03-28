import { Flex, Image as ChakraImage } from '@chakra-ui/react'
import { Paragraph } from 'components/blog/PostElements'
import Image from 'next/image'
import { stage3score } from 'constants/scores/remix'
import { ExternalLink, ImageContribution, ImageWrapper, SubScore } from 'components/reviews/common'

export default function OrgProc() {
  return (
    <>
      <ImageWrapper>
        <Image priority layout='fill' src='/img/blog/remix/org1.jpg' objectFit='cover' objectPosition='0 57%'/>   
        <Flex pos='relative' zIndex='2' margin='0 auto' align='center'>
          <ChakraImage className='svg' width='90px' height='90px' src='/img/blog/remix/org.svg' />
        </Flex>
      </ImageWrapper>
      <ImageContribution>Photo by <a href="https://unsplash.com/@hugorrocha?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Hugo Rocha</a> on <a href="https://unsplash.com/s/photos/sticky?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Unsplash</a></ImageContribution>
      
    </>
  )
}