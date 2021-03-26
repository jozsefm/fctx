import Image from 'next/image'
import { Flex, Text, Icon, Box } from '@chakra-ui/react'
// import Svg from 'public/fullctx-round.svg'

export default function Logo(props) {
  return (
    <Flex
      direction='row'
      align='center'
      maxW={{ sm: '300px' }}
      m='0 auto'
      {...props}
    >
      <Box w='24px' mr='15px' ml='10px' pos='relative' bottom='-2px'>
        <Image priority src='/icon.svg' width={30} height={30} alt='The logo of full context development. A frame that represents the context sorrounding development.'/>
        {/* <Svg /> */}
      </Box>
      <Text
      fontSize="1rem"
      fontWeight='500'
      fontFamily='Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif'
      letterSpacing='-.015em'
      >Full Context Development</Text>
    </Flex>
  )
}