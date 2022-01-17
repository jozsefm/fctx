import { Flex, Text, Image } from '@chakra-ui/react'
import { darkTextColor } from 'constants/styles/commonStyles'

const sloganFontSize = { base: '1.7rem', md: '34px' }
const bluText = { color: '#5686ff' }
const unlikeStyle = { ...bluText, textShadow: `0 0 3px ${bluText.color}` }
const wrapperMb = { base: '90px', md: '240px' }
const fontSizes = ['2.7rem', '2.9rem', '65px', '65px']
const headingLh = ['2.8rem', '3.1rem', '68px', '68px']

export default function BelowFold3() {
  return (

      <Flex w='100%' minH='85vh' direction='row' align='flex-start' justify='center' mb={wrapperMb} pt='120px'>
        <Flex w='100%' direction='row' maxW='70%' align='flex-start' justify='flex-start' >
          <Flex w='50%' direction='column' justify='flex-start' align='flex-start'>
            <Image w='95%' src='/business/business4.jpg' />
          </Flex>
          <Flex w='50%' direction='column' justify='center' align='center'>
            <Text
              mb='50px'
              as='h3'
              textAlign='center'
              fontSize={sloganFontSize}
              lineHeight='1.2'
              fontWeight='700'
              color={darkTextColor}
              letterSpacing='-1px'
            >
              Handling the business side of software development is usually <span style={unlikeStyle}>hard</span> and frustrating for programmers
            </Text>
            <Text
              as='h3'
              textAlign='center'
              fontSize={sloganFontSize}
              lineHeight='1.2'
              fontWeight='700'
              color={darkTextColor}
              letterSpacing='-1px'
            >
              It's time to change that!
            </Text>
          </Flex>
        </Flex>
      </Flex>
  )
}