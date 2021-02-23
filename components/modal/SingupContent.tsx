import styled from '@emotion/styled'
import {
  ModalContent,
  ModalOverlay,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  HStack,
  VStack,
  Fade,
  Text,
  Heading,
  FormControl,
  InputGroup,
  InputLeftElement,
  Icon,
  Input,
  FormErrorMessage,
  InputRightElement,
  Button
} from '@chakra-ui/react'
import Image from 'next/image'
import { BsAt, BsShieldLock } from 'react-icons/bs'
import { CheckIcon, ViewIcon, ViewOffIcon } from '@chakra-ui/icons'
import { Ref, useCallback, useRef, useState, useContext } from 'react'
import { ModalViews } from '../../constants/singInModal'
import { login } from '../../lib/sessionClientService'
import { UserContext } from '../../contexts/UserProvider'
import { statusMap } from '../../lib/sessionResponseHelper'

const SendButtonHoverStyles = {
  bg: [
    'blue.100',
    'blue.100',
    'blue.600',
    'blue.600',
  ],
}

const BottomButtonsHoverStyles = {
  bg: 'transparent',
  textDecoration: 'underline'
}

const BottomButtonsFocusStyles = {
  outline: 'none'
}

const BottomButtonsActiveStyles = {
  bg: 'transparent',
  pos: 'relative',
  bottom: '-1px'
}

const SigninModalContent = ({ onNavigation, onModalClose }) => {
  const { user, loggedIn, loggedOut } = useContext(UserContext)
  const [showPw, setShowPw] = useState(false)
  const [isEmailValid, setIsEmailValid] = useState(true)
  const [isEmailValidated, setIsEmailValidated] = useState(false)
  const [isPasswordValid, setIsPasswordValid] = useState(true)
  const [isPasswordValidated, setIsPasswordValidated] = useState(false)
  const emailRef: Ref<HTMLInputElement> = useRef()
  const passwordRef: Ref<HTMLInputElement> = useRef()

  const onConfirmationNavigation = useCallback(() => {
    onNavigation(ModalViews.CONFIRM_VIEW)
  }, [onNavigation])
  
  const onSend = useCallback(async () => {
    const email = emailRef.current.value
    const password = passwordRef.current.value
    const result = await login({ email, password })
    if (result.status === statusMap.LOGGEDIN) {
      loggedIn(result.userName)
      onModalClose()
    }
  }, [emailRef, passwordRef, onModalClose])
  
  return (
    <>
      <ModalHeader>
        <ModalCloseButton />
        <HStack justify='center' >
          <Image src='/favicon-small3.png'
            alt='The logo of full context development. A frame that represents the context sorrounding development.'
            width={32}
            height={32}
          />
          <Text fontFamily='Inter' letterSpacing='-.015em'>Full Context Development</Text>
        </HStack>
      </ModalHeader>

      <ModalBody mt='-15px'>
        <Fade in={true} >
          <VStack justify='center'  mb='-5px'>
            <Heading as='h3' size='sm' >SIGN IN</Heading>
            <FormControl id="email" isRequired isInvalid={!isEmailValid}>
              <InputGroup mt='10px'>
                <InputLeftElement
                  pointerEvents="none"
                  children={<Icon as={BsAt} w='1.2rem' h='1.2rem' color='gray.400' />}
                />
                <Input
                  backgroundColor='white'
                  pr="4.5rem"
                  type='email'
                  placeholder="Email address"
                  color='black'
                  //borderColor='black'
                  required
                  ref={emailRef}
                  // onBlur={setEmailValidity}
                  // _placeholder={inputPlaceholderStyles}
                />
              </InputGroup>
              <FormErrorMessage>The email address is missing or invalid</FormErrorMessage>
            </FormControl>
            <FormControl id="password" isRequired isInvalid={!isPasswordValid}>
              <InputGroup mt='10px' mb='10px'>
                <InputLeftElement
                  pointerEvents="none"
                  children={<Icon as={BsShieldLock} w='1.2rem' h='1.2rem' color='gray.400' />}
                />
                <Input
                  backgroundColor='white'
                  colorScheme='white'
                  pr="5.8rem"
                  type={showPw ? "text" : "password"}
                  placeholder="Password"
                  color='black'
                  //borderColor='black'
                  //borderColor={isEmailValidated && isEmailValid ? '#31FF91' : 'white'}
                  required
                  ref={passwordRef}
                  //onChange={setPasswordValidity}
                  //_placeholder={inputPlaceholderStyles}
                />
                <InputRightElement width={isPasswordValidated && isPasswordValid ? '5.4rem' : '4.5rem'}>
                  <Button
                    h="1.75rem"
                    size="sm"
                    // onClick={handleShowPasswordClick}
                    _hover={{ color: 'black' }}>
                    {showPw ? <ViewOffIcon w={5} h={5}/> : <ViewIcon w={5} h={5}/>}
                  </Button>
                  {isPasswordValidated && isPasswordValid && <CheckIcon color="#31FF91"  ml='5px'/>}
                </InputRightElement>
              </InputGroup>
              <FormErrorMessage>The password is missing or invalid</FormErrorMessage>
            </FormControl>
            <Button
              size='sm'
              fontSize='1.1rem'
              w='100%'
              h='40px'
              rounded='md'
              color={['white', 'white', 'white', 'white']}
              bg='#64acff'
              _hover={SendButtonHoverStyles}
              onClick={onSend}
            >
              SEND
            </Button>
          </VStack>
        </Fade>
      </ModalBody>

      <ModalFooter mb='5px'>
        <HStack justify='space-between' w='100%' p='0 5px'>
          <Button
            size='sm'
            bg='transparent'
            _hover={BottomButtonsHoverStyles}
            _focus={BottomButtonsFocusStyles}
            _active={BottomButtonsActiveStyles}>
            <Text fontSize={12} color='#6f6f6f;' fontWeight='bold'>Forgot password ➞</Text>
          </Button>
          <Button
            size='sm'
            bg='transparent'
            onClick={onConfirmationNavigation}
            _hover={BottomButtonsHoverStyles}
            _focus={BottomButtonsFocusStyles}
            _active={BottomButtonsActiveStyles}>
            <Text fontSize={12} color='#6f6f6f;' fontWeight='bold'>Resend confirmation ➞</Text>
          </Button>
        </HStack>
      </ModalFooter>
    </>
  )
}

export default SigninModalContent