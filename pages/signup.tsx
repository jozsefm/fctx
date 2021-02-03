import {useState, useCallback, useRef, Ref} from 'react'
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
  useToast
} from '@chakra-ui/react'
import { ExternalLinkIcon } from '@chakra-ui/icons'
import styled from '@emotion/styled'
import { useRouter } from 'next/router'
import { getQuestion, sendAnswer } from '../lib/clientCaptcha'
import { statusMap, resultMap, mapAnswer } from '../lib/mapAnswer'

const SignupButton = styled(Button)`
  width: 100px;
`

const QuestionText = styled(Text)`
  ${({question}) => (`${question.status === 'ERROR' ? 'color: #000; font-style: initial;' : null}`)}
`

const StyledModalContent = styled(ModalContent)`
  background-color: #EEE;
`

const captchaInit = { question: '', tip: '', link: '', status: '', number: -1 }
const answerInit = { status: statusMap.INITIAL, message: '', result: ''}

export default function Signup(props) {
  const [show, setShow] = useState(false)
  const [isEmailValid, setIsEmailValid] = useState(true)
  const [isPasswordValid, setIsPasswordValid] = useState(true)
  const [isAnswerFilled, setIsAnswerFilled] = useState(false)
  const [captchaQuestion, setCaptchaQuestion]: [typeof captchaInit, Function] = useState(captchaInit)
  const [answerState, setAnswerState] = useState(answerInit)
  const [captchaError, setCaptchaError] = useState(false)
  const emailRef: Ref<HTMLInputElement> = useRef()
  const passwordRef: Ref<HTMLInputElement> = useRef()
  const answerRef: Ref<HTMLInputElement> = useRef()
  const handleShowPasswordClick = useCallback(() => setShow(!show), [show])
  const { isOpen, onOpen, onClose } = useDisclosure()
  const router = useRouter()
  const toast = useToast()

  const resetModal = useCallback(() => {
    setCaptchaQuestion({})
    setCaptchaError(false)
    if (answerRef.current) {
      answerRef.current.value = ''
    }
    setIsAnswerFilled(false)
    setAnswerState(answerInit)
  }, [setCaptchaError, setCaptchaQuestion, setIsAnswerFilled, answerRef, setAnswerState])

  const onModalClose = useCallback(() => {
    if (answerState.result === resultMap.CORRECT) {
      router.push('/')
    }
    resetModal()
    onClose()
  }, [onClose, resetModal, answerState, router])

  const setEmailValidity = useCallback(() => {
    const emailValid = emailRef.current.validity.valid
    setIsEmailValid(emailValid)
  }, [emailRef, setIsEmailValid])

  const setPasswordValidity = useCallback(() => {
    const pwValid = passwordRef.current.validity.valid
    setIsPasswordValid(pwValid)
  }, [passwordRef, setIsPasswordValid])

  const setAnswerValidity = useCallback(() => {
    const answer = answerRef.current.value
    setIsAnswerFilled(Boolean(answer.length))
  }, [answerRef, setIsAnswerFilled])


  const onSignup = useCallback(() => {
    if (isEmailValid && isPasswordValid && emailRef.current.value && passwordRef.current.value) {
      Promise.all([new Promise((resolve) => {
        setTimeout(resolve, 400)
      }), getQuestion()]).then(([_, result]) =>{
        if(result === 'ERROR') {
          setCaptchaError(true)
          setCaptchaQuestion({ question: `I'm really sorry, and error occured on the backend. Please try again!`, status: 'ERROR' })
        } else {
          setCaptchaQuestion(result)
        }
      })
      onOpen()
    } else {
      setEmailValidity()
      setPasswordValidity()
    }
  }, [isEmailValid, isPasswordValid, emailRef, passwordRef, onOpen, setEmailValidity, setPasswordValidity])

  const onAnswerSend = useCallback(async () => {
    setAnswerState({
      ...answerInit,
      status: statusMap.SUBMITTING
    })
    // TODO normalize the string
    const answer = answerRef.current.value
    const email = emailRef.current.value
    const password = passwordRef.current.value
    const response = await sendAnswer(captchaQuestion.number, answer, 'SIGNUP', { email, password })
    // TODO store the error state and display the different issues accordingly - in use email most prominent
    const responseData = mapAnswer(response)
    toast({
      title: `${response.status}`,
      description: `${JSON.stringify(responseData)}`,
      status: "success",
      duration: 300000,
      isClosable: true,
    })
    setAnswerState(responseData)

  }, [answerRef, setAnswerState, captchaQuestion, emailRef, passwordRef])

  const onAnswerFocus = useCallback(() => {
    setAnswerState(answerInit)
  }, [setAnswerState])

  return (
    <Stack direction='column' spacing='24px' align='center'>
      <FormControl id="email" isRequired isInvalid={!isEmailValid}>
        <FormLabel color='white'>Email</FormLabel>
        <Input
          pr="4.5rem"
          type='email'
          placeholder="Email address"
          color='white'
          required
          ref={emailRef}
          onBlur={setEmailValidity}
        />
        <FormErrorMessage>The email address is missing or invalid</FormErrorMessage>
        <FormHelperText>I won't share it with anyone</FormHelperText>
      </FormControl>
      <FormControl id="password" isRequired isInvalid={!isPasswordValid}>
        <FormLabel color='white'>Password</FormLabel>
        <InputGroup>
          <Input
            pr="4.5rem"
            type={show ? "text" : "password"}
            placeholder="Enter password"
            color='white'
            required
            ref={passwordRef}
            onChange={setPasswordValidity}
          />
          <InputRightElement width="4.5rem">
            <Button h="1.75rem" size="sm" onClick={handleShowPasswordClick}>
              {show ? "Hide" : "Show"}
            </Button>
          </InputRightElement>
        </InputGroup>
        <FormErrorMessage>The password is missing or invalid</FormErrorMessage>
        <FormHelperText>Make sure it's safe</FormHelperText>
      </FormControl>
      <SignupButton colorScheme="teal" variant="solid" onClick={onSignup}>
        Signup
      </SignupButton>

      <Modal isOpen={isOpen} onClose={onModalClose} isCentered size='xl'>
        <ModalOverlay />
        <StyledModalContent>
          <ModalHeader>Captcha Question</ModalHeader>
          <ModalCloseButton />
          <ModalBody mt='-15px'>
            {answerState.result !== resultMap.CORRECT && (
              <Text fontSize='0.75rem'>
                Preventing bots from spamming is hard. The current solutions are easy to circumvent and not too keen on privacy.
                This is why I decided to take things into my own hand. I apologize if it causes you inconvenience.<Text color='#052b9dbf' textDecoration='underline' as='span' ml='5px' _hover={{cursor: 'pointer'}}>Click here to learn more</Text>
              </Text>
            )}
            {captchaQuestion.question && answerState.result !== resultMap.CORRECT ? (
              <Fade in={true}>
                <Box padding="6" boxShadow="lg" bg="white" mt='20px'>
                  <QuestionText question={captchaQuestion} fontWeight="bold" fontStyle="italic" fontSize='1.1rem'>{captchaQuestion.question}</QuestionText>
                </Box>
                {captchaQuestion.status !== 'ERROR' && (
                  <>
                    <Heading as="h4" size="sm" mt='30px' mr="5px" display="inline-block">
                      Hint:
                    </Heading>
                    <Text as="span">Follow the link to find the answer. {captchaQuestion.tip}.</Text>
                    <br />
                    <Heading as="span" size="sm" mt='10px' mr="5px" display="inline-block">
                      Source: 
                    </Heading>
                    <Link href={captchaQuestion.link} isExternal fontSize="14px">{captchaQuestion.link}<ExternalLinkIcon mx="2px" /></Link>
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
                      <FormHelperText>Capitalization and white spaces doesn't matter</FormHelperText>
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
                    height="200px"
                    mt='20px'
                  >
                    <AlertIcon boxSize="40px" mr={0} />
                    <AlertTitle mt={4} mb={1} fontSize="lg">
                      Correct, You are verified!
                    </AlertTitle>
                    <AlertDescription maxWidth="sm">
                      Thanks for signing up, please check your inbox to confirm your new account!
                      I also hope you learned something fun!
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
            )}
          </ModalBody>

          <ModalFooter>
            <Button mr={3} onClick={onModalClose} variant="ghost">
              Close
            </Button>
            {captchaQuestion.question && captchaQuestion.status !== 'ERROR' && answerState.result !== resultMap.CORRECT && (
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
  )
}
