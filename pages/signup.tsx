import { useState, useCallback, useRef, Ref, useEffect } from 'react'
import { motion } from 'framer-motion'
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
  Text,
  Heading,
  Box,
  Link,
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
  NumberDecrementStepper,
  useBreakpointValue,
  List,
  ListItem,
  ListIcon,
  HStack,
  Progress,
  Image
} from '@chakra-ui/react'
import { CheckIcon, ViewIcon, ViewOffIcon } from '@chakra-ui/icons'
import { IoPersonOutline, IoShieldCheckmarkOutline } from 'react-icons/io5'
import { VscOrganization } from 'react-icons/vsc'
import { GoCreditCard, GoQuestion, GoX } from 'react-icons/go'
import styled from '@emotion/styled'
import { useRouter } from 'next/router'
import NextLink from 'next/link'
import Head from 'components/Head'
import { resultMap } from 'lib/services/captchaResponseHelper'
import { validPassword } from 'lib/passwordValidator'
import { unselectable } from 'styles/util'
import { useEmailValidation } from 'hooks/useEmailValidation'
import { Captcha } from 'components/Captcha'
import { CaptchaSuccess } from 'components/success/signup/CaptchaSuccess'
import { noBg, TransparentButtonActiveStyles, TransparentButtonFocusStyles, TransparentButtonHoverStyles } from 'elements/Button'
import { inputPlaceholderStyles } from 'elements/Input'
import { MdCheckCircle } from 'react-icons/md'
import { FaRegCircle, FaRegDotCircle } from 'react-icons/fa'
import { GiCheckMark } from 'react-icons/gi'

const SignupButton = styled(Button)`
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

const PassphraseUl = styled.ul`
  margin-top: -8px;
  margin-bottom: 8px;
`

const Agreement = styled(Text)`
  ${unselectable}
`

const PaddleWrapper = styled(Box)`
  border-radius: 8px;

  ${({ hideContent }: any) => {
    if (hideContent) {
      return 'iframe { display: none; }'
    }
  }}

  iframe {
    border-radius: 8px; 
  }
`

const showPasswordIconHoverStyles = { color: '#319795' }

const flexDirections: any = ['column', 'column', 'row']
const flexOrders: any = ['-1', '-1', '2', '2']
const firstColWidths = ['100%', '100%', '45%', '40%']
const secondColWidths = ['100%', '100%', '55%', '60%']
const thanksMarginTs = [ null, null, null, '20px']
const thanksFontSizes = ['35px', '35px', '50px', '65px', '70px']
const headingTextAligns: any = ['center', 'center', null]
const firstHeadingMarginTs = [null, null, '20px', '20px', '60px']
const firstHeadingMarginBs = ['35px', '35px', '30px', '35px', '50px']
const firstColPaddingLs: any = [null, null, '50px', '0']
const typeChooserMarginBs = ['80px', '80px', '30px', '50px', '50px']
const signupFormBoxShadows = [null, null, '5px 5px 30px black']
const descriptionWidths = ['calc(100% - 16px)', 'calc(100% - 16px)', '80%', '90%', null]
const descriptionMargins = ['58px 8px 80px 8px', '58px 8px 80px 8px', '50px 0 0 0', '70px 0 0 0', '180px 0 0 0']
const descriptionBoxShadows = ['0 0 30px black', '0 0 30px black', 'none']
const descriptionPl = ['25px', '0']

export default function Signup() {
  const teamNameRef: Ref<HTMLInputElement> = useRef()
  const membersRef: Ref<HTMLInputElement> = useRef()
  const orgNameRef: Ref<HTMLInputElement> = useRef()
  const nameRef: Ref<HTMLInputElement> = useRef()
  const emailRef: Ref<HTMLInputElement> = useRef()
  const passwordRef: Ref<HTMLInputElement> = useRef()
  const [accountType, setAccountType]: [string, any] = useState('personal')
  const [show, setShow] = useState(false)
  const [currentStep, setSCurrentStep] = useState(1)
  const [currentPage, setCurrentPage] = useState(1)
  const [paddleData, setPaddleData] = useState({email: '', type: '', quantity: ''})
  const [isAgreed, setIsAgreed] = useState(false)
  const [isTeamNameValid, setIsTeamNameValid] = useState(true)
  const [isTeamNameValidated, setIsTeamNameValidated] = useState(false)
  const [isOrgNameValid, setIsOrgNameValid] = useState(true)
  const [isOrgNameValidated, setIsOrgNameValidated] = useState(false)
  const [isMembersValid, setIsMembersValid] = useState(true)
  const [isMembersValidated, setIsMembersValidated] = useState(false)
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
  const isMobile: boolean = useBreakpointValue({ base: true, sm: true, md: false })
  const [showDescription, setShowDescription] = useState(false)
  const [paddleLoading, setPaddleLoading] = useState(false)

  const toggleDescription = useCallback(() => {
    setShowDescription(!showDescription)
  }, [showDescription])

  const onModalClose = useCallback((answerState, captchaError) => {
    if (answerState.result === resultMap.CORRECT && !captchaError) {
      // router.push(`/?action=signup&u=${emailRef.current.value}${accountType === 'personal' ? '' : `&o=${orgNameRef.current.value}&t=${teamNameRef.current.value}`}`)
      router.push('/')
    }
    onClose()
  }, [onClose, router, emailRef])

  const setTeamNameValidity = useCallback(() => {
    const teamName = teamNameRef.current?.value
    if (!teamName || teamName.length > 100) {
      setIsTeamNameValid(false)
    } else {
      setIsTeamNameValid(true)
    }
    setIsTeamNameValidated(true)
  }, [teamNameRef, setIsTeamNameValid, setIsTeamNameValidated])

  const setOrgNameValidity = useCallback(() => {
    const organizationName = orgNameRef.current?.value
    if (!organizationName || organizationName.length > 100) {
      setIsOrgNameValid(false)
    } else {
      setIsOrgNameValid(true)
    }
    setIsOrgNameValidated(true)
  }, [orgNameRef, setIsOrgNameValid, setIsOrgNameValidated])
  
  const setMembersValidity = useCallback(() => {
    const members = membersRef.current?.value
    if (members === '') {
      setIsMembersValid(false)
    } else {
      setIsMembersValid(true)
    }
    setIsMembersValidated(true)
  }, [membersRef, setIsMembersValid, setIsMembersValidated])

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
    const commonFieldsAreValid = isNameValid && isEmailValid && isPasswordValid && nameRef.current.value && emailRef.current.value && passwordRef.current.value
    const teamFieldsAreValid = isTeamNameValid && teamNameRef.current.value && isOrgNameValid && orgNameRef.current.value && isMembersValid && membersRef.current.value
    
    if (accountType === 'personal') {
      if (commonFieldsAreValid) {
        onOpen()
      } else {
        setNameValidity()
        setEmailValidity()
        setPasswordValidity()
      }
    }

    if (accountType === 'team') {
      if (commonFieldsAreValid && teamFieldsAreValid) {
        onOpen()
      } else {
        setTeamNameValidity()
        setOrgNameValidity()
        setMembersValidity()
        setNameValidity()
        setEmailValidity()
        setPasswordValidity()
        if (!teamFieldsAreValid) {
          setSCurrentStep(1)
        }
      }
    }
  }, [isTeamNameValid, isOrgNameValid, isMembersValid, isNameValid, isEmailValid, isPasswordValid, teamNameRef, orgNameRef, membersRef, nameRef, emailRef, passwordRef, onOpen, accountType])

  const getCaptchaData = useCallback(() => {
    const teamName = teamNameRef.current?.value
    const organizationName = orgNameRef.current?.value
    const members = membersRef.current?.value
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

    if (accountType === 'team') {
      capthaData.teamName = teamName
      capthaData.organizationName = organizationName
      capthaData.members = parseInt(members)
    }
    
    return capthaData
  }, [teamNameRef.current, orgNameRef.current, membersRef.current, nameRef.current, emailRef.current, passwordRef.current, accountType])
  
  const togglePwReqHighlight = useCallback(() => {
    setPwReqFocus(!pwReqFocus)
  }, [pwReqFocus])
  
  const togglePwRequirementsList = useCallback(() => {
    togglePwReqHighlight()
    setShowPwRequirements(!showPwRequirements)
  }, [showPwRequirements, togglePwReqHighlight])
  
  const onRadioChange = useCallback((radioValue) => {
    setAccountType(radioValue)
    if (radioValue === 'team') {
      setSCurrentStep(1)
    }
    //TODO reset validation state for unfilled fields.
  }, [])
  
  const onNextPage = useCallback(() => {
    setSCurrentStep(2)
  }, [])
  
  const onPrevPage = useCallback(() => {
    setSCurrentStep(1)
  }, [])

  useEffect(() => {
    let i = 1
    const waitForPaddleAndSetup = () => {
      const Paddle = (window as any).Paddle
      if (Paddle) {
        if (process.env.NEXT_PUBLIC_DEV) {
          Paddle.Environment.set('sandbox')
          Paddle.Setup({
            vendor: 2447
          })
        } else {
          Paddle.Setup({
            vendor: 117982
          })
        }
      } else if ( i <= 100 ) {
        setTimeout(waitForPaddleAndSetup, 100)
        i++
      }
    }

    if (process.browser) {
      waitForPaddleAndSetup()
    }
  }, [])

  const toPayClickHandler = useCallback(() => {
    setCurrentPage(2)
    setPaddleData({
      email: emailRef.current.value,
      type: accountType,
      quantity: membersRef.current.value
    })
    setPaddleLoading(true)
  }, [emailRef, membersRef, accountType])
  
  useEffect(() => {
    if (currentPage === 2) { // to only run it when the page has changed
      const Paddle = (window as any).Paddle
      const { email, type, quantity } = paddleData

      const loadedCallback = () => {
        setPaddleLoading(false)
      }

      if (process.env.NEXT_PUBLIC_DEV) {
        Paddle.Checkout.open({
          method: 'inline',
          email,
          title: 'Full Context Development Book - Personal Plan',
          product: 12736,
          allowQuantity: type === 'team',
          quantity: type === 'team' ? quantity : 1,
          disableLogout: true,
          frameTarget: 'paddle-checkout',
          frameInitialHeight: 600,
          frameStyle: 'width:100%; min-width:312px; background-color: white; border: none;',
          loadCallback: loadedCallback
        })
      } else {
        Paddle.Checkout.open({
          method: 'inline',
          email,
          title: 'Full Context Development Book - Personal Plan',
          product: type === 'personal' ? 600033 : 600033,
          allowQuantity: type === 'team',
          quantity: type === 'team' ? quantity : 1,
          disableLogout: true,
          frameTarget: 'paddle-checkout',
          frameInitialHeight: 416,
          frameStyle: 'width:100%; min-width:312px; background-color: white; border: none;',
          loadCallback: loadedCallback
        })
      }
    }
  }, [currentPage, paddleData])
  
  return (
    <Box w='100%' marginBottom='80px' pointerEvents='auto'>
      <Head title='Signup • Full Context Development' loadPaddle={true}/>
      <Flex direction={flexDirections}>
        {currentPage === 1 ? <>
          {isMobile && showDescription ? null : <Flex flexDir='column' alignItems='center' w={firstColWidths} pl={firstColPaddingLs}>
            <Heading as="h1" size="lg" color='white' mb={firstHeadingMarginBs} mt={firstHeadingMarginTs} textAlign={headingTextAligns}>CHOOSE THE ACCOUNT TYPE</Heading>
            <RadioGroup onChange={onRadioChange} value={accountType} color='white' mb={typeChooserMarginBs}>
              <Stack direction="row" fontWeight='bold' fontSize='0.5rem'>
                <Radio value="personal">PERSONAL</Radio>
                <Radio value="team">ORGANIZATION</Radio>
              </Stack>
            </RadioGroup>
            <Stack
              direction='column'
              spacing='24px'
              align='center'
              backgroundColor='#5635ca'
              p='20px'
              minW='352px'
              borderRadius='10px'
              zIndex='1'
              boxShadow={signupFormBoxShadows}
            >
              <Stack
                direction='column'
                spacing='24px'
                display={currentStep === 2 || accountType === 'personal' ? 'initial' : 'none'}
                minW='312px'
              >
                <FormControl id="name" isRequired isInvalid={!isNameValid}>
                  <FormLabel fontWeight='600' color='white'>{accountType === 'team' ? 'Your d' : 'D'}isplay name</FormLabel>
                  <InputGroup>
                    <Input
                      pr="4.5rem"
                      type='text'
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
                  <FormHelperText color='#cacaca'>This is how you will be called by us</FormHelperText>
                </FormControl>
                <FormControl id="email" isRequired isInvalid={!isEmailValid}>
                  <FormLabel fontWeight='600' color='white'>Email</FormLabel>
                  <InputGroup>
                    <Input
                      type='email'
                      color='white'
                      borderColor={isEmailValidated && isEmailValid ? '#31FF91' : 'white'}
                      required
                      ref={emailRef}
                      onBlur={setEmailValidity}
                      textOverflow='ellipsis'
                      _placeholder={inputPlaceholderStyles}
                    />
                    {isEmailValidated && isEmailValid && <InputRightElement children={<CheckIcon color="#31FF91" />} />}
                  </InputGroup>
                  <FormErrorMessage>The email address is missing or invalid</FormErrorMessage>
                  <FormHelperText color='#cacaca'>We won't share it with anyone</FormHelperText>
                </FormControl>
                <FormControl id="password" isRequired isInvalid={!isPasswordValid}>
                  <FormLabel fontWeight='600' color='white'>Password</FormLabel>
                  <InputGroup>
                    <Input
                      colorScheme='white'
                      pr="5.8rem"
                      type={show ? "text" : "password"}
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
                        {show ? <ViewOffIcon w='1.2rem' h='1.2rem' /> : <ViewIcon w='1.2rem' h='1.2rem' />}
                      </Button>
                      {isPasswordValidated && isPasswordValid && <CheckIcon color="#31FF91" ml='5px' />}
                    </InputRightElement>
                  </InputGroup>
                  <FormErrorMessage>The password is missing or invalid</FormErrorMessage>
                  <FormHelperText color='#cacaca'>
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
              </Stack>
              <Stack
                direction='column'
                spacing='24px'
                display={currentStep === 2 || accountType === 'personal' ? 'none' : 'initial'}
                mt={currentStep === 2 || accountType === 'personal' ? null : '0 !important'}
                minW='312px'
              >
                <FormControl id="orgName" isRequired isInvalid={!isOrgNameValid}>
                  <FormLabel fontWeight='600' color='white'>Organization name</FormLabel>
                  <InputGroup>
                    <Input
                      pr="4.5rem"
                      type='text'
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
                  <FormHelperText color='#cacaca'>It has to be unique in our system</FormHelperText>
                </FormControl>
                <FormControl id="teamName" isRequired isInvalid={!isTeamNameValid}>
                  <FormLabel fontWeight='600' color='white'>Team name</FormLabel>
                  <InputGroup>
                    <Input
                      pr="4.5rem"
                      type='text'
                      color='white'
                      borderColor={isTeamNameValidated && isTeamNameValid ? '#31FF91' : 'white'}
                      required
                      ref={teamNameRef}
                      onBlur={setTeamNameValidity}
                      _placeholder={inputPlaceholderStyles}
                    />
                    {isTeamNameValidated && isTeamNameValid && <InputRightElement children={<CheckIcon color="#31FF91" />} />}
                  </InputGroup>
                  <FormErrorMessage>The name is missing or invalid</FormErrorMessage>
                  <FormHelperText color='#cacaca'>It will be used to create the first team for you</FormHelperText>
                </FormControl>
                <FormControl id="members" isRequired isInvalid={!isMembersValid}>
                  <FormLabel fontWeight='600' color='white'># of members</FormLabel>
                  <NumberInput defaultValue={3} min={3} max={50000} onBlur={setMembersValidity} borderColor={isMembersValidated && isMembersValid ? '#31FF91' : 'white'}>
                    <NumberInputField color='white' ref={membersRef} />
                    <NumberInputStepper>
                      <NumberIncrementStepper color='white' />
                      <NumberDecrementStepper color='white' />
                    </NumberInputStepper>
                  </NumberInput>
                  <FormErrorMessage>You must provide a number between 3 and 50.000</FormErrorMessage>
                  <FormHelperText color='#cacaca'>The number of accounts that will use the services</FormHelperText>
                </FormControl>
              </Stack>
              <Stack
                direction='column'
                spacing='24px'
                display={currentStep === 2 || accountType === 'personal' ? 'initial' : 'none'}
                w='100%'
              >
                <Flex direction='row' justifyContent='center'>
                  <Checkbox size='md' mr='6px' onChange={handleAgreedClick} />
                  <Agreement color='white' fontSize='0.7rem'>I read and agree to the <Link href='/legal' as={NextLink} isExternal passHref><LegalLink target='_blank'>legal stuff</LegalLink></Link></Agreement>
                </Flex>
                <Flex direction='row' justifyContent='center' alignItems='center' w='100%' pos='relative' mt='24px'>
                  {currentStep === 2 && accountType !== 'personal' ? (
                    <Button
                      h="1.75rem"
                      size="sm"
                      onClick={onPrevPage}
                      _hover={showPasswordIconHoverStyles}
                      _active={noBg}
                      variant='ghost'
                      color='white'
                      pos='absolute'
                      left='0'>
                      &larr; Previous
                    </Button>
                  ) : null}
                  <SignupButton colorScheme="teal" variant="solid" onClick={toPayClickHandler} disabled={!isAgreed}>
                    To pay
                  </SignupButton>
                </Flex>
              </Stack>)
              <Flex direction='row' justifyContent='flex-end' alignItems='center' w='100%' pos='relative' display={currentStep === 2 || accountType === 'personal' ? 'none' : 'flex'}>
                <Button
                  h="1.75rem"
                  size="sm"
                  onClick={onNextPage}
                  _hover={showPasswordIconHoverStyles}
                  _active={noBg}
                  variant='ghost'
                  color='white'>
                  Next ➞
                </Button>
              </Flex>
              <Captcha isOpen={isOpen} onClose={onModalClose} getCaptchaData={getCaptchaData} successMessage={CaptchaSuccess} />
            </Stack>
          </Flex>}
          <Flex w={secondColWidths} h='100%' order={flexOrders} zIndex='1' direction='column' justify='center' align='flex-start' pl='50px'>
              <Heading as="h1" size="lg" mt={thanksMarginTs} color='rgb(53, 61, 77)' fontSize={thanksFontSizes} textAlign={headingTextAligns}>{
                isMobile
                  ? 'SIGN UP'
                  : 'Full Context Development'
              }</Heading>
              <Heading as="h2" size="2xl" mt={thanksMarginTs} color='rgb(53, 61, 77)' textAlign='center' fontStyle='italic' pl='60px'>The way to create value with code</Heading>
              {isMobile
                ? <Flex
                    pos='relative'
                    top={!showDescription ? '135px' : '15px'}
                    justify='center'
                    mb='-15px'
                  >
                    <Button
                      as={Text}
                      onClick={toggleDescription}
                      color='white'
                      fontWeight='bold'
                      textAlign='center'
                      bg='none'
                      _hover={TransparentButtonHoverStyles}
                      _active={TransparentButtonActiveStyles}
                      _focus={TransparentButtonFocusStyles}
                      border='1px solid gray'
                      p='0 5px'
                      h='30px'
                    >
                      {!showDescription ? 'Description' : 'Close'}
                      <Icon as={!showDescription ? GoQuestion : GoX} fontSize='20px' ml='5px' pos='relative' top='1px' />
                    </Button>
                  </Flex>
                : null  
              }
              {isMobile && !showDescription ? null : <Box
                w={descriptionWidths}
                maxW='880px'
                minH='490px'
                m={descriptionMargins}
                borderRadius='10px'
                backgroundColor='transparent'
                pl={descriptionPl}
                color='#6a6a6a'
                boxShadow={descriptionBoxShadows}
              >
                {accountType === 'personal'
                  ? (<>
                      <Heading as="h2" size="xl" textAlign='center'>
                        <Icon
                          as={IoPersonOutline}
                          w='2.5rem'
                          h='2.5rem'
                          mr='11px'
                          pos='relative'
                          top='-3px'
                        />The Personal Account
                      </Heading>

                      <Text fontSize='1.4rem' fontWeight='bold' textAlign='center'>GIVES YOU</Text>
                      <List
                        fontSize='1.3rem'
                        fontWeight='400'
                        fontFamily='Inter,sans-serif'
                        m='15px auto 0 auto'
                        w='430px'
                        spacing={2.5}
                        textAlign='start'
                        
                      >
                        <ListItem><ListIcon as={GiCheckMark} color='teal.500' fontSize='1.3rem'/>Lifetime access to the online book</ListItem>
                        <ListItem><ListIcon as={GiCheckMark} color='teal.500' fontSize='1.3rem'/>Simultanious login from up to 4 devices</ListItem>
                        <ListItem><ListIcon as={GiCheckMark} color='teal.500' fontSize='1.3rem'/>Membership in our closed communities</ListItem>
                        <ListItem><ListIcon as={GiCheckMark} color='teal.500' fontSize='1.3rem'/>The right to contribute to the material</ListItem>
                        <ListItem><ListIcon as={GiCheckMark} color='teal.500' fontSize='1.3rem'/>A public showcase of your contributions</ListItem>
                        <ListItem><ListIcon as={GiCheckMark} color='teal.500' fontSize='1.3rem'/>All future updates</ListItem>
                      </List>
                      <Text textAlign='center' mt='20px' color='#888'><sup>*</sup>See the Features page for an in depth explanation of how contribution work</Text>
                    </>)
                  : (<>
                    <Heading as="h2" size="xl" textAlign='center'>
                      <Icon
                        as={VscOrganization}
                        w='2.5rem'
                        h='2.5rem'
                        mr='11px'
                        pos='relative'
                        top='-3px'
                      />The Organization Account
                    </Heading>

                    <Text fontSize='1.4rem' fontWeight='bold' textAlign='center'>GIVES YOU</Text>
                    <List
                      fontSize='1.3rem'
                      fontWeight='400'
                      fontFamily='Inter,sans-serif'
                      m='15px auto 0 auto'
                      w='520px'
                      spacing={2.5}
                      textAlign='start' 
                    >
                      <ListItem><ListIcon as={GiCheckMark} color='teal.500' fontSize='1.3rem'/>A discounted per member price</ListItem>
                      <ListItem><ListIcon as={GiCheckMark} color='teal.500' fontSize='1.3rem'/>An organization admin account</ListItem>
                      <ListItem><ListIcon as={GiCheckMark} color='teal.500' fontSize='1.3rem'/>Creating teams inside your organization</ListItem>
                      <ListItem><ListIcon as={GiCheckMark} color='teal.500' fontSize='1.3rem'/>Inviting users to your teams</ListItem>
                      <ListItem><ListIcon as={GiCheckMark} color='teal.500' fontSize='1.3rem'/>Allowing them lifetime access to the online book</ListItem>
                      <ListItem><ListIcon as={GiCheckMark} color='teal.500' fontSize='1.3rem'/>All future updates</ListItem>
                    </List>
                    <Text textAlign='center' mt='20px' color='#888'><sup>*</sup>See the Features page for an in depth explanation of how teams work</Text>
                  </>)
                }
              </Box>}

          </Flex>
        </>   
          : currentPage === 2 ? <>
            <Flex flexDir='column' alignItems='center' w={firstColWidths} pl={firstColPaddingLs} zIndex='1'>
              <Heading as="h1" size="lg" color='white' mt={firstHeadingMarginTs} mb='33px' textAlign={headingTextAligns} fontWeight='400'>
                <Icon as={IoShieldCheckmarkOutline} fontSize='2.5rem' /> Pay securely using our partner
                </Heading>
              <Link href='https://paddle.com' target='_blank' mb='33px' minH='45px'>
                <Image src='/paddle.svg' width='120px'/>
              </Link>
              <PaddleWrapper className="paddle-checkout" minW='500px' boxShadow={signupFormBoxShadows} mb='80px' hideContent={paddleLoading} pos='relative'>
                {paddleLoading ? <Flex
                  direction='column'
                  justify='center'
                  align='center'
                  pos='absolute'
                  top='50%'
                  left='0'
                  right='0'
                  bg='white'
                  boxShadow={signupFormBoxShadows}
                  minH='500px'
                  borderRadius='8px'
                >
                  <motion.div
                    animate={{ scale: [0.8, 1.2], opacity: [0.3, 1] }}
                    transition={{ repeat: Infinity, repeatType: "reverse", duration: 0.6 }}
                  >
                    <Icon as={GoCreditCard} fontSize='4rem' color='rgb(53, 61, 77)'/>
                  </motion.div>
                </Flex> : null}
              </PaddleWrapper>
            </Flex>
            <Flex w={secondColWidths} h='100%' order={flexOrders} zIndex='1' direction='column' justify='center' align='flex-start' pl='50px'>
              <Heading as="h1" size="lg" mt={thanksMarginTs} color='rgb(53, 61, 77)' fontSize={thanksFontSizes} textAlign={headingTextAligns}>{
                isMobile
                  ? 'SIGN UP'
                  : 'Full Context Development'
              }</Heading>
              <Heading as="h2" size="2xl" mt={thanksMarginTs} color='rgb(53, 61, 77)' textAlign='center' fontStyle='italic' pl='60px'>The way to create value with code</Heading>
              <Box
                w={descriptionWidths}
                maxW='880px'
                minH='490px'
                m={descriptionMargins}
                borderRadius='10px'
                backgroundColor='transparent'
                pl={descriptionPl}
                color='#6a6a6a'
                boxShadow={descriptionBoxShadows}
              ></Box>
            </Flex>
        </>
        : <>
        </>
      }
      </Flex>
      <RegStepper currentPage={currentPage}/>
    </Box>
  )
}

const RegStepper = ({ currentPage }) => {
  return <>
    <HStack justify='center'>
      <Icon as={currentPage === 1 ? FaRegDotCircle : MdCheckCircle} color='rgba(53, 61, 77, 0.8)' fontSize={currentPage === 1 ? null : '1.25rem'} ></Icon>
      <Text color='rgb(53, 61, 77, 0.8)'>Step 1: Account info</Text>
      <Progress value={currentPage >= 2 ? 100 : 0} w='10%' colorScheme='blackAlpha' size='xs'/>
      <Icon as={currentPage < 2 ? FaRegCircle : currentPage === 2 ? FaRegDotCircle : MdCheckCircle} color='rgb(53, 61, 77, 0.8)' fontSize={currentPage < 2 ? null : currentPage === 2 ? null : '1.25rem'}></Icon>
      <Text color='rgb(53, 61, 77, 0.8)'>Step 2: Payment</Text>
      <Progress value={currentPage === 3 ? 100 : 0} w='10%' colorScheme='blackAlpha' size='xs'/>
      <Icon as={currentPage < 3 ? FaRegCircle : MdCheckCircle} color='rgb(53, 61, 77, 0.8)' fontSize={currentPage < 3 ? null : '1.25rem'}></Icon>
      <Text color='rgb(53, 61, 77, 0.8)'>Step 3: Start reading</Text>
    </HStack>
  </>
}
