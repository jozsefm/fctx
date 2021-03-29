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
  Button,
  Box,
  Checkbox,
} from '@chakra-ui/react'
import Image from 'next/image'
import { BsAt, BsShieldLock } from 'react-icons/bs'
import { VscOrganization } from 'react-icons/vsc'
import { CheckIcon, ViewIcon, ViewOffIcon } from '@chakra-ui/icons'
import { Ref, useCallback, useRef, useState, useContext } from 'react'
import { ModalViews } from '../../constants/singInModal'
import { login } from '../../lib/sessionClientService'
import { UserContext } from '../../contexts/UserProvider'
import { CLIENT_ERROR, statusMap } from '../../lib/sessionResponseHelper'
import { useEmailValidation } from 'hooks/useEmailValidation'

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

const ErrorMessage = styled(Text)`
  &::after{
    content: '';
    display: block;
    width: 65px;
    position: absolute;
    right: 1.25vw;
    bottom: 23px;
    border-bottom: 17px solid #ffb6b6;
    z-index: -1;
    transform: skewX(-15deg);
  }

  &.other-error::after {
    content: none;
  }
`

const AdminCheckbox = styled(Checkbox)`
  .chakra-checkbox__control:not([data-checked]) {
    background-color: white;
  }
`

const LogInModalContent = ({ onNavigation, onModalClose }) => {
  const { user, loggedIn, loggedOut } = useContext(UserContext)
  const [ isAdmin, setIsAdmin ] = useState(false)
  const [ showPw, setShowPw ] = useState(false)
  const [ isPasswordValid, setIsPasswordValid ] = useState(true)
  const [ errorMessage, setErrorMessage ] = useState('')
  const [ loginProgress, setLoginProgress ] = useState(false)
  const handleShowPasswordClick = useCallback(() => setShowPw(!showPw), [showPw])
  const emailRef: Ref<HTMLInputElement> = useRef()
  const passwordRef: Ref<HTMLInputElement> = useRef()
  const [ isEmailValid, ,setEmailValidity ] = useEmailValidation(emailRef)

  const onConfirmationNavigation = useCallback(() => {
    onNavigation(ModalViews.CONFIRM_VIEW)
  }, [onNavigation])

  const onForgotNavigation = useCallback(() => {
    onNavigation(ModalViews.FORGOT_VIEW)
  }, [onNavigation])

  const setPasswordValidity = useCallback(() => {
    const password = passwordRef.current?.value
    setIsPasswordValid(Boolean(password && password.length))
  }, [passwordRef])

  const onSend = useCallback(async () => {
    setErrorMessage('')
    const email = emailRef.current.value
    const password = passwordRef.current.value
    if (email && password && isEmailValid && isPasswordValid) {
      setLoginProgress(true)
      const result = await login({ email, password })
      setLoginProgress(false)
      if (result.status === statusMap.LOGGEDIN) {
        loggedIn(result.userName)
        onModalClose()
      } else if (result.status === statusMap.ERROR) {
        setErrorMessage(result.message)
      }
    } else {
      setEmailValidity()
      setPasswordValidity()
    }
  }, [emailRef, passwordRef, onModalClose])

  const onPasswordFocus = useCallback(() => {
    setErrorMessage('')
    const password = passwordRef.current?.value
    if (!(password && password.length)) {
      setIsPasswordValid(true)
    }
  }, [passwordRef])

  const onEmailFocus = useCallback(() => {
    setErrorMessage('')
  }, [])

  const onCheckboxChange = useCallback((event) => {
    setIsAdmin(event.target.checked)
  }, [])
  
  return (
    <>
      <ModalHeader>
        <ModalCloseButton />
        <HStack justify='center' >
          <Image src='/favicon-small3.png'
            alt='The logo of full context development. A frame that represents the context sorrounding development.'
            width={32}
            height={32}
            priority
          />
          <Text fontFamily='Inter' letterSpacing='-.015em'>Full Context Development</Text>
        </HStack>
      </ModalHeader>

      <ModalBody mt='-15px'>
        <VStack justify='center'  mb='-5px'>
          <Heading as='h3' size='sm' >LOG IN</Heading>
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
                required
                ref={emailRef}
                onFocus={onEmailFocus}
                onBlur={setEmailValidity}
              />
            </InputGroup>
            <FormErrorMessage>The email address is invalid</FormErrorMessage>
          </FormControl>
          {isAdmin ? (
            <FormControl id="team" isRequired isInvalid={!isPasswordValid}>
              <InputGroup mt='10px'>
                <InputLeftElement
                  pointerEvents="none"
                  children={<Icon as={VscOrganization} w='1.2rem' h='1.2rem' color='gray.400' />}
                />
                <Input
                  backgroundColor='white'
                  pr="4.5rem"
                  type='email'
                  placeholder="Team name/id"
                  color='black'
                  required
                  ref={emailRef}
                  onFocus={onEmailFocus}
                  onBlur={setEmailValidity}
                />
              </InputGroup>
              <FormErrorMessage>The email address is invalid</FormErrorMessage>
            </FormControl>
          ) : null}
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
                required
                onFocus={onPasswordFocus}
                ref={passwordRef}
              />
              <InputRightElement width='4.5rem'>
                <Button
                  h="1.75rem"
                  size="sm"
                  onClick={handleShowPasswordClick}
                  _hover={{ color: 'black' }}>
                  {showPw ? <ViewOffIcon w='1.2rem' h='1.2rem'/> : <ViewIcon w='1.2rem' h='1.2rem'/>}
                </Button>
              </InputRightElement>
            </InputGroup>
            <FormErrorMessage>The password is missing</FormErrorMessage>
          </FormControl>
          <Box w='100%' mb='12px'>
            <AdminCheckbox color='#6f6f6f' isChecked={isAdmin} onChange={onCheckboxChange} >This is a team administrator account</AdminCheckbox>
          </Box>
          {Boolean(errorMessage) && (<Box mb='0.5rem' textAlign='center' pos='relative'>
            <ErrorMessage 
              color='#000' 
              fontWeight='bold' 
              fontSize='0.9rem' 
              className={errorMessage !== CLIENT_ERROR ? 'other-error' : null}>
              {errorMessage}
            </ErrorMessage>
          </Box>)}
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
            isLoading={loginProgress}
            loadingText="In progress"
          >
            SEND
          </Button>
        </VStack>
        
      </ModalBody>

      <ModalFooter mb='5px'>
        <HStack justify='space-between' w='100%' p='0 5px'>
          <Button
            size='sm'
            bg='transparent'
            onClick={onForgotNavigation}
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

export default LogInModalContent