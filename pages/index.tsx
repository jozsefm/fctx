import Head from '../components/Head'
import { useContext } from 'react'
import { UserContext } from 'contexts/UserProvider'
import { Flex, Heading } from '@chakra-ui/react'

const fontSizes = ['3rem', '3rem', '65px', '80px']

export default function Index() {
  const { user } = useContext(UserContext)
  return (
    <>
      <Head />
      {!user.loggedIn && (
        <Flex
          h='calc(100vh - 146px)'
          w='100%'
          bg='transparent'
          mt='10px'
        >
          <Heading
            as='h1'
            color='white'
            textAlign='center'
            letterSpacing='1px'
            fontFamily='Poppins, sans-serif'
            fontSize={fontSizes}
            fontWeight='bold'
            m='10px 0'
            textDecoration='none'
            bg='linear-gradient(-70deg,#a2facf,#64acff)'
            bgClip='text'
            {...({
              ['-webkit-background-clip']: 'text',
              ['-webkit-text-fill-color']: 'transparent',
              ['-box-decoration-break']: 'clone',
            })}
          >Full Context Software Development</Heading>
        </Flex>
      )}
      {user.loggedIn && (
        <Flex
          h='calc(100vh - 146px)'
          w='100%'
          bg='transparent'
          mt='10px'
          justify='center'
        >
          <Heading
            as='h1'
            color='white'
            textAlign='center'
            letterSpacing='1px'
            fontFamily='Poppins, sans-serif'
            fontSize={fontSizes}
            fontWeight='bold'
            m='10px 0'
            textDecoration='none'
            bg='linear-gradient(-70deg,#a2facf,#64acff)'
            bgClip='text'
            {...({
              ['-webkit-background-clip']: 'text',
              ['-webkit-text-fill-color']: 'transparent',
              ['-box-decoration-break']: 'clone',
            })}
          >Welcome Inside Developer</Heading>
        </Flex>
      )}
    </>
  )
}