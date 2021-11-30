import { Flex, Text, Icon, Link } from '@chakra-ui/react'
import NextLink from 'next/link'
import { VscUnlock } from 'react-icons/vsc'
import { LinkButton } from 'elements/Button'
import useExternalColorModeValue from 'hooks/useExternalColorModeValue'
import { useContext } from 'react'
import { UserContext } from 'contexts/UserProvider'
import { SiMinutemailer } from 'react-icons/si'

const lightAlt = {
  backgroundColor: '#ccc',
  borderColor: '#aaa'
}
const darkAlt = {
  backgroundColor: 'black'
}

export const ContinueReading = () => {
  const { user } = useContext(UserContext)

  return (
    <Flex direction='column' justify='flex-start' align='center' color={useExternalColorModeValue('#2f3437', '#f9f9f9')}>
      <Text textAlign='center' p='0 20px 0 45px' maxW='680px' fontSize='1.6rem' lineHeight='2.1rem'>
        I'm really happy that you'r interested in learning more about Full Context Software Development!
      </Text>
      <Text textAlign='center' m='20px 0' maxW='680px' fontSize='2rem' >🔏</Text>
      <Text textAlign='start' p='0 30px 0 45px' maxW='680px'>
        This part of the book however is not available for free. Consider buying an account to access it or if
        you want to enjoy similar content check out the blog or the (upcoming) Youtube channel. I hope to see you around in our communities!
      </Text>
      <LinkButton
        lh='38px'
        pl='30px'
        variant='outline'
        textAlign='center'
        color={useExternalColorModeValue('#777', '#d6d6d6')}
        fontWeight='500'
        fontSize='1rem'
        mt='50px'
        shadow='xl'
        bg={useExternalColorModeValue('#f5f5f5', '#171717')}
        borderColor={useExternalColorModeValue('#e0e0e0', '#171717')}
        minW='280px'
        _hover={useExternalColorModeValue(lightAlt, darkAlt)}
        _focus={useExternalColorModeValue(lightAlt, darkAlt)}
      >
        <Icon
          as={VscUnlock}
          fontSize='1.3rem'
          pos='absolute'
          top='8px'
          bottom='0'
          left='30px'
        />
        <Link
          href='/signup'
          as={NextLink}
        >UNLOCK THE FULL BOOK</Link>
      </LinkButton>
    </Flex>
  )
}

export default ContinueReading