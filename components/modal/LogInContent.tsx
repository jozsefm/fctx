import styled from '@emotion/styled'
import {
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  HStack,
  VStack,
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
  Tooltip,
  useBreakpointValue,
} from '@chakra-ui/react'
import Image from 'next/image'
import { BsAt, BsShieldLock, BsBuilding } from 'react-icons/bs'
import { VscOrganization } from 'react-icons/vsc'
import { ViewIcon, ViewOffIcon, InfoOutlineIcon } from '@chakra-ui/icons'
import { Ref, useCallback, useRef, useState, useContext, useEffect, useMemo } from 'react'
import { ModalViews } from '../../constants/singInModal'
import { login } from '../../lib/services/sessionClientService'
import { UserContext } from '../../contexts/UserProvider'
import { SESSION_ERROR, statusMap } from '../../lib/services/sessionResponseHelper'
import { useEmailValidation } from 'hooks/useEmailValidation'
import { normalize } from 'lib/normalizeString'
import { AdminCheckbox } from 'elements/AdminCheckbox'
import { TextButtonsActiveStyles, TextButtonsFocusStyles, TextButtonsHoverStyles } from 'elements/Button'
import { useRouter } from 'next/router'

const SendButtonHoverStyles = {
  bg: [
    'blue.100',
    'blue.100',
    'blue.600',
    'blue.600',
  ],
}

const showPasswordHoverStyle = {
  color: 'black'
}

const ErrorMessage = styled(Text)`
  &::after{
    content: '';
    display: block;
    width: 55px;
    position: absolute;
    left: 4.5vw;
    bottom: 23px;
    border-bottom: 17px solid #ffb6b6;
    z-index: -1;
    transform: skewX(-15deg);
  }

  &.other-error::after {
    content: none;
  }
`

const LogInModalContent = ({ onNavigation, onModalClose, loginParams }) => {
  const { setLoggedIn } = useContext(UserContext)
  const [ urlValid, setUrlValid ] = useState(false)
  const [ actionType, setActionType ] = useState(null)
  const [errorMessage, setErrorMessage] = useState('')
  const [loginProgress, setLoginProgress] = useState(false)
  const hashUrlRef: Ref<HTMLInputElement> = useRef()
  const router = useRouter()
  const isMobile: boolean = useBreakpointValue({ base: true, sm: true, md: false })
  const tooltipStart: any = useBreakpointValue({ base: 'auto-end', md: 'right-end' })

  const onForgotNavigation = useCallback(() => {
    onNavigation(ModalViews.FORGOT_VIEW)
  }, [onNavigation])

  const onSend = useCallback(async () => {
    setErrorMessage('')
    const hashUrl = hashUrlRef.current.value
    if (hashUrl) {
      setLoginProgress(true)
      const loginParams = { hash: hashUrl }
      const result = await login(loginParams)
      setLoginProgress(false)
      if (result.status === statusMap.LOGGEDIN) {
        setLoggedIn(result.data)
        onModalClose()
        router.push('/')
      } else if (result.status === statusMap.ERROR) {
        setErrorMessage(result.message)
      }
    }
  }, [onModalClose, router])
  
  return (
    <>
      <ModalHeader>
        <ModalCloseButton />
        <HStack justify='center' >
          <Image src='/fullctx-full.svg'
            alt='The logo of full context development. A frame that represents the context sorrounding development.'
            width={22}
            height={22}
            priority
          />
          <Text fontWeight='500' fontFamily='Rubik, Helvetica Neue, Helvetica, Arial, sans-serif;' letterSpacing='-.015em'>Full Context Development</Text>
        </HStack>
      </ModalHeader>

      <ModalBody mt='-15px'>
        <VStack justify='center' mb='-5px'>
          <Heading as='h3' size='sm' >LOG IN</Heading>
          <form>
            <FormControl id="email" isRequired isInvalid={!urlValid}>
              <InputGroup mt='10px'>
                <InputLeftElement
                  pointerEvents="none"
                  children={<Icon as={BsAt} w='1.2rem' h='1.2rem' color='gray.400' />}
                />
                <Input
                  backgroundColor='white'
                  pr="4.5rem"
                  type='text'
                  placeholder="Email address"
                  color='black'
                  required
                  ref={hashUrlRef}
                />
              </InputGroup>
              <FormErrorMessage>The email address is invalid</FormErrorMessage>
            </FormControl>
            {Boolean(errorMessage) && (<Box mb='0.5rem' textAlign='center' pos='relative'>
              <ErrorMessage 
                color='#000' 
                fontWeight='bold' 
                fontSize='0.9rem' 
                className={errorMessage !== SESSION_ERROR ? 'other-error' : null}>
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
              loadingText="Signing in"
            >
              SEND
            </Button>
          </form>
        </VStack>
      </ModalBody>

      <ModalFooter mb='5px'>
        <HStack justify='center' w='100%' p='0 5px'>
          <Button
            size='sm'
            bg='transparent'
            onClick={onForgotNavigation}
            _hover={TextButtonsHoverStyles}
            _focus={TextButtonsFocusStyles}
            _active={TextButtonsActiveStyles}>
            <Text fontSize={12} color='#6f6f6f;' fontWeight='bold'>Forgot something ➞</Text>
          </Button>
        </HStack>
      </ModalFooter>
    </>
  )
}

export default LogInModalContent