import { Flex, Image as ChakraImage } from '@chakra-ui/react'
import { Paragraph, Quote } from 'components/blog/PostElements'
import Image from 'next/image'
import { stage4score} from 'constants/scores/remix'
import { Code, ExternalLink, ImageContribution, ImageWrapper, SubScore } from 'components/reviews/common'

export default function Product() {
  return (
    <>
      <ImageWrapper>
        <Image priority layout='fill' src='/img/blog/remix/product11.jpg' objectFit='cover' objectPosition='0 49%'/>
        <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px' align='center'>
          <ChakraImage className='svg' width='90px' height='90px' src='/img/blog/remix/product.svg' />
        </Flex>
      </ImageWrapper>
      <ImageContribution><a href='https://www.freepik.com/vectors/infographic' target='_blank'>Infographic vector created by freepik - www.freepik.com</a></ImageContribution>
    </>
  )
}