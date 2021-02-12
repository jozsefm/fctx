import Image from 'next/image'
import { Flex, Text, Icon, Box } from '@chakra-ui/react'
 
export default function Logo(props) {
  return (
    <Flex
      direction='row'
      align='center'
      maxW={{ sm: '300px' }}
      m='0 auto'
      {...props}
    > <Box w='30px' mr='10px'><Image src='/icon.svg' alt='The logo of full context development. A frame that represents the context sorrounding development.' width={30} height={30}/></Box>
      <Text
      fontSize="20px"
      fontWeight='600'
      fontFamily='Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif'
      >Full Context Development</Text>
    </Flex>
  )
}