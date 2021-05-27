import Image from 'next/image'
import { Flex, Text, Icon, Box } from '@chakra-ui/react'
// import Svg from 'public/fullctx-round.svg'

const logoHeight = { sm: '300px' }
const logoMarginB = ['0', '0', '20px', '0']
const logoMarginT = ['5px', '5px', null]

export default function Logo(props) {
  const textFontSize = props.fontSize || '1rem'
  return (
    <Flex
      direction='row'
      align='center'
      maxW={logoHeight}
      m='0 auto'
      mb={logoMarginB}
      mt={logoMarginT}
      pos='relative'
      {...props}
    >
      <Box w='45px' pos='absolute' left='0'>
        <Image priority src='/fullctx-round.svg' width={45} height={45} alt='The logo of full context development. A frame that represents the context sorrounding development.'/>
        {/* <Svg /> */}
      </Box>
      <Text
        ml='50px'
        fontSize={textFontSize}
        fontWeight='500'
        fontFamily='Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif'
        letterSpacing='-.015em'
        pos='relative'
        top='-3px'
      >Full Context Development</Text>
    </Flex>
  )
}