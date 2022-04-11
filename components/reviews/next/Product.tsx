import { Flex, Image as ChakraImage, Text } from '@chakra-ui/react'
import { Paragraph, Quote } from 'components/blog/PostElements'
import Image from 'next/image'
import { stage3score } from 'constants/scores/next'
import { Code, ExternalLink, ImageContribution, ImageWrapper, ProductDescription, SubScore } from 'components/reviews/common'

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
      <ProductDescription />
      <Paragraph minorNext>
        There's only a single factor that can limit your product/feature options when working on a Next.js project, which is the combination of the number of pages
        and the rendering strategy with costs.
        <Text mt='25px'>
          You can hit a build -time or even -cost wall if you go with SSG on a large-enough project with frequently updated
          content. <i>(page numbers are in the thousands.)</i> ISR
          is there to the rescue but then you have to count with the server costs of regeneration (especially on serverless providers),
          just as in the case of SSR. You need to balance these factors based on your budget to ensure the feasability of the product.
        </Text>
        <Text mt='25px'>
          As for the roadmap part, the fact that you have to custom build your product can rule out Next.js in a few cases when time-to-market is
          the top priority.
          Quick prototyping, MVP development up to Level 2 complexity and simple static sites (like company landing pages)
          can often be much more effectively delivered with purpose made tools. 
        </Text>
        <Text mt='25px'>
          However Next is not completley without merit in this regard. There are community developed packages
          to help in increasing productivity by a huge margin so your roadmap can be more tight than with a <i>truly</i> custom built
          application. <i>(No framework involved)</i>
        </Text>
      </Paragraph>
      <SubScore data={stage3score}/>
    </>
  )
}