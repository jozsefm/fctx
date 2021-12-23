import { Flex, Text } from '@chakra-ui/react'
import XvsY from 'components/XvsY'
import { ParallaxProvider, Parallax } from 'react-scroll-parallax'

const sloganFontSize = { base: '1.7rem', md: '34px' }
const bluText = { color: '#5686ff' }
const unlikeStyle = { ...bluText, textShadow: `0 0 3px ${bluText.color}` }
const wrapperMb = { base: '90px', md: '240px' }

export default function BelowFold2() {
  return (
    <ParallaxProvider>
      <Flex w='100%' minH='102vh' direction='column' align='center' justify='flex-start' mb={wrapperMb} bg='#212020'>
        <Flex w='100%' maxW='1100px' direction='column' justify='center' align='center' pos='sticky' top='65px' zIndex='1'>
          <Text
            mt='80px'
            mb='50px'
            as='h3'
            mx='140px'
            textAlign='center'
            fontSize={sloganFontSize}
            fontWeight='700'
            color='white'
            lineHeight='1.2'
            letterSpacing='-1px'
          >
            You will learn how to decide which one of these is objectively the best
            choice in <span style={unlikeStyle}>your situation</span>
          </Text>
        </Flex>
        <Flex direction='column' w='100%' mt='40px' zIndex='0'>
          <Flex w='100%'>
            <Flex w='33.333%' justify='center'>
              <Parallax speed={30}>
                <XvsY
                  w='300px'
                  h='120px'
                  xW='65px'
                  xH='120px'
                  yW='107px'
                  yH='120px'
                  xSrc='/logos/java.png'
                  ySrc='/logos/c-sharp.png'
                  filter='grayscale(.7)'
                  tMr='20px'
                  tMl='20px'
                />
              </Parallax>
            </Flex>
            <Flex w='33.333%' justify='center'>
              <Parallax speed={10}>
                <XvsY
                  w='500px'
                  h='100px'
                  xW='200px'
                  xH='100px'
                  yW='210px'
                  yH='60px'
                  xSrc='/logos/reactjs.svg'
                  ySrc='/logos/angular.png'
                  tMr='20px'
                  xTop='-2px'
                  filter='grayscale(.7)'
                />
              </Parallax>
            </Flex>
            <Flex w='33.333%' justify='center'>
              <Parallax  speed={60}>
                <XvsY
                  w='400px'
                  h='120px'
                  xW='114px'
                  xH='70px'
                  yW='220px'
                  yH='120px'
                  xSrc='/logos/aws2.png'
                  ySrc='/logos/gcp.png'
                  filter='grayscale(.6)'
                  tMl='30px'
                />
              </Parallax>
            </Flex>
          </Flex>
        </Flex>
        <Flex direction='column' w='100%' mt='80px' zIndex='0'>
          <Flex w='100%'>
            <Flex w='25%' justify='center' pos='relative' right='0px'>
              <Parallax  speed={10}>
                <Flex w='60px' h='60px' bg='#ffffff7f'/>
              </Parallax>
            </Flex>
            <Flex w='25%' justify='center'>
              <Parallax speed={5}>
                <Flex w='60px' h='60px' bg='#ffffff7f'/>
              </Parallax>
            </Flex>
            <Flex w='25%' justify='center' pos='relative' right='60px'>
              <Parallax  speed={5}>
                <Flex w='60px' h='60px' bg='#ffffff7f'/>
              </Parallax>
            </Flex>
            <Flex w='25%' justify='center' pos='relative' right='60px'>
              <Parallax  speed={100}>
                <Flex w='60px' h='60px' bg='#ffffff7f'/>
              </Parallax>
            </Flex>
          </Flex>
        </Flex>
        <Flex direction='column' w='100%' mt='100px' zIndex='0'>
          <Flex w='100%'>
            <Flex w='33.333%' justify='center'>
              <Parallax  speed={2}>
                <Flex w='60px' h='60px' bg='#ffffff7f'/>
              </Parallax>
            </Flex>
            <Flex w='33.333%' justify='center' pos='relative' right='50px'>
              <Parallax speed={1}>
                <Flex w='60px' h='60px' bg='#ffffff7f'/>
              </Parallax>
            </Flex>
            <Flex w='33.333%' justify='center'>
              <Parallax  speed={10}>
                <Flex w='60px' h='60px' bg='#ffffff7f'/>
              </Parallax>
            </Flex>
          </Flex>
        </Flex>
        <Flex direction='column' w='100%' mt='100px' zIndex='0'>
          <Flex w='100%'>
            <Flex w='33.333%' justify='center'  pos='relative' left='30px'>
              <Parallax speed={20}>
                <Flex w='60px' h='60px' bg='#ffffff7f'/>
              </Parallax>
            </Flex>
            <Flex w='33.333%' justify='center' pos='relative' bottom='50px'>
              <Parallax speed={40}>
                <Flex w='60px' h='60px' bg='#ffffff7f'/>
              </Parallax>
            </Flex>
            <Flex w='33.333%' justify='center'>
              <Parallax  speed={50}>
                <Flex w='60px' h='60px' bg='#ffffff7f'/>
              </Parallax>
            </Flex>
          </Flex>
        </Flex>
        <Flex direction='column' w='100%' mt='100' zIndex='0'>
          <Flex w='100%'>
            <Flex w='25%' justify='center' pos='relative' right='0px'>
              <Parallax  speed={10}>
                <Flex w='60px' h='60px' bg='#ffffff7f'/>
              </Parallax>
            </Flex>
            <Flex w='25%' justify='center'>
              <Parallax speed={50}>
                <Flex w='60px' h='60px' bg='#ffffff7f'/>
              </Parallax>
            </Flex>
            <Flex w='25%' justify='center' pos='relative' right='60px'>
              <Parallax  speed={50}>
                <Flex w='60px' h='60px' bg='#ffffff7f'/>
              </Parallax>
            </Flex>
            <Flex w='25%' justify='center' pos='relative' right='60px'>
              <Parallax  speed={100}>
                <Flex w='60px' h='60px' bg='#ffffff7f'/>
              </Parallax>
            </Flex>
          </Flex>
        </Flex>
      </Flex>
    </ParallaxProvider>
  )
}