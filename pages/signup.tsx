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
  Flex,
  RadioGroup,
  Radio,
  Icon,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper
} from '@chakra-ui/react'
import { ExternalLinkIcon, WarningTwoIcon, CheckIcon, ViewIcon, ViewOffIcon } from '@chakra-ui/icons'
import { IoPersonOutline } from 'react-icons/io5'
import { VscOrganization } from 'react-icons/vsc'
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
import { useEmailValidation } from '../hooks/useEmailValidation'
import { Captcha } from '../components/Captcha'
import { CaptchaContext } from '../contexts/CaptchaProvider'
import { CaptchaSuccess } from '../components/success/signup/CaptchaSuccess'
import { noBg, noOutline } from 'elements/Button'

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
  const orgNameRef: Ref<HTMLInputElement> = useRef()
  const nameRef: Ref<HTMLInputElement> = useRef()
  const emailRef: Ref<HTMLInputElement> = useRef()
  const passwordRef: Ref<HTMLInputElement> = useRef()
  const [accountType, setAccountType]: [string, any] = useState('personal')
  const [show, setShow] = useState(false)
  const [currentStep, setSCurrentStep] = useState(1)
  const [isAgreed, setIsAgreed] = useState(false)
  const [isOrgNameValid, setIsOrgNameValid] = useState(true)
  const [isOrgNameValidated, setIsOrgNameValidated] = useState(false)
  const [isNameValid, setIsNameValid] = useState(true)
  const [isNameValidated, setIsNameValidated] = useState(false)
  const [isEmailValid, isEmailValidated, setEmailValidity] = useEmailValidation(emailRef)
  const [isPasswordValid, setIsPasswordValid] = useState(true)
  const [isPasswordValidated, setIsPasswordValidated] = useState(false)
  const [showPwRequirements, setShowPwRequirements] = useState(false)
  const [pwReqFocus, setPwReqFocus] = useState(false)
  const handleShowPasswordClick = useCallback(() => setShow(!show), [show])
  const handleAgreedClick = useCallback(() => setIsAgreed(!isAgreed), [isAgreed])
  const { isOpen, onOpen, onClose } = useDisclosure()
  const router = useRouter()

  const onModalClose = useCallback((answerState, captchaError) => {
    if (answerState.result === resultMap.CORRECT && !captchaError) {
      router.push('/')
    }
    onClose()
  }, [onClose, router])

  const setOrgNameValidity = useCallback(() => {
    const orgName = orgNameRef.current?.value
    if (!orgName || orgName.length > 100) {
      setIsOrgNameValid(false)
    } else {
      setIsOrgNameValid(true)
    }
    setIsOrgNameValidated(true)
  }, [orgNameRef, setIsOrgNameValid, setIsOrgNameValidated])

  const setNameValidity = useCallback(() => {
    const name = nameRef.current?.value
    if (!name || name.length > 100) {
      setIsNameValid(false)
    } else {
      setIsNameValid(true)
    }
    setIsNameValidated(true)
  }, [nameRef, setIsNameValid, setIsNameValidated])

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
    if (isNameValid && isEmailValid && isPasswordValid && nameRef.current.value && emailRef.current.value && passwordRef.current.value) {
      if (accountType !== 'organization' || (isOrgNameValid && orgNameRef.current.value)) {
        onOpen()
      }
    } else {
      if (accountType === 'organization') {
        setOrgNameValidity()
      }
      setNameValidity()
      setEmailValidity()
      setPasswordValidity()
    }
  }, [isOrgNameValid, isNameValid, isEmailValid, isPasswordValid, orgNameRef, nameRef, emailRef, passwordRef, onOpen, setOrgNameValidity, setNameValidity, setEmailValidity, setPasswordValidity])

  const getCaptchaData = useCallback(() => {
    const orgName = orgNameRef.current?.value
    const name = nameRef.current.value
    const email = emailRef.current.value
    const password = passwordRef.current.value
    const capthaData: any = {
      action: 'SIGNUP',
      name,
      email,
      password,
      accountType
    }
    if (accountType === 'organization') {
      capthaData.orgName = orgName
    }
    return capthaData
  }, [orgNameRef.current, nameRef.current, emailRef.current, passwordRef.current])
  
  const togglePwReqHighlight = useCallback(() => {
    setPwReqFocus(!pwReqFocus)
  }, [pwReqFocus])
  
  const togglePwRequirementsList = useCallback(() => {
    togglePwReqHighlight()
    setShowPwRequirements(!showPwRequirements)
  }, [showPwRequirements, togglePwReqHighlight])

  const onRadioChange = useCallback((radioValue) => {
    setAccountType(radioValue)

  }, [])

  return (
    <Box w='100%'>
      <Head title='Signup • Full Context Development' />
      <Flex flexDir='row'>
        <Flex flexDir='column' alignItems='center' w='40%' pl={['50px']}>
          <Heading as="h1" size="lg" color='white' mb='50px' mt='20px'>CHOOSE THE ACCOUNT TYPE</Heading>
          <RadioGroup onChange={setAccountType} value={accountType} color='white' mb='50px'>
            <Stack direction="row" fontWeight='bold' fontSize='0.5rem'>
              <Radio value="personal">PERSONAL</Radio>
              <Radio value="organization">TEAM</Radio>
            </Stack>
          </RadioGroup>
          <Stack
            direction='column'
            spacing='24px'
            align='center'
            backgroundColor='#5635ca'
            p='20px'
            mb='50px'
            borderRadius='10px'
            zIndex='1'
            boxShadow='5px 5px 30px black'
          >
            {currentStep === 2 || accountType === 'personal'
              ? (
                <>
                  <FormControl id="name" isRequired isInvalid={!isNameValid}>
                    <FormLabel color='white'>{accountType === 'organization' ? 'Your f': 'F'}irst name</FormLabel>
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
                </>
              )
              : (
                <>
                <FormControl id="orgName" isRequired isInvalid={!isOrgNameValid} display={accountType === 'organization' ? 'initial': 'none'}>
                  <FormLabel color='white'>Team Name</FormLabel>
                  <InputGroup>
                    <Input
                      pr="4.5rem"
                      type='text'
                      placeholder="Enter a name"
                      color='white'
                      borderColor={isOrgNameValidated && isOrgNameValid ? '#31FF91' : 'white'}
                      required
                      ref={orgNameRef}
                      onBlur={setOrgNameValidity}
                      _placeholder={inputPlaceholderStyles}
                    />
                    {isOrgNameValidated && isOrgNameValid && <InputRightElement children={<CheckIcon color="#31FF91" />} />}
                  </InputGroup>
                  <FormErrorMessage>The name is missing or invalid</FormErrorMessage>
                  <FormHelperText color='white'>This will be displayed for every user belonging to it</FormHelperText>
                </FormControl>
                <FormControl id="members" isRequired isInvalid={!isOrgNameValid} display={accountType === 'organization' ? 'initial': 'none'}>
                  <FormLabel color='white'>Members</FormLabel>
                  <NumberInput defaultValue={3} min={3} max={50000}>
                    <NumberInputField color='white'/>
                    <NumberInputStepper>
                      <NumberIncrementStepper color='white'/>
                      <NumberDecrementStepper color='white'/>
                    </NumberInputStepper>
                  </NumberInput>
                  <FormErrorMessage>The number is invalid</FormErrorMessage>
                  <FormHelperText color='white'>The number of accounts that will use the services</FormHelperText>
                </FormControl>
                </>
              )
            }
            {currentStep === 2 || accountType === 'personal'
              ? (<>
                  <Flex direction='row'>
                    <Checkbox size='md' mr='6px' onChange={handleAgreedClick}/>
                    <Agreement color='white' fontSize='0.7rem'>I read and agree to the <Link href='/legal' as={NextLink} isExternal passHref><LegalLink target='_blank'>legal stuff</LegalLink></Link></Agreement>
                  </Flex>
                  <SignupButton colorScheme="teal" variant="solid" onClick={onSignup} disabled={!isAgreed}>
                    Signup
                  </SignupButton>
                </>)
              : (<>
                  <SignupButton colorScheme="teal" variant="solid" onClick={onSignup} disabled={!isAgreed}>
                    Next Page
                  </SignupButton>
                </>)
            }
            <Captcha isOpen={isOpen} onClose={onModalClose} getCaptchaData={getCaptchaData} successMessage={CaptchaSuccess}/>
          </Stack>
        </Flex>
        <Flex w='60%'>
          <Box w='100%' zIndex='1'>
            <Heading as="h1" size="lg" mt='20px' color='rgb(53, 61, 77)' fontSize='85px'>Thanks for signing up</Heading>
            <Box w={['880px']} h='500px' mt='58px' borderRadius='10px' backgroundColor='white' p='25px' color='#6a6a6a'>
              {accountType === 'personal'
                ? (<>
                    <Heading as="h2" size="md">
                      <Icon
                        as={IoPersonOutline}
                        w='1.3rem'
                        h='1.3rem'
                        mr='11px'
                        pos='relative'
                        top='-1px'
                      />To a personal account
                    </Heading>
                    <br/>
                    <Text fontSize='1.1rem'>
                      For kjdhsfkjahsdf kjahsdf kjadshf
                      kadjshfksadljhfkjsdhafjsadvgyuerthbesihfvdf ugbgi ouboreguhbdzofygurbohjdbfsgusb
                      uarh  eargiu3tieg sidjfgnds fiugiresubsdfpig bdsfipgbsdfigbdsfigb dsfkgb aipu q34tui ag
                      j4ntsdf jnbguiosdng u5nyt psidfjgnpo35ty hsdifjnhpq34oth g[seuhgipur ghtw35uihgui ehfgkjdfshg 35u
                      jasfgh oguq34ntiafn guseng sdjfng ien5 tusdfg uisdfng j;kw45t o
                      lkdsnfg sdnfg
                      43jgn sdofgiusdfngkjbw5euigsnsdfkgjbsi5utbskdfjg
                    </Text>
                  </>)
                : (<>
                    <Heading as="h2" size="md">
                      <Icon
                        as={VscOrganization}
                        w='1.3rem'
                        h='1.3rem'
                        mr='11px'
                        pos='relative'
                        top='-1px'
                      />To a team account
                    </Heading>
                    <br/>
                    <Text fontSize='1.1rem'>
                      For kjdhsfkjahsdf kjahsdf kjadshf
                      kadjshfksadljhfkjsdhafjsadvgyuerthbesihfvdf ugbgi ouboreguhbdzofygurbohjdbfsgusb
                      uarh  eargiu3tieg sidjfgnds fiugiresubsdfpig bdsfipgbsdfigbdsfigb dsfkgb aipu q34tui ag
                      j4ntsdf jnbguiosdng u5nyt psidfjgnpo35ty hsdifjnhpq34oth g[seuhgipur ghtw35uihgui ehfgkjdfshg 35u
                      jasfgh oguq34ntiafn guseng sdjfng ien5 tusdfg uisdfng j;kw45t o
                      lkdsnfg sdnfg
                      43jgn sdofgiusdfngkjbw5euigsnsdfkgjbsi5utbskdfjg
                    </Text>
                  </>)
              }
            </Box>
          </Box>
        </Flex>
      </Flex>
    </Box>
  )
}
