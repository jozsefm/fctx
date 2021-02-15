import {
  FormControl,
  FormLabel,
  FormErrorMessage,
  FormHelperText,
  Input,
  InputGroup,
  Button,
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
} from '@chakra-ui/react'
import { resultMap, statusMap } from '../lib/captchaResponseHelper'
import styled from '@emotion/styled'
import { useMemo, useContext, useCallback, Ref, useRef, useState, useEffect } from 'react'
import { answerInit, CaptchaContext, questionInit } from '../contexts/CaptchaContext'
import { ExternalLinkIcon, WarningTwoIcon } from '@chakra-ui/icons'
import NextLink from 'next/link'
import { normalize } from '../lib/normalizeAnswer'
import { getQuestion } from '../lib/captchaClientService'

const StyledModalContent = styled(ModalContent)`
  background-color: #EEE;
`
const Error = styled(Box)`
  display: flex;
`
const SignInLink = styled.a`
  color: #0000c7;
  
  &:hover {
    text-decoration: underline;
    cursor: pointer;
  }
`

const modalCloseHoverStyles = { backgroundColor: '#CCC' }

export function Captcha({ isOpen, onClose, onAnswerSend }) {
  const captcha = useContext(CaptchaContext)
  const questionState = useMemo(() => {
    console.log('memo question')
    return { ...captcha.questionState }
  }, [captcha])
  const answerState = useMemo(() => {
    console.log('memo answer')
    return { ...captcha.answerState }
  }, [captcha])

  const updateCaptchaState = useMemo(() => {
    return (param) => {
      console.log('update captcha state', param)
      return captcha.updateCaptchaState(param)
    }
  }, [captcha])
  const answerRef: Ref<HTMLInputElement> = useRef()
  const [isAnswerFilled, setIsAnswerFilled] = useState(false)
  
  const captchaError = useMemo(() => {
    return questionState.status === statusMap.ERROR || answerState.status === statusMap.ERROR
  }, [questionState.status, answerState.status])

  const setAnswerValidity = useCallback(() => {
    const answer = answerRef.current.value
    setIsAnswerFilled(Boolean(answer.length))
  }, [answerRef, setIsAnswerFilled])

  const onAnswerFocus = useCallback(() => {
    updateCaptchaState({ answer: answerInit })
  }, [])

  const handleSubmit = useCallback(() => {
    const answer = normalize(answerRef.current.value)
    onAnswerSend(answer)
  }, [answerRef])

  const resetModal = useCallback(() => {
    updateCaptchaState({ question: questionInit, answer: answerInit })
    if (answerRef.current) {
      answerRef.current.value = ''
    }
    setIsAnswerFilled(false)
  }, [setIsAnswerFilled, answerRef])

  const handleClose = useCallback(() => {
    resetModal()
    onClose()
  }, [resetModal])

  useEffect(() => {
    if (isOpen) {      
      Promise.all([new Promise((resolve) => {
        setTimeout(resolve, 400)
      }), getQuestion()]).then(([_, result]) => {
        console.log(result)
        updateCaptchaState({ question: result})
      })
    } else {
      resetModal()
    }
  }, [isOpen])
  
  return (
    <Modal isOpen={isOpen} onClose={handleClose} isCentered size='xl'>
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
          <Button mr={3} onClick={handleClose} variant="ghost" _hover={modalCloseHoverStyles}>
            Close
          </Button>
          {questionState.question && !captchaError && answerState.result !== resultMap.CORRECT && (
            <Button
              variant="solid"
              colorScheme="green"
              disabled={!isAnswerFilled}
              onClick={handleSubmit}
              isLoading={answerState.status === statusMap.SUBMITTING}
              loadingText="Checking Answer">
                Send Answer
              </Button>
          )}
        </ModalFooter>
      </StyledModalContent>
    </Modal>
  )
}