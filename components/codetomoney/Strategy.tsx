import { Flex, Image as ChakraImage, Checkbox } from '@chakra-ui/react'
import Image from 'next/image'
import { ImageContribution, ImageWrapper } from 'components/reviews/common'
import { InfoBox } from 'pages/code-to-money-roadmap'

export default function Strategy() {
  return (
    <>
      <ImageWrapper>
        <Image priority layout='fill' src='/img/blog/remix/strategy1.jpg' objectFit='cover' objectPosition='0 91%'/>
        <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px' align='center'>
          <ChakraImage className='svg' width='90px' height='90px' src='/img/blog/remix/strategy.svg' />
        </Flex>
      </ImageWrapper>
      <ImageContribution><a href='https://www.freepik.com/photos/people' target='_blank'>People photo created by tirachardz - www.freepik.com</a></ImageContribution>
      <InfoBox infoBoxHeader='Checklist' expanded border='1px solid #e8e8e8' borderRadius='xl'>
        <Flex minW='100%' direction='column' align='flex-start' justify='center'>
          <Flex>
            <Checkbox size='lg'>
              Checkbox
            </Checkbox>
          </Flex>
          <Flex>
            <Checkbox size='lg'>
              Checkbox
            </Checkbox>
          </Flex>
          <Flex>
            <Checkbox size='lg'>
              Checkbox
            </Checkbox>
          </Flex>
        </Flex>
      </InfoBox>
    </>
  )
}