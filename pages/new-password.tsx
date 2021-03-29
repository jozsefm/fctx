import {useState, useCallback, useRef, Ref, useMemo, useContext, useEffect} from 'react'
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
import { normalize } from '../lib/normalizeString'
import { validEmail } from '../lib/emailValidator'
import { validPassword } from '../lib/passwordValidator'
import { unselectable } from '../styles/util'
import { useEmailValidation } from '../hooks/useEmailValidation'
import { Captcha } from '../components/Captcha'
import { CaptchaContext } from '../contexts/CaptchaProvider'
import { CaptchaSuccess } from '../components/success/newPassword/CaptchaSuccess'
import { noBg, noOutline } from 'elements/Button'
import { UserContext } from 'contexts/UserProvider'
import { logout } from '../lib/sessionClientService'


const ResetButton = styled(Button)`
  width: 100px;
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

const PassphraseUl = styled.ul`
  margin-top: -8px;
  margin-bottom: 8px;
`

const ContentFooter = styled(Flex)`
  color: gray;
`

const modalCloseHoverStyles = { backgroundColor: '#CCC' }
const inputPlaceholderStyles = { color: 'white' }
const showPasswordIconHoverStyles = { color: '#319795' }

const questionInit = { status: '', message: '', question: '', tip: '', link: '', number: -1 }
const answerInit: { status: string; message: string; result?: string } = { status: statusMap.INITIAL, message: '', result: '' }

export default function Signup(props) {
  const { loggedOut } = useContext(UserContext)
  const passwordRef: Ref<HTMLInputElement> = useRef()
  const [show, setShow] = useState(false)
  const [isPasswordValid, setIsPasswordValid] = useState(true)
  const [isPasswordValidated, setIsPasswordValidated] = useState(false)
  const [showPwRequirements, setShowPwRequirements] = useState(false)
  const [pwReqFocus, setPwReqFocus] = useState(false)
  const handleShowPasswordClick = useCallback(() => setShow(!show), [show])
  const { isOpen, onOpen, onClose } = useDisclosure()
  const router = useRouter()

  useEffect(() => {
    logout()
    loggedOut(false, true)
  }, [loggedOut])

  const onModalClose = useCallback((answerState, captchaError) => {
    if (answerState.result === resultMap.CORRECT && !captchaError) {
      router.push('/')
    }
    onClose()
  }, [onClose, router])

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

  const onSignup = useCallback(() => {
    if (isPasswordValid && passwordRef.current.value) {
      onOpen()
    } else {
      setPasswordValidity()
    }
  }, [isPasswordValid, passwordRef, onOpen, setPasswordValidity])

  const getCaptchaData = useCallback(() => {
    const { resetToken, token } = router.query
    const url = new URL(window.location.href)
    try {
      const query: { resetToken?: string; token?: string;} = {}
      for (let entry of url.searchParams.entries()) {
        query[entry[0]] = entry[1]
      }

      const { resetToken, token } = query

      const password = passwordRef.current.value
      return {
        action: 'NEW_PASSWORD',
        password,
        resetToken,
        token
      }
    } catch (error) {
      console.error(error)
    }
  }, [passwordRef.current])
  
  const togglePwReqHighlight = useCallback(() => {
    setPwReqFocus(!pwReqFocus)
  }, [pwReqFocus])
  
  const togglePwRequirementsList = useCallback(() => {
    togglePwReqHighlight()
    setShowPwRequirements(!showPwRequirements)
  }, [showPwRequirements, togglePwReqHighlight])

  return (
    <>
      <Head title='New Password • Full Context Development' />
      <Heading as="h1" size="lg" color='black' mb={['40px', '60px']} mt={['40px', '60px']}>CREATE A NEW PASSWORD</Heading>
      <Stack direction='column' spacing='24px' align='center' backgroundColor='#5635ca' p='20px' borderRadius='10px' zIndex={1} boxShadow={['0 0 4px black', '5px 5px 30px black']}>
        <FormControl id="password" isRequired isInvalid={!isPasswordValid}>
          <FormLabel color='white'>Password</FormLabel>
          <InputGroup>
            <Input
              colorScheme='white'
              pr="5.8rem"
              type={show ? "text" : "password"}
              placeholder="Enter password"
              color='white'
              borderColor={isPasswordValidated && isPasswordValid ? '#31FF91' : 'white'}
              required
              ref={passwordRef}
              onChange={setPasswordValidity}
              _placeholder={inputPlaceholderStyles}
            />
            <InputRightElement width={isPasswordValidated && isPasswordValid ? '5.4rem' : '4.5rem'}>
              <Button
                h="1.75rem"
                size="sm"
                onClick={handleShowPasswordClick}
                _hover={showPasswordIconHoverStyles}
                _active={noBg}
                variant='ghost'
                color='white'>
                {show ? <ViewOffIcon w='1.2rem' h='1.2rem'/> : <ViewIcon w='1.2rem' h='1.2rem'/>}
              </Button>
              {isPasswordValidated && isPasswordValid && <CheckIcon color="#31FF91" ml='5px'/>}
            </InputRightElement>
          </InputGroup>
          <FormErrorMessage>The password is missing or invalid</FormErrorMessage>
          <FormHelperText color='white' mt='15px'>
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
        <ResetButton colorScheme="teal" variant="solid" onClick={onSignup} mt='15px !important'>
          Send
        </ResetButton>
        <Captcha isOpen={isOpen} onClose={onModalClose} getCaptchaData={getCaptchaData} successMessage={CaptchaSuccess}/>
      </Stack>
      <ContentFooter m='80px 10px'>
        <Text fontSize='0.8rem'><b>*</b>Setting a new password will not log you out on any device but actions requiring access rights will be blocked on the servers until you log in again. If you run into any trouble please <Link href='/support' color='#5b5eff'>contact support</Link></Text>
      </ContentFooter>
    </>
  )
}
