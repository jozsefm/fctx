import { Flex, Text, Button } from '@chakra-ui/react'
import { UnlockIcon } from '@chakra-ui/icons'
import Head from 'components/Head'

const ContinueReading = () => {
  return (
    <Flex direction='column' justify='flex-start' align='center' pointerEvents='auto'>
      <Head title='Continue Reading • Full Context Development' />
      <Text textAlign='start' p='0 20px 0 45px' maxW='700px' fontSize='1.6rem' lineHeight='2.1rem' mt='calc(50vh - 250px)'>We are really happy that you are interested in learning more about Full Context Software Development!</Text>
      <Text textAlign='center' m='15px 0' maxW='700px' fontSize='2rem' >🔏</Text>
      <Text textAlign='start' p='0 30px 0 45px' maxW='700px'>
        This part of the book however is not available for free. Consider buying an account to access it
        or if you want to enjoy similar content check out the blog or the Youtube channel. We hope to see you around in our communities!
      </Text>
      <Button variant='outline' textAlign='center' color='#777' fontWeight='500' fontSize='1rem' m='30px 0' shadow='xl' bg='#f5f5f5' border='1px solid #e0e0e0' minW='200px'>
       <UnlockIcon mr='5px'/> GET THE BOOK
      </Button>
    </Flex>
  )
}

export default ContinueReading