import { Flex, Text } from '@chakra-ui/react'
 
export default function Logo(props) {
  return (
    <Flex
      direction='column'
      align='center'
      maxW={{ sm: '250px' }}
      m='0 auto'
      {...props}
    >
      <Text fontSize="xl">Full Context Development</Text>
    </Flex>
  )
}