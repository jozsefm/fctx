import { Container, useColorModeValue } from '@chakra-ui/react'

export function NewsletterSubscribe() {
  return (
    <Container
      maxW={'lg'}
      bg={useColorModeValue('white', 'whiteAlpha.100')}
      rounded={'lg'}
      p={1}
      flexDirection={'column'}>
      <iframe
        src="https://fullctxdev.substack.com/embed"
        width="480"
        height="320"
        style={{
          border: '1px solid #EEE',
          background: 'white'
        }}
        frameBorder="0"
        scrolling="no" />
    </Container>
  )
}