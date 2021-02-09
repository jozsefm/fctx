import { Flex, Text, Icon, Image, Box } from '@chakra-ui/react'
 
export default function Logo(props) {
  return (
    <Flex
      direction='row'
      align='center'
      maxW={{ sm: '300px' }}
      m='0 auto'
      {...props}
    > <Box w='30px' mr='10px'><img src='icon.svg' alt='The logo of full context development. A frame that represents the context sorrounding development.'/></Box>
      <Text fontSize="xl">Full Context Development</Text>
    </Flex>
  )
}