import {useState, useCallback, useRef, Ref, useEffect} from 'react'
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
  useBreakpointValue
} from '@chakra-ui/react'
import { CheckIcon, ViewIcon, ViewOffIcon } from '@chakra-ui/icons'
import { IoPersonOutline } from 'react-icons/io5'
import { VscOrganization } from 'react-icons/vsc'
import { GoQuestion, GoX } from 'react-icons/go'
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

const showPasswordIconHoverStyles = { color: '#319795' }

const flexDirections: any = ['column', 'column', 'row']
const flexOrders: any = ['-1', '-1', '2', '2']
const firstColWidths = ['100%', '100%', '45%', '40%']
const secondColWidths = ['100%', '100%', '55%', '60%']
const thanksMarginTs = [ null, null, null, '20px']
const thanksFontSizes = ['35px', '35px', '50px', '65px', '85px']
const headingTextAligns: any = ['center', 'center', null]
const firstHeadingMarginTs = [null, null, '20px', '20px', '60px']
const firstHeadingMarginBs = ['35px', '35px', '30px', '35px', '50px']
const firstColPaddingLs: any = [null, null, '50px', '0']
const typeChooserMarginBs = ['80px', '80px', '30px', '50px', '50px']
const signupFormBoxShadows = [null, null, '5px 5px 30px black']
const descriptionWidths = ['calc(100% - 16px)', 'calc(100% - 16px)', '80%', '90%', null]
const descriptionMargins = ['58px 8px 80px 8px', '58px 8px 80px 8px', '50px 0 0 0', '70px 0 0 0', '130px 0 0 0']
const descriptionBoxShadows = ['0 0 30px black', '0 0 30px black', 'none']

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
    if (process.browser) {
      const Paddle = (window as any).Paddle
      Paddle.Setup({
        vendor: 117982
      });

      Paddle.Checkout.open({
        method: 'inline',
        email: 'szemetem@gmail.com',
        title: 'Full Context Development Book - Personal Plan',
        product: 600033,
        allowQuantity: false,
        disableLogout: true,
        frameTarget: 'paddle-checkout',
        frameInitialHeight: 416,
        frameStyle: 'width:100%; min-width:312px; background-color: white; border: none;'
      })
    }
  }, [])
  
  return (
    <Box w='100%' marginBottom='80px' pointerEvents='auto'>
      <Head title='Signup • Full Context Development' loadPaddle/>
      <Flex direction={flexDirections}>
        {isMobile && showDescription ? null : <Flex flexDir='column' alignItems='center' w={firstColWidths} pl={firstColPaddingLs}>
          <Heading as="h1" size="lg" color='white' mb={firstHeadingMarginBs} mt={firstHeadingMarginTs} textAlign={headingTextAligns}>CHOOSE THE ACCOUNT TYPE</Heading>
          <RadioGroup onChange={onRadioChange} value={accountType} color='white' mb={typeChooserMarginBs}>
            <Stack direction="row" fontWeight='bold' fontSize='0.5rem'>
              <Radio value="personal">PERSONAL</Radio>
              <Radio value="team">TEAM</Radio>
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
              display={currentStep === 2 || accountType === 'personal' ? 'initial' : 'none'} minW='312px'>
              <FormControl id="name" isRequired isInvalid={!isNameValid}>
                <FormLabel color='white'>{accountType === 'team' ? 'Your f' : 'F'}irst name</FormLabel>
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
                <FormHelperText color='white'>We won't share it with anyone</FormHelperText>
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
                      {show ? <ViewOffIcon w='1.2rem' h='1.2rem' /> : <ViewIcon w='1.2rem' h='1.2rem' />}
                    </Button>
                    {isPasswordValidated && isPasswordValid && <CheckIcon color="#31FF91" ml='5px' />}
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
            </Stack>
            <Stack
              direction='column'
              spacing='24px'
              display={currentStep === 2 || accountType === 'personal' ? 'none' : 'initial'}
              mt={currentStep === 2 || accountType === 'personal' ? null : '0 !important'}
              minW='312px'
            >
              <FormControl id="orgName" isRequired isInvalid={!isOrgNameValid}>
                <FormLabel color='white'>Organization name</FormLabel>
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
                <FormHelperText color='white'>It has to be unique in our system</FormHelperText>
              </FormControl>
              <FormControl id="teamName" isRequired isInvalid={!isTeamNameValid}>
                <FormLabel color='white'>Team name</FormLabel>
                <InputGroup>
                  <Input
                    pr="4.5rem"
                    type='text'
                    placeholder="Enter a name"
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
                <FormHelperText color='white'>This will be displayed for every member</FormHelperText>
              </FormControl>
              <FormControl id="members" isRequired isInvalid={!isMembersValid}>
                <FormLabel color='white'># of members</FormLabel>
                <NumberInput defaultValue={3} min={3} max={50000} onBlur={setMembersValidity} borderColor={isMembersValidated && isMembersValid ? '#31FF91' : 'white'}>
                  <NumberInputField color='white' ref={membersRef} />
                  <NumberInputStepper>
                    <NumberIncrementStepper color='white' />
                    <NumberDecrementStepper color='white' />
                  </NumberInputStepper>
                </NumberInput>
                <FormErrorMessage>You must provide a number between 3 and 50.000</FormErrorMessage>
                <FormHelperText color='white'>The number of accounts that will use the services</FormHelperText>
              </FormControl>
            </Stack>
            <Stack
              direction='column'
              spacing='24px'
              display={currentStep === 2 || accountType === 'personal' ? 'initial' : 'none'} w='100%'>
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
                <SignupButton colorScheme="teal" variant="solid" onClick={onSignup} disabled={!isAgreed}>
                  Signup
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
        <Flex w={secondColWidths} h='100%' order={flexOrders} zIndex='1' direction='column' justify='center' align='center'>
            <Heading as="h1" size="lg" mt={thanksMarginTs} color='rgb(53, 61, 77)' fontSize={thanksFontSizes} textAlign={headingTextAligns}>{
              isMobile
                ? 'SIGN UP'
                : 'About signing up'
            }</Heading>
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
              minH='500px'
              m={descriptionMargins}
              borderRadius='10px'
              backgroundColor='transparent'
              p='25px'
              color='#6a6a6a'
              boxShadow={descriptionBoxShadows}
            >
              {accountType === 'personal'
                ? (<>
                    <Heading as="h2" size="lg">
                      <Icon
                        as={IoPersonOutline}
                        w='1.9rem'
                        h='1.9rem'
                        mr='11px'
                        pos='relative'
                        top='-1px'
                      /><br/>{isMobile? 'Personal account' : 'To a personal account'}
                    </Heading>
                    <br />
                    <Text fontSize='1rem' fontWeight='bold'>DESCRIPTION</Text>
                    <Text fontSize='1.1rem'>
                      The personal account type is suitable for individuals who want to access the training and/or track the context of
                      their own solo projects.
                    </Text>
                    <br />
                    <Text fontSize='1rem' fontWeight='bold'>GENERAL</Text>
                    <Text fontSize='1.1rem'>
                      Registration is a 2 step process on our site. The first step is to create a user account here.
                      Once confirmed you will be able to log in and complete the payment step to gain full access to the products.
                    </Text>
                    <br />
                    <Text fontSize='1rem' fontWeight='bold'>PRICING</Text>
                    <Text fontSize='1.1rem'>
                      The basic personal account costs 50$/€.
                      You can get the premium category for an extra 10$/€.
                      For a better price, consider buying a team account instead.
                      To see what's included in the price and other details check out our Pricing page.
                    </Text>
                  </>)
                : (<>
                    <Heading as="h2" size="lg">
                      <Icon
                        as={VscOrganization}
                        w='1.9rem'
                        h='1.9rem'
                        mr='11px'
                        pos='relative'
                        top='-1px'
                      />{isMobile? 'Team account' : 'To a team account'}
                    </Heading>
                    <br />
                    <Text fontSize='1rem' fontWeight='bold'>DESCRIPTION</Text>
                    <Text fontSize='1.1rem'>
                      The team accunt type is suitable for groups of 3 or more to get access to the training and/or context map for a discounted price
                      and share their project data with the team.
                    </Text>
                    <br />
                    <Text fontSize='1rem' fontWeight='bold'>HOW IT WORKS</Text>
                    <Text fontSize='1.1rem'>
                      By registering you will create an organization that can actually host many teams and the first team inside it.
                      You will be able to invite people to your team via email up to the member limit.
                    </Text>
                    <br />
                    <Text fontSize='1rem' fontWeight='bold'>GENERAL</Text>
                    <Text fontSize='1.1rem'>
                      Registration is a 2 step process on our site. The first step is to create a user account here.
                      Once confirmed you will be able to log in and complete the payment step to gain full access to the products.
                    </Text>
                    <br />
                    <Text fontSize='1rem' fontWeight='bold'>PRICING</Text>
                    <Text fontSize='1.1rem'>
                      The team account is starting from 45$/€ per account and decreases in multiple steps to 35$/€ per account at or above 100 seats.
                      The cost of the premium package is starting from an extra 10$/€ per account and ends at plus 5$/€.
                      To see what's included in the price and other details check out our Pricing page.
                    </Text>
                  </>)
              }
            </Box>}
          <Box className="paddle-checkout" minW='500px' display='none'/>
        </Flex>
      </Flex>
    </Box>
  )
}
