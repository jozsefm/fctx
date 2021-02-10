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
      <Text
      fontSize="1rem"
      fontFamily='Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif'
      fontWeight='bold'
      >FULL CONTEXT DEVELOPMENT</Text>
    </Flex>
  )
}