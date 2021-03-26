import { Ref, useCallback, useRef, useState } from 'react'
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
import { ModalViews } from '../../constants/singInModal'
import { useEmailValidation } from '../../hooks/useEmailValidation'

const StyledModalContent = styled(ModalContent)`
  background-color: #EEE;
`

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

const ConfirmModalContent = ({onNavigation}) => {
  const emailRef: Ref<HTMLInputElement> = useRef()
  const [showPw, setShowPw] = useState(false)
  const [isEmailValid, isEmailValidated, setEmailValidity] = useEmailValidation(emailRef)

  const onBackNavigation = useCallback(() => {
    onNavigation(ModalViews.SIGNIN_VIEW)
  }, [onNavigation])

  const onSendConfirmationRequest = useCallback(() => {
    const email = emailRef.current.value
    setEmailValidity()
    if (email && isEmailValid) {
      onNavigation(ModalViews.CAPTCHA_VIEW, email, 'CONFIRM_RESEND')
    }
  }, [emailRef, isEmailValid, setEmailValidity, onNavigation])
  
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
            <Heading as='h3' size='sm' mb='10px'>CONFIRM ADDRESS</Heading>
            <Text fontSize='.81rem' textAlign='center' mb='10px'>If you didn't receive a confirmation email after registration or the link has expired you can request a new one here.</Text>
            <FormControl id="email" isRequired isInvalid={!isEmailValid}>
              <InputGroup mb='10px'>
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
                  onBlur={setEmailValidity}
                />
              </InputGroup>
              <FormErrorMessage>The email address is missing or invalid</FormErrorMessage>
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
              onClick={onSendConfirmationRequest}
            >
              SEND
            </Button>
          </VStack>
        
      </ModalBody>

      <ModalFooter mb='5px'>
        <HStack justify='flex-start' w='100%' p='0 5px'>
          <Button
            size='sm'
            bg='transparent'
            onClick={onBackNavigation}
            _hover={BottomButtonsHoverStyles}
            _focus={BottomButtonsFocusStyles}
            _active={BottomButtonsActiveStyles}>
            <Text fontSize={12} color='#6f6f6f;' fontWeight='bold'>🠬 Back</Text>
          </Button>
        </HStack>
      </ModalFooter>
    </>
  )
}

export default ConfirmModalContent