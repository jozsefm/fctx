import {useState, useCallback, useRef, Ref, useMemo} from 'react'
import {
  FormControl,
  FormLabel,
  FormErrorMessage,
  FormHelperText,
  Input,
  InputGroup,
  InputRightElement,
  Button,
  Stack,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Text,
  Heading,
  Box,
  Link,
  Spinner,
  Center,
  Fade,
  Alert,
  AlertTitle,
  AlertDescription,
  AlertIcon,
  Container,
  Checkbox,
  Flex
} from '@chakra-ui/react'
import { ExternalLinkIcon, WarningTwoIcon, CheckIcon, ViewIcon, ViewOffIcon } from '@chakra-ui/icons'
import styled from '@emotion/styled'
import { useRouter } from 'next/router'
import NextLink from 'next/link'
import Head from '../components/Head'
import { getQuestion, sendAnswer } from '../lib/captchaClientService'
import { statusMap, resultMap } from '../lib/captchaResponseHelper'
import { normalize } from '../lib/normalizeAnswer'
import { validEmail } from '../lib/emailValidator'
import { validPassword } from '../lib/passwordValidator'
import { unselectable } from '../styles/util'

const SignupButton = styled(Button)`
  width: 100px;
`

const StyledModalContent = styled(ModalContent)`
  background-color: #EEE;
`

const Error = styled(Box)`
  display: flex;
`

const PasswordRequirementsText = styled.details`
  display: inline-block;
  ${unselectable}

  &:hover {
    cursor: pointer;
    text-decoration: underline;
  }
  &:focus {
    outline: none;
    text-decoration: underline;
  }

  summary:focus {
    outline: none;
    text-decoration: underline;
  }
`

const LegalLink = styled.a`
  position: relative;

  &::after{
    content: '';
    display: block;
    width: 100%;
    position: absolute;
    right: 0;
    bottom: 1px;
    border-bottom: 4px solid #3182ce;
    z-index: -1;
  }
  &:hover {
    &::after {
      border-bottom-width: 12px;
    }
    cursor: pointer;
  }
`

const SignInLink = styled.a`
  color: #0000c7;
  
  &:hover {
    text-decoration: underline;
    cursor: pointer;
  }
`

const PassphraseUl = styled.ul`
  margin-top: -8px;
  margin-bottom: 8px;
`

const Agreement = styled(Text)`
  ${unselectable}
`

const modalCloseHoverStyles = { backgroundColor: '#CCC' }
const inputPlaceholderStyles = { color: 'white' }
const showPasswordIconHoverStyles = { color: '#319795' }

const questionInit = { status: '', message: '', question: '', tip: '', link: '', number: -1 }
const answerInit: { status: string; message: string; result?: string } = { status: statusMap.INITIAL, message: '', result: '' }

export default function Signup(props) {
  const [show, setShow] = useState(false)
  const [isAgreed, setIsAgreed] = useState(false)
  const [isNameValid, setIsNameValid] = useState(true)
  const [isNameValidated, setIsNameValidated] = useState(false)
  const [isEmailValid, setIsEmailValid] = useState(true)
  const [isEmailValidated, setIsEmailValidated] = useState(false)
  const [isPasswordValid, setIsPasswordValid] = useState(true)
  const [isPasswordValidated, setIsPasswordValidated] = useState(false)
  const [isAnswerFilled, setIsAnswerFilled] = useState(false)
  const [showPwRequirements, setShowPwRequirements] = useState(false)
  const [pwReqFocus, setPwReqFocus] = useState(false)
  const [questionState, setQuestionState]: [typeof questionInit, Function] = useState(questionInit)
  const [answerState, setAnswerState] = useState(answerInit)
  const nameRef: Ref<HTMLInputElement> = useRef()
  const emailRef: Ref<HTMLInputElement> = useRef()
  const passwordRef: Ref<HTMLInputElement> = useRef()
  const answerRef: Ref<HTMLInputElement> = useRef()
  const handleShowPasswordClick = useCallback(() => setShow(!show), [show])
  const handleAgreedClick = useCallback(() => setIsAgreed(!isAgreed), [isAgreed])
  const { isOpen, onOpen, onClose } = useDisclosure()
  const router = useRouter()
  const captchaError = useMemo(() => {
    return questionState.status === statusMap.ERROR || answerState.status === statusMap.ERROR
  },[questionState.status, answerState.status])

  const resetModal = useCallback(() => {
    setQuestionState(questionInit)
    if (answerRef.current) {
      answerRef.current.value = ''
    }
    setIsAnswerFilled(false)
    setAnswerState(answerInit)
  }, [setQuestionState, setIsAnswerFilled, answerRef, setAnswerState])

  const onModalClose = useCallback(() => {
    if (answerState.result === resultMap.CORRECT && !captchaError) {
      router.push('/')
    }
    resetModal()
    onClose()
  }, [onClose, resetModal, answerState, router])

  const setNameValidity = useCallback(() => {
    const name = nameRef.current?.value
    if (!name || name.length > 100) {
      setIsNameValid(false)
    } else {
      setIsNameValid(true)
    }
    setIsNameValidated(true)
  }, [nameRef, setIsNameValid, setIsNameValidated])

  const setEmailValidity = useCallback(() => {
    const email = emailRef.current?.value
    if (email?.length > 100) {
      setIsEmailValid(false)
    } else {
      setIsEmailValid(validEmail(email))
    }
    setIsEmailValidated(true)
  }, [emailRef, setIsEmailValid, setIsEmailValidated])

  const setPasswordValidity = useCallback(() => {
    const password = passwordRef.current?.value
    if (password?.length > 100) {
      setIsPasswordValid(false)
    } else {
      const validationResult = validPassword(password)
      setIsPasswordValid(!validationResult?.errors?.length)
    }
    setIsPasswordValidated(true)
  }, [passwordRef, setIsPasswordValid])

  const setAnswerValidity = useCallback(() => {
    const answer = answerRef.current.value
    setIsAnswerFilled(Boolean(answer.length))
  }, [answerRef, setIsAnswerFilled])


  const onSignup = useCallback(() => {
    if (isNameValid && isEmailValid && isPasswordValid && nameRef.current.value && emailRef.current.value && passwordRef.current.value) {
      Promise.all([new Promise((resolve) => {
        setTimeout(resolve, 400)
      }), getQuestion()]).then(([ _, result ]) =>{
        setQuestionState(result)
      })
      onOpen()
    } else {
      setNameValidity()
      setEmailValidity()
      setPasswordValidity()
    }
  }, [isNameValid, isEmailValid, isPasswordValid, nameRef, emailRef, passwordRef, onOpen, setNameValidity, setEmailValidity, setPasswordValidity])

  const onAnswerSend = useCallback(async () => {
    setAnswerState({
      ...answerInit,
      status: statusMap.SUBMITTING
    })
    const answer = normalize(answerRef.current.value)
    const name = nameRef.current.value
    const email = emailRef.current.value
    const password = passwordRef.current.value
    const responseData = await sendAnswer(questionState.number, answer, 'SIGNUP', { email, password, name })
    setAnswerState(responseData)

  }, [answerRef, setAnswerState, questionState, emailRef, passwordRef])

  const onAnswerFocus = useCallback(() => {
    setAnswerState(answerInit)
  }, [setAnswerState])
  
  const togglePwReqHighlight = useCallback(() => {
    setPwReqFocus(!pwReqFocus)
  }, [pwReqFocus])
  
  const togglePwRequirementsList = useCallback(() => {
    togglePwReqHighlight()
    setShowPwRequirements(!showPwRequirements)
  }, [showPwRequirements, togglePwReqHighlight])

  return (
    <>
      <Head title='Signup • Full Context Development' />
      <Stack direction='column' spacing='24px' align='center' backgroundColor='#5635ca' p='20px' borderRadius='10px' zIndex={1} boxShadow='5px 5px 30px black'>
        <FormControl id="name" isRequired isInvalid={!isNameValid}>
          <FormLabel color='white'>First name</FormLabel>
          <InputGroup>
            <Input
              pr="4.5rem"
              type='text'
              placeholder="Enter your name"
              color='white'
              borderColor={isNameValidated && isNameValid ? '#31FF91' : 'white'}
              required
              ref={nameRef}
              onBlur={setNameValidity}
              _placeholder={inputPlaceholderStyles}
            />
            {isNameValidated && isNameValid && <InputRightElement children={<CheckIcon color="#31FF91" />} />}
          </InputGroup>
          <FormErrorMessage>The name is missing or invalid</FormErrorMessage>
          <FormHelperText color='white'>This is how you will be called in correspondence</FormHelperText>
        </FormControl>
        <FormControl id="email" isRequired isInvalid={!isEmailValid}>
          <FormLabel color='white'>Email</FormLabel>
          <InputGroup>
            <Input
              pr="4.5rem"
              type='email'
              placeholder="Enter email address"
              color='white'
              borderColor={isEmailValidated && isEmailValid ? '#31FF91' : 'white'}
              required
              ref={emailRef}
              onBlur={setEmailValidity}
              _placeholder={inputPlaceholderStyles}
            />
            {isEmailValidated && isEmailValid && <InputRightElement children={<CheckIcon color="#31FF91" />} />}
          </InputGroup>
          <FormErrorMessage>The email address is missing or invalid</FormErrorMessage>
          <FormHelperText color='white'>I won't share it with anyone</FormHelperText>
        </FormControl>
        <FormControl id="password" isRequired isInvalid={!isPasswordValid}>
          <FormLabel color='white'>Password</FormLabel>
          <InputGroup>
            <Input
              colorScheme='white'
              pr="5.8rem"
              type={show ? "text" : "password"}
              placeholder="Enter password"
              color='white'
              borderColor={isEmailValidated && isEmailValid ? '#31FF91' : 'white'}
              required
              ref={passwordRef}
              onChange={setPasswordValidity}
              _placeholder={inputPlaceholderStyles}
            />
            <InputRightElement width={isPasswordValidated && isPasswordValid ? '5.4rem' : '4.5rem'}>
              <Button h="1.75rem" size="sm" onClick={handleShowPasswordClick} _hover={showPasswordIconHoverStyles}>
                {show ? <ViewOffIcon w={5} h={5}/> : <ViewIcon w={5} h={5}/>}
              </Button>
              {isPasswordValidated && isPasswordValid && <CheckIcon color="#31FF91"  ml='5px'/>}
            </InputRightElement>
          </InputGroup>
          <FormErrorMessage>The password is missing or invalid</FormErrorMessage>
          <FormHelperText color='white'>
            <PasswordRequirementsText
              onToggle={togglePwRequirementsList}
            >
            <summary>Show requirements</summary>
            </PasswordRequirementsText>
            {showPwRequirements && (
              <Container pl='1.7rem' mt='20px' bg='#00000057' pt='10px' pb='10px' mw='284px'>
                <Text pos='relative' left='-1.1rem' mt='5px' fontWeight='600' maxW='264px' mb='10px'>
                  You can use a passphrase:<br />
                </Text>
                <PassphraseUl>
                  <li>A sequence of at least 20 characters.</li>
                  <li>Without any other specific requirement.</li>
                </PassphraseUl>
                <Text pos='relative' left='-1.1rem' mb='3px' fontWeight='600'>Or a password that must:</Text>
                <ul>
                  <li>Be at least 10 characters long.</li>
                  <li>Contain at least one lowercase letter.</li>
                  <li>Contain at least one uppercase letter.</li>
                  <li>Contain at least one number.</li>
                  <li>Contain at least one special character.</li>
                </ul>
              </Container>
            )}
          </FormHelperText>
        </FormControl>
        <Flex direction='row'>
          <Checkbox size='md' mr='6px' onChange={handleAgreedClick}/>
          <Agreement color='white' fontSize='0.7rem'>I read and agree to the <Link href='/legal' as={NextLink} isExternal passHref><LegalLink target='_blank'>legal stuff</LegalLink></Link></Agreement>
        </Flex>
        <SignupButton colorScheme="teal" variant="solid" onClick={onSignup} disabled={!isAgreed}>
          Signup
        </SignupButton>

        <Modal isOpen={isOpen} onClose={onModalClose} isCentered size='xl'>
          <ModalOverlay />
          <StyledModalContent>
            <ModalHeader>Captcha Question</ModalHeader>
            <ModalCloseButton />
            <ModalBody mt='-15px'>
              {answerState.result !== resultMap.CORRECT && !captchaError && (
                <Text fontSize='0.75rem'>
                  Preventing bots from spamming is hard. The current solutions are easy to circumvent and not too keen on privacy.
                  This is why I decided to take things into my own hand. I apologize if it causes you inconvenience.
                  <Text color='#052b9dbf' textDecoration='underline' as='span' ml='5px' _hover={{ cursor: 'pointer' }}>Click here to learn more</Text>
                </Text>
              )}
              {captchaError && (
                <Fade in={true}>
                  <Error padding="6" boxShadow="lg" bg="white" mt='20px'>
                    <WarningTwoIcon color='#d73232' fontSize='1.8rem' mt='6px'/>
                    <Text fontSize='1rem' ml='30px' color='black'>
                      {questionState.status === statusMap.ERROR ? questionState.message : null}
                      {answerState.status === statusMap.ERROR
                        ? answerState.result === resultMap.CORRECT
                          ? 'The answer is correct but... ' + answerState.message
                          : answerState.message
                        : null
                      }
                    </Text>
                  </Error>
                </Fade>
              )}
              {!captchaError && (
                questionState.question && answerState.result !== resultMap.CORRECT ? (
                  <Fade in={true}>
                    <Box padding="6" boxShadow="lg" bg="white" mt='20px'>
                      <Text fontWeight="bold" fontStyle="italic" fontSize='1.1rem'>{questionState.question}</Text>
                    </Box>
                    {questionState.status !== statusMap.ERROR && answerState.status !== statusMap.ERROR && (
                      <>
                        <Heading as="h4" size="sm" mt='30px' mr="5px" display="inline-block">
                          Hint:
                        </Heading>
                        <Text as="span">Follow the link to find the answer. {questionState.tip}.</Text>
                        <br />
                        <Heading as="span" size="sm" mt='10px' mr="5px" display="inline-block">
                          Source: 
                        </Heading>
                        <Link href={questionState.link} isExternal fontSize="14px">{questionState.link}<ExternalLinkIcon mx="2px" /></Link>
                        <FormControl id="answer" isInvalid={answerState.result === resultMap.WRONG}>
                          <FormLabel color='black'>
                            <Heading as="h4" size="md" mt='30px'>
                              Your Answer:
                            </Heading>
                          </FormLabel>
                          <InputGroup size="md">
                            <Input
                              bg='white'
                              pr="4.5rem"
                              type="text"
                              placeholder="Write it here"
                              color='black'
                              onChange={setAnswerValidity}
                              ref={answerRef}
                              autoFocus
                              onFocus={onAnswerFocus}
                            />
                          </InputGroup>
                          <FormErrorMessage>That is not the correct answer, please try again!</FormErrorMessage>
                          <FormHelperText>Capitalization and white spaces don't matter</FormHelperText>
                        </FormControl>
                      </>
                    )}
                  </Fade>
                ) : answerState.result === resultMap.CORRECT ? (
                  <Fade in={true} >
                    <Alert
                      status="success"
                      variant="subtle"
                      flexDirection="column"
                      alignItems="center"
                      justifyContent="center"
                      textAlign="center"
                      height="210px"
                      mt='20px'
                    >
                      <AlertIcon boxSize="40px" mr={0} />
                      <AlertTitle mt={4} mb={1} fontSize="lg">
                        Thank you for signing up!
                      </AlertTitle>
                      <AlertDescription>
                        Please check your inbox to confirm your new account in 24 hours.
                        <br />
                        If you won't receive it or it expires, go to <Link href='/signin' as={NextLink} isExternal passHref><SignInLink >Sign in</SignInLink></Link> and request another.
                        <br />
                        <br />
                        <i>I also hope you learned something fun!</i>
                      </AlertDescription>
                    </Alert>
                  </Fade>
                ) : (
                  <Center h='90px' mt='60px'>
                    <Spinner
                      thickness="4px"
                      speed="0.65s"
                      emptyColor="gray.200"
                      color="blue.500"
                      size="xl"
                    />
                  </Center>
                )
              )}
            </ModalBody>

            <ModalFooter>
              <Button mr={3} onClick={onModalClose} variant="ghost" _hover={modalCloseHoverStyles}>
                Close
              </Button>
              {questionState.question && !captchaError && answerState.result !== resultMap.CORRECT && (
                <Button
                  variant="solid"
                  colorScheme="green"
                  disabled={!isAnswerFilled}
                  onClick={onAnswerSend}
                  isLoading={answerState.status === statusMap.SUBMITTING}
                  loadingText="Checking Answer">
                    Send Answer
                  </Button>
              )}
            </ModalFooter>
          </StyledModalContent>
        </Modal>
      </Stack>
    </>
  )
}
