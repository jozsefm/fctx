import { Flex, Text } from '@chakra-ui/react'
import Head from 'components/Head'

const ContinueReading = () => {
  return (
    <Flex direction='column' justify='flex-start' align='center'>
      <Head title='Continue Reading • Full Context Development'/>
      <Text>Thanks for your interest in learning more about Full Context Software Development!</Text>
      <Text>
        This part of the book is not available for free. Consider buying an account to access it
        or if you want to enjoy similar content check out the blog or the Youtube channel.
      </Text>
      <Text>
        We hope to see you around in our communities!
      </Text>
    </Flex>
  )
}

export default ContinueReading