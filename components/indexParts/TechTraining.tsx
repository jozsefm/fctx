import { Flex, Text, Image, Heading } from '@chakra-ui/react'

const sloganFontSize = { base: '1.7rem', md: '34px' }
const bluText = { color: '#5686ff' }
const unlikeStyle = { ...bluText, textShadow: `0 0 3px ${bluText.color}` }
const wrapperMb = { base: '90px', md: '240px' }
const fontSizes = ['2.7rem', '2.9rem', '65px', '65px']
const headingLh = ['2.8rem', '3.1rem', '68px', '68px']
const titleMinH = { base: '110px', md: 'none' }

const sectionBg: any = {
  background: [['#212020', '-webkit-radial-gradient(center, #111e2e, #212020)', '-moz-radial-gradient(center, #111e2e, #212020)', 'radial-gradient(ellipse at center, #122031, #212020)']]
}

export default function BelowFold1() {

  return (
    <>
      <Flex w='100%' minH='102vh' direction='column' align='center' justify='flex-start' mb={wrapperMb} sx={sectionBg}>
        <Flex w='100%' maxW='1200px' direction='column' justify='center' align='center'>
          <Heading
            maxW='1200px'
            minH={titleMinH}
            as='h3'
            mt='150px'
            mb='10px'
            color='white'
            textAlign='center'
            letterSpacing='-1px'
            lineHeight={headingLh}
            fontSize={fontSizes}
            fontWeight='700'
            pb='20px'
          >
            This is <span style={unlikeStyle}>not</span> your regular tutorial
          </Heading>
        </Flex>
        <Flex w='100%' maxW='1200px' direction='column' justify='center' align='center'>
          <Text
            mb='130px'
            as='h3'
            mx='140px'
            textAlign='center'
            fontSize={sloganFontSize}
            fontWeight='700'
            color='white'
            lineHeight='1.2'
            letterSpacing='-1px'
          >
            While taking the roundtrip from code to money you will acquire <span style={unlikeStyle}>timeless</span> and <span style={unlikeStyle}>technology independent</span> skills
          </Text>
        </Flex>
        <Flex w='100%' maxW='1200px' direction='row' justify='space-between' align='center' mb='60px'>
          <Flex w='35%' pos='relative'>
            <Flex w='180px' minW='180px'>
              <Text fontSize='8rem' lineHeight='5rem' color='#61dd8d14' fontWeight='bold' mr='30px' pos='relative' left='10px' top='10px'>#1</Text>
            </Flex>
            <Flex w='80px' pos='absolute' left='140px' bottom='10px'>
              <Image src='/skills/icon/analyze.svg' w='80px'/>
            </Flex>
            <Flex w='auto'  ml='80px'>
              <Text fontSize='2.5rem' color='#61dd8d' fontWeight='bold' mr='30px' textShadow='0px 0px 7px #068734'>Analyze</Text>
            </Flex>
          </Flex>
          <Flex w='65%'>
            <Text color={bluText.color} fontWeight='700' fontSize='1.2rem' mx='100px'>How a language, framework, architecture style, coding convention or anything in between will influence the profit made by your project</Text>
          </Flex>
        </Flex>
        <Flex w='100%' maxW='1200px' direction='row' justify='space-between' align='center' mb='60px'>
          <Flex w='35%' pos='relative'>
            <Flex w='180px' minW='180px'>
              <Text fontSize='8rem' lineHeight='5rem' color='#ff436114' fontWeight='bold' mr='30px' pos='relative' left='10px' top='10px'>#2</Text>
            </Flex>
            <Flex w='80px' pos='absolute' left='140px' bottom='10px'>
              <Image src='/skills/icon/eval.svg' w='80px'/>
            </Flex>
            <Flex w='auto'  ml='80px'>
              <Text fontSize='2.5rem' color='#ff4361' fontWeight='bold' mr='30px' textShadow='0px 0px 7px #8f1629'>Evaluate</Text>
            </Flex>
          </Flex>
          <Flex w='65%'>
            <Text color={bluText.color} fontWeight='700' fontSize='1.2rem' mx='100px'>If changing the tech stack, optimizing application performance, refactoring the codebase or merging the latest pull request is the right thing to do from all perspectives</Text>
          </Flex>
        </Flex>
        <Flex w='100%' maxW='1200px' direction='row' justify='space-between' align='center'>
          <Flex w='35%' pos='relative'>
            <Flex w='180px' minW='180px'>
              <Text fontSize='8rem' lineHeight='5rem' color='#5686ff14' fontWeight='bold' mr='30px' pos='relative' left='10px' top='10px'>#3</Text>
            </Flex>
            <Flex w='80px' pos='absolute' left='140px' bottom='10px'>
              <Image src='/skills/icon/align.svg'/>
            </Flex>
            <Flex w='auto'  ml='80px'>
              <Text fontSize='2.5rem' color='#5686ff' fontWeight='bold' mr='30px' textShadow='0px 0px 7px #0d52ff'>Align</Text>
            </Flex>
          </Flex>
          <Flex w='65%'>
          <Text color={bluText.color} fontWeight='700' fontSize='1.2rem' mx='100px'>Both your everyday coding practices and major technical decisions with the business goals of the company over the full lifetime of a project</Text>
          </Flex>
        </Flex>
      </Flex>
    </>
  )
}