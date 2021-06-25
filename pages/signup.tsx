import { useState, useCallback, useRef, Ref, useEffect, useContext } from 'react'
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
  Image,
  Skeleton,
  ScaleFade,
  useToast,
  VStack,
} from '@chakra-ui/react'
import { CheckIcon, ViewIcon, ViewOffIcon, ChevronDownIcon, ChevronUpIcon } from '@chakra-ui/icons'
import { IoPersonOutline, IoShieldCheckmarkOutline } from 'react-icons/io5'
import { VscOrganization } from 'react-icons/vsc'
import { GoCreditCard } from 'react-icons/go'
import { IoMdLogIn } from 'react-icons/io'
import styled from '@emotion/styled'
import NextLink from 'next/link'
import Head from 'components/Head'
import { validPassword } from 'lib/passwordValidator'
import { unselectable } from 'styles/util'
import { useEmailValidation } from 'hooks/useEmailValidation'
import { noBg, noOutline } from 'elements/Button'
import { inputPlaceholderStyles } from 'elements/Input'
import { MdCheckCircle } from 'react-icons/md'
import { FaBook, FaRegCircle, FaRegDotCircle } from 'react-icons/fa'
import { GiCheckMark } from 'react-icons/gi'
import { FiShoppingCart } from 'react-icons/fi'
import { IoMdCheckmarkCircleOutline } from 'react-icons/io'
import { checkAccountData, clientSignup } from 'lib/services/signupClientService'
import { login } from 'lib/services/sessionClientService'
import { normalize } from 'lib/normalizeString'
import { statusMap } from 'lib/services/sessionResponseHelper'
import { UserContext } from 'contexts/UserProvider'
import { useRouter } from 'next/router'
import { BackgroundContext } from 'contexts/BackgroundProvider'
import { siteMarginTops } from 'components/SiteLayout'

const SignupButton = styled(Button)`
  min-width: 100px;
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

const FilteringBox = ({ hideContent, ...rest }) => <Box {...rest}/>

const PaddleWrapper = styled(FilteringBox)`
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

const StyledMotionDivOne = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  z-index: 1;

  @media screen and (min-width: 48em) {
    width: 45%;
    padding-left: 50px;
  }

  @media screen and (min-width: 62em) {
    width: 40%;
    padding-left: 0;
  }
`

const StyledMotionDivTwo = styled(motion.div)`
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 100%;
  z-index: 1;

  @media screen and (min-width: 48em) {
    width: 55%;
    order: 2;
  }

  @media screen and (min-width: 62em) {
    width: 60%;
    padding-left: 50px;
  }
`

const showPasswordIconHoverStyles = { color: '#319795' }

const flexDirections: any = ['column', 'column', 'row']
const flexOrders: any = ['-1', '-1', '2', '2']
const firstColWidths = ['100%', '100%', '45%', '40%']
const secondColWidths = ['100%', '100%', '55%', '60%']
const brandMt = [ '0', '0', '0', '0', '20px']
const brandFs = ['45px', '45px', '50px', '60px', '65px', '70px']
const sloganFontSizes = ['0', '0', '24px', '28px', '36px', '48px']
const accTypeFs = { base: '24px', xl: '36px'}
const featuresFs = { base: '1rem', md: '1.1rem', xl: '1.4rem'}
const featureListFs = { base: '1rem', md: '1.1rem', xl: '1.3rem'}
const featureListW = { base: '360px', md: '370px', xl: '430px'}
const featuresMinH = { base: '295px', md: '410px', xl: '490px'}
const secondColPl = { base: '0', md: '20px', lg: '0'}
const paddleMinW = { base: '312px', md: '360px', xl: '500px'}
const paddleW = { base: '90%', xl: 'auto'}
const bookFs = { base: '1.5rem', xl: '2rem' }
const thankYouFs = { base: '36px', lg: '48px'}
const welcomeFs = { base: '1.8rem', lg: '2.5rem'}
const welcomeMt = { base: '20vw', xl: '15vw', '2xl': '10vw' }
const headingTextAligns: any = ['center', 'center', null]
const firstHeadingMarginTs = ['0', '0', '20px', '20px', '60px']
const firstHeadingMarginBs = ['35px', '35px', '30px', '35px', '50px']
const firstColPaddingLs: any = [null, null, '50px', '0']
const typeChooserMarginBs = ['20px', '20px', '30px', '50px', '50px']
const signupFormBoxShadows = ['4px 4px 10px 3px #797979', '4px 4px 10px 3px #797979', '5px 5px 30px black']
const descriptionWidths = ['100%', '100%', '100%', '100%', null]
const descriptionMargins = ['10px 0', '10px 0', '160px 0 0 0', '160px 0 0 0', '180px 0 0 0']
const priceMargins = ['58px 8px 80px 8px', '58px 8px 80px 8px', '120px 0 0 0', '120px 0 0 0', '160px 0 0 0']
const descriptionBoxShadows = ['none']
const descriptionPl = ['10px', '0']
const sloganPl = { base: 0, '2xl': '60px'}
const sloganW = { base: '100%', '2xl': 'auto'}
const subTextMarginTs = { base: '30px', lg: '20px'}
const thanksPadding = { base: '0', lg: null }
const descriptionBg = ['transparent']
const descIconSize = { base: '1.8rem', lg: '2.5rem'}

const accountInfoInit = { email: '', type: '', quantity: '', name: '', orgName: '', teamName: '', password: '' }
const marginTopsNotAtTop = ['64px', '64px']

const eventCallback = (data) => {
  const win = window as any

  if (data.event === 'Checkout.Loaded') {
    win.FCD.setPaddleLoading(false)
  }

  const tax = data.eventData.checkout.prices.customer.total_tax
  const total = data.eventData.checkout.prices.customer.total
  const sub = total - tax

  win.FCD.setSubTotal(sub)
  win.FCD.setTax(tax)
  win.FCD.setTotal(total)
}

export default function Signup() {
  const teamNameRef: Ref<HTMLInputElement> = useRef()
  const membersRef: Ref<HTMLInputElement> = useRef()
  const orgNameRef: Ref<HTMLInputElement> = useRef()
  const nameRef: Ref<HTMLInputElement> = useRef()
  const emailRef: Ref<HTMLInputElement> = useRef()
  const passwordRef: Ref<HTMLInputElement> = useRef()
  const [accountType, setAccountType]: [string, any] = useState('personal')
  const [show, setShow] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const [currentPage, setCurrentPage] = useState(1)
  const [accountData, setAccountData] = useState(accountInfoInit)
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
  const isMobile: boolean = useBreakpointValue({ base: true, sm: true, md: false })
  const [paddleLoading, setPaddleLoading] = useState(false)
  const [perMemberPrice, setPerMemberPrice] = useState(55)
  const [subTotal, setSubTotal] = useState(0)
  const [tax, setTax] = useState(0)
  const [total, setTotal] = useState(0)
  const [initCheckout, setInitCheckout] = useState(false)
  const [isGenerating, setIsGenerating] = useState(true)
  const [revealWelcome, setRevealWelcome] = useState(false)
  const [generationError, setGenerationError] = useState(0)
  const [loginProgress, setLoginProgress] = useState(false)
  const {loggedIn} = useContext(UserContext)
  const toast = useToast()
  const router = useRouter()
  const [checkingAccountData, setCheckingAccountData] = useState(false)
  const [signupIssues, setSignupIssues] = useState(null)
  const [showIssues, setShowIssues] = useState(true)
  const [mobileStep, setMobileStep] = useState(1)
  const { setBgView } = useContext(BackgroundContext)
  const [cartOpen, setCartOpen] = useState(false)

  useEffect(() => {
    const win = window as any
    win.FCD = {
      setSubTotal,
      setTax,
      setTotal,
      setPaddleLoading
    }
    setBgView('accountType') // for mobile

    return () => {
      win.FCD = null
      delete win.FCD
      setBgView('default') // to make sure it's cleaned up on back navigation 
    }
  }, [])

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

  const finishSignup = useCallback(async (checkoutId) => {
    setBgView('finishSignup')
    window.scrollTo(0, 0)
    const win = window as any
    const { type, name, email, password, orgName, teamName, quantity } = win.FCD.accountData

    const signupData: any = {
      name,
      email,
      password,
      checkoutId,
      accountType: type
    }

    if (type === 'team') {
      signupData.teamName = teamName
      signupData.organizationName = orgName
      signupData.members = parseInt(quantity)
    }
    
    const fiveSec = setTimeout(() => {
      setGenerationError(5)
    }, 5000)

    const thirtySec = setTimeout(() => {
      setIsGenerating(false)
      setGenerationError(30)
    }, 30000)

    try {
      setIsGenerating(true)
      await clientSignup(signupData)
      clearTimeout(fiveSec)
      clearTimeout(thirtySec)
      setIsGenerating(false)
      setGenerationError(0)
    } catch (error) {
      clearTimeout(fiveSec)
      clearTimeout(thirtySec)
      setIsGenerating(false)
      setGenerationError(30)
    }
  }, [])
  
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
      setCurrentStep(1)
    }
    setSignupIssues(null)
    if (!nameRef.current.value) {
      setIsNameValid(true)
      setIsNameValidated(false)
    }
    if (!emailRef.current.value || signupIssues?.email || signupIssues?.burner) {
      if (emailRef.current.value) {
        setEmailValidity()
      } else {
        setEmailValidity({ reset: true })
      }
    }
    if (!passwordRef.current.value) {
      setIsPasswordValid(true)
      setIsPasswordValidated(false)
    }
    if (!orgNameRef.current.value || signupIssues?.org) {
      setIsOrgNameValid(true)
      setIsOrgNameValidated(false)
    }
    if (!teamNameRef.current.value) {
      setIsTeamNameValid(true)
      setIsTeamNameValidated(false)
    }
    if (!membersRef.current.value) {
      setIsMembersValid(true)
      setIsMembersValidated(false)
    }
  }, [signupIssues, nameRef, emailRef, passwordRef, orgNameRef, teamNameRef, membersRef])
  
  const onNextStep = useCallback(() => {
    setCurrentStep(2)
  }, [])
  
  const onPrevStep = useCallback(() => {
    setCurrentStep(1)
  }, [])
   
  const paddleSuccessHandler = useCallback((data) => {
    setCurrentPage(3)

    finishSignup(data.checkout.id)
  }, [])

  useEffect(() => {
    let i = 1
    const waitForPaddleAndSetup = () => {
      const Paddle = (window as any).Paddle
      if (Paddle) {
        if (process.env.NEXT_PUBLIC_DEV) {
          Paddle.Environment.set('sandbox')
          Paddle.Setup({
            vendor: 2447,
            eventCallback
          })
        } else {
          Paddle.Setup({
            vendor: 117982,
            eventCallback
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
    const next = async () => {
      const accountData = {
        type: accountType,
        name: nameRef.current.value,
        email: emailRef.current.value,
        password: passwordRef.current.value,
        orgName: orgNameRef.current.value,
        teamName: teamNameRef.current.value,
        quantity: membersRef.current.value,
      }
      setSignupIssues(null)
      setCheckingAccountData(true)
      const { message, issues } = await checkAccountData({
        accountType,
        email: accountData.email,
        organizationName: accountData.orgName
      })
      setCheckingAccountData(false)

      if (message) {
        toast({
          title: 'Error',
          description: message,
          status: 'error',
          duration: 9000,
          isClosable: true,
        })
      } else if (issues) {
        setSignupIssues(issues)
        setShowIssues(true)
        if (issues.burner) {
          setEmailValidity({ force: { value: false } })
        }
        if (issues.email) {
          setEmailValidity({ force: { value: false } })
        }
        if (issues.org) {
          setIsOrgNameValid(false)
          setIsOrgNameValidated(true)
          setCurrentStep(1)
        }
      } else {
        const win = window as any
        win.FCD.accountData = accountData

        setBgView('default')
        setMobileStep(3)
        window.scrollTo(0, 0)
        setAccountData(accountData)
        setPerMemberPrice(getMemberPrice(accountData.quantity))
        setCurrentPage(2)
        setPaddleLoading(true)
        setInitCheckout(true)
      }
    }

    const commonFieldsAreValid = isNameValid && isEmailValid && isPasswordValid && nameRef.current.value && emailRef.current.value && passwordRef.current.value
    const teamFieldsAreValid = isTeamNameValid && teamNameRef.current.value && isOrgNameValid && orgNameRef.current.value && isMembersValid && membersRef.current.value
    
    if (accountType === 'personal') {
      if (commonFieldsAreValid) {
        next()
      } else {
        setNameValidity()
        setEmailValidity()
        setPasswordValidity()
      }
    }

    if (accountType === 'team') {
      if (commonFieldsAreValid && teamFieldsAreValid) {
        next()
      } else {
        setTeamNameValidity()
        setOrgNameValidity()
        setMembersValidity()
        setNameValidity()
        setEmailValidity()
        setPasswordValidity()
        if (!teamFieldsAreValid) {
          setCurrentStep(1)
        }
      }
    }
  }, [isTeamNameValid, isOrgNameValid, isMembersValid, isNameValid, isEmailValid, isPasswordValid, teamNameRef, orgNameRef, membersRef, nameRef, emailRef, passwordRef, accountType])

  useEffect(() => {
    if (initCheckout) { // to only run it when the page has rendered the paddle container
      const Paddle = (window as any).Paddle
      const { email, type, quantity } = accountData 

      Paddle.Checkout.open({
        method: 'inline',
        email,
        title: 'Full Context Development Book - Personal Plan',
        product: getProductId(type, quantity, process.env.NEXT_PUBLIC_DEV) ,
        allowQuantity: type === 'team',
        quantity: type === 'team' ? quantity : 1,
        disableLogout: true,
        frameTarget: 'paddle-checkout',
        frameInitialHeight: 600,
        frameStyle: 'width:100%; min-width:312px; background-color: white; border: none;',
        successCallback: paddleSuccessHandler
      })

      setInitCheckout(false)
    }
  }, [initCheckout, accountData])

  const onPrevStepClick = useCallback(() => {
    setCurrentPage(1)
  }, [])

  useEffect(() => {
    if (currentPage === 1 && accountData.type !== '') {
      const { name, email, password, orgName, teamName, quantity } = accountData
      nameRef.current.value = name
      emailRef.current.value = email
      passwordRef.current.value = password
      orgNameRef.current.value = orgName
      teamNameRef.current.value = teamName
      membersRef.current.value = quantity
      setIsAgreed(true)
    }
    if (currentPage === 3) {
      setTimeout(() => {
        setRevealWelcome(true)
      }, 1200)
    }
  }, [currentPage, accountData, nameRef, emailRef, passwordRef, orgNameRef, teamNameRef, membersRef])

  const onLogin = useCallback(async () => {
    const { email, password, orgName, teamName, type } = accountData
    setLoginProgress(true)
    const loginParams = { email, password }
    if (type === 'team') {
      loginParams['teamHandler'] = normalize(teamName)
      loginParams['orgHandler'] = normalize(orgName)
    }
    const result = await login(loginParams)
    setLoginProgress(false)
    if (result.status === statusMap.LOGGEDIN) {
      loggedIn(result.data)
      router.push('/')
    } else if (result.status === statusMap.ERROR) {
      toast({
        title: 'Failed to log in',
        description: 'We are extremly sorry to fail you at the first time! Please try again later and if the problem persists contact support.',
        status: 'error',
        duration: 9000,
        isClosable: true,
      })
    }
  }, [router, accountData])

  const forwardMobileStep = useCallback(() => {
    const nextStep = mobileStep + 1
    if (nextStep === 2) {
      setBgView('account')
    } else {
      setBgView('default')
    }
    if (nextStep === 3) {
      setCurrentPage(2)
    }
    setMobileStep(nextStep)
    window.scrollTo(0, 0)
  }, [mobileStep])

  const backwardMobileStep = useCallback(() => {
    const prevStep = mobileStep - 1
    
    if (prevStep === 1) {
      setBgView('accountType')
    } else if (prevStep === 2) {
      setBgView('account')
      setTotal(0)
      setSubTotal(0)
      setTax(0)
    } else {
      setBgView('default')
    }
    if (prevStep === 2) {
      setCurrentPage(1)
    }
    setMobileStep(prevStep)
    window.scrollTo(0, 0)
  }, [mobileStep])

  const dismissIssues = useCallback(() => {
    setShowIssues(false)
  }, [])

  const toggleCart = useCallback(() => {
    setCartOpen(!cartOpen)
  }, [cartOpen])
  
  return (
    <Box w='100%' mb={!isMobile ? '120px' : null} pointerEvents='auto' minH={mobileStep === 0 ? '525px' : mobileStep === 3 ? '770px' : '570px'} mt={isMobile && currentPage !== 3 ? '75px' : null}>
      <Head title='Signup • Full Context Development' loadPaddle={true} />
      {isMobile && currentPage !== 3 && <Flex w='100%' h={!cartOpen ? '60px' : accountType === 'team' ? '260px' : '220px'} align='flex-start' justify='space-between' pos='fixed' top={marginTopsNotAtTop} transition='top 0.5s ease-in-out, height 0.2s ease-out' zIndex='2' bg='#215dcce6' p='18px 20px 0 20px' backdropFilter='blur(3px)' wrap='wrap'>
        <Flex w={mobileStep === 3 ? '60%' : '90%'} align='center'>
          <Text color='white'>Sign up</Text>
          <Text color='white' m='0 12px'>/</Text>
          <Text color='white' fontWeight='bold'>{mobileStep === 1
            ? 'Choose Account Type'
            : mobileStep === 2
              ? 'Create Account'
              : mobileStep === 3
                ? 'Payment'
                : null}</Text>
        </Flex>
        <Flex w={mobileStep === 3 ? '40%' : '10%'} align='center' justify={mobileStep === 3 ? 'flex-end' : 'center'}>
          {mobileStep === 3 && <Text fontWeight='bold' color='white' mr='5px'>{total ? `$${total}` : null}</Text>}
          {mobileStep >= 2 && <Flex as='button' align='center' justify='center' onClick={toggleCart}>
            <Icon as={FiShoppingCart} fontSize='1.4rem' color='white' />
            {!cartOpen && <ChevronDownIcon color='white' ml='5px' />}
            {cartOpen && <ChevronUpIcon color='white' ml='5px' />}
          </Flex>}
        </Flex>
        {cartOpen && <Flex w='100%' pb='20px' borderTop='1px solid white' m='15px 0' direction='column'>
          <Text w='100%' color='white' mt='10px' fontWeight='bold'>You are buying:</Text>
          <Flex w='100%' justify='space-between' color='white' mt='5px'>
            <Text>The Online Book </Text>
            <Text>-</Text>
            <Text>{accountType === 'personal' ? 'Personal' : 'Organization'} Account</Text>
          </Flex>
          {accountType === 'team' && mobileStep === 3 ? <Flex w='100%' justify='space-between'>
            <Text color='white'>Team size: {accountData.quantity}</Text>
            <Text color='white'>${perMemberPrice} / member</Text>
          </Flex> : null}
          {mobileStep === 3 && <Flex w='100%' color='white' direction='column' mt='15px' p='0 15px'>
            <Flex>
              <Flex w='50%'>Tax</Flex>
              <Flex w='50%' justify='flex-end'>${tax}</Flex>
            </Flex>
            <Flex>
              <Flex w='50%'>Subtotal</Flex>
              <Flex w='50%' justify='flex-end'>${subTotal}</Flex>
            </Flex>
            <Flex>
              <Flex w='50%'>Total</Flex>
              <Flex w='50%' justify='flex-end'>${total}</Flex>
            </Flex>
          </Flex>}
        </Flex>}
      </Flex>}
      <Flex direction={flexDirections}>
        {currentPage === 1 ? <>
          {<StyledMotionDivOne style={{ display: (!isMobile || mobileStep === 1 || mobileStep === 2) ? 'flex' : 'none' }}>
            <Flex flexDir='column' alignItems='center'>
              <motion.div style={{ display: (!isMobile || mobileStep === 1) ? 'block' : 'none' }}>
                <AccountChooser
                  headingMb={firstHeadingMarginBs}
                  headingTa={headingTextAligns}
                  headingMt={firstHeadingMarginTs}
                  onRadio={onRadioChange}
                  radioMb={typeChooserMarginBs}
                  radioValue={accountType}
                  isMobile={isMobile}
                />
              </motion.div>
              <motion.div style={{ display: (!isMobile || mobileStep === 2) ? 'block' : 'none' }}>
                <Stack
                  direction='column'
                  spacing='24px'
                  align='center'
                  backgroundColor={isMobile ? 'white' : '#5635ca'}
                  p='20px'
                  minW='352px'
                  borderRadius='10px'
                  zIndex='1'
                  mb={isMobile ? '200px' : '60px'}
                  boxShadow={signupFormBoxShadows}
                >
                  <Stack
                    direction='column'
                    spacing='24px'
                    display={currentStep === 2 || accountType === 'personal' ? 'initial' : 'none'}
                    minW='312px'
                  >
                    <FormControl id="name" isRequired isInvalid={!isNameValid}>
                      <FormLabel fontWeight='600' color={isMobile ? 'black' : 'white'}>{accountType === 'team' ? 'Your d' : 'D'}isplay name</FormLabel>
                      <InputGroup>
                        <Input
                          pr="4.5rem"
                          type='text'
                          color={isMobile ? 'black' : 'white'}
                          borderColor={isNameValidated && isNameValid ? (isMobile ? '#20ab61' : '#31FF91') : isMobile ? '#656565' : 'white'}
                          required
                          ref={nameRef}
                          onBlur={setNameValidity}
                          _placeholder={inputPlaceholderStyles}
                        />
                        {isNameValidated && isNameValid && <InputRightElement children={<CheckIcon color={isMobile ? '#20ab61' : '#31FF91'} />} />}
                      </InputGroup>
                      <FormErrorMessage>The name is missing or invalid</FormErrorMessage>
                      <FormHelperText color={isMobile ? '#292929' : '#cacaca'}>This is how you will be called by us</FormHelperText>
                    </FormControl>
                    <FormControl id="email" isRequired isInvalid={!isEmailValid}>
                      <FormLabel fontWeight='600' color={isMobile ? 'black' : 'white'}>Email</FormLabel>
                      <InputGroup>
                        <Input
                          type='email'
                          color={isMobile ? 'black' : 'white'}
                          borderColor={isEmailValidated && isEmailValid ? (isMobile ? '#20ab61' : '#31FF91') : isMobile ? '#656565' : 'white'}
                          required
                          ref={emailRef}
                          onBlur={setEmailValidity}
                          textOverflow='ellipsis'
                          _placeholder={inputPlaceholderStyles}
                        />
                        {isEmailValidated && isEmailValid && <InputRightElement children={<CheckIcon color={isMobile ? '#20ab61' : '#31FF91'} />} />}
                      </InputGroup>
                      <FormErrorMessage>The email address is missing or invalid</FormErrorMessage>
                      <FormHelperText color={isMobile ? '#292929' : '#cacaca'}>We won't share it with anyone</FormHelperText>
                    </FormControl>
                    <FormControl id="password" isRequired isInvalid={!isPasswordValid}>
                      <FormLabel fontWeight='600' color={isMobile ? 'black' : 'white'}>Password</FormLabel>
                      <InputGroup>
                        <Input
                          colorScheme='white'
                          pr="5.8rem"
                          type={show ? "text" : "password"}
                          color={isMobile ? 'black' : 'white'}
                          borderColor={isPasswordValidated && isPasswordValid ? (isMobile ? '#20ab61' : '#31FF91') : isMobile ? '#656565' : 'white'}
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
                            color={isMobile ? 'black' : 'white'}>
                            {show ? <ViewOffIcon w='1.2rem' h='1.2rem' /> : <ViewIcon w='1.2rem' h='1.2rem' />}
                          </Button>
                          {isPasswordValidated && isPasswordValid && <CheckIcon color={isMobile ? '#20ab61' : '#31FF91'} ml='5px' />}
                        </InputRightElement>
                      </InputGroup>
                      <FormErrorMessage>The password is missing or invalid</FormErrorMessage>
                      <FormHelperText color={isMobile ? '#292929' : '#cacaca'}>
                        <PasswordRequirementsText
                          onToggle={togglePwRequirementsList}
                        >
                          <summary>Show requirements</summary>
                        </PasswordRequirementsText>
                        {showPwRequirements && (
                          <Container pl='1.7rem' mt='20px' bg={isMobile ? '#1e54b8' : '#00000057'} pt='10px' pb='10px' maxW='284px' color='white' borderRadius='5px'>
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
                        {signupIssues && showIssues && <SignupIssuesInfo issues={signupIssues} dismiss={dismissIssues} />}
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
                      <FormLabel fontWeight='600' color={isMobile ? 'black' : 'white'}>Organization name</FormLabel>
                      <InputGroup>
                        <Input
                          pr="4.5rem"
                          type='text'
                          color={isMobile ? 'black' : 'white'}
                          borderColor={isOrgNameValidated && isOrgNameValid ? (isMobile ? '#20ab61' : '#31FF91') : isMobile ? '#656565' : 'white'}
                          required
                          ref={orgNameRef}
                          onBlur={setOrgNameValidity}
                          _placeholder={inputPlaceholderStyles}
                        />
                        {isOrgNameValidated && isOrgNameValid && <InputRightElement children={<CheckIcon color={isMobile ? '#20ab61' : '#31FF91'} />} />}
                      </InputGroup>
                      <FormErrorMessage>The name is missing or invalid</FormErrorMessage>
                      <FormHelperText color={isMobile ? '#292929' : '#cacaca'}>It has to be unique in our system</FormHelperText>
                    </FormControl>
                    <FormControl id="teamName" isRequired isInvalid={!isTeamNameValid}>
                      <FormLabel fontWeight='600' color={isMobile ? 'black' : 'white'}>Team name</FormLabel>
                      <InputGroup>
                        <Input
                          pr="4.5rem"
                          type='text'
                          color={isMobile ? 'black' : 'white'}
                          borderColor={isTeamNameValidated && isTeamNameValid ? (isMobile ? '#20ab61' : '#31FF91') : isMobile ? '#656565' : 'white'}
                          required
                          ref={teamNameRef}
                          onBlur={setTeamNameValidity}
                          _placeholder={inputPlaceholderStyles}
                        />
                        {isTeamNameValidated && isTeamNameValid && <InputRightElement children={<CheckIcon color={isMobile ? '#20ab61' : '#31FF91'} />} />}
                      </InputGroup>
                      <FormErrorMessage>The name is missing or invalid</FormErrorMessage>
                      <FormHelperText color={isMobile ? '#292929' : '#cacaca'}>It will be used to create the first team for you</FormHelperText>
                    </FormControl>
                    <FormControl id="members" isRequired isInvalid={!isMembersValid}>
                      <FormLabel fontWeight='600' color={isMobile ? 'black' : 'white'}># of members</FormLabel>
                      <NumberInput defaultValue={3} min={3} max={100} onBlur={setMembersValidity} borderColor={isMembersValidated && isMembersValid ? (isMobile ? '#20ab61' : '#31FF91') : isMobile ? '#656565' : 'white'}>
                        <NumberInputField color={isMobile ? 'black' : 'white'} ref={membersRef} />
                        <NumberInputStepper>
                          <NumberIncrementStepper color={isMobile ? 'black' : 'white'} />
                          <NumberDecrementStepper color={isMobile ? 'black' : 'white'} />
                        </NumberInputStepper>
                      </NumberInput>
                      <FormErrorMessage>You must provide a number between 3 and 100</FormErrorMessage>
                      <FormHelperText color={isMobile ? '#292929' : '#cacaca'}>The number of accounts that will use the services</FormHelperText>
                    </FormControl>
                    {signupIssues && showIssues && <SignupIssuesInfo issues={signupIssues} dismiss={dismissIssues} />}
                  </Stack>
                  <Stack
                    direction='column'
                    spacing='24px'
                    display={currentStep === 2 || accountType === 'personal' ? 'initial' : 'none'}
                    w='100%'
                  >
                    <Flex direction='row' justifyContent='center'>
                      <Checkbox size='md' mr='6px' onChange={handleAgreedClick} isChecked={isAgreed} />
                      <Agreement color={isMobile ? 'black' : 'white'} fontSize='0.7rem'>I read and agree to the <Link href='/legal' as={NextLink} isExternal passHref><LegalLink target='_blank'>legal stuff</LegalLink></Link></Agreement>
                    </Flex>
                    <Flex direction='row' justifyContent='center' alignItems='center' w='100%' pos='relative' mt='24px'>
                      {currentStep === 2 && accountType !== 'personal' ? (
                        <Button
                          h="1.75rem"
                          size="sm"
                          onClick={onPrevStep}
                          _hover={showPasswordIconHoverStyles}
                          _active={noBg}
                          variant='ghost'
                          color={isMobile ? 'black' : 'white'}
                          pos='absolute'
                          left='0'>
                          &larr; Previous
                        </Button>
                      ) : null}
                      <SignupButton colorScheme="teal" variant="solid" onClick={toPayClickHandler} disabled={!isAgreed} isLoading={checkingAccountData} loadingText='Processing'>
                        To pay
                      </SignupButton>
                    </Flex>
                  </Stack>)
                  <Flex direction='row' justifyContent='flex-end' alignItems='center' w='100%' pos='relative' display={currentStep === 2 || accountType === 'personal' ? 'none' : 'flex'}>
                    <Button
                      h="1.75rem"
                      size="sm"
                      onClick={onNextStep}
                      _hover={showPasswordIconHoverStyles}
                      _active={noBg}
                      variant='ghost'
                      color={isMobile ? 'black' : 'white'}>
                      Next ➞
                    </Button>
                  </Flex>
                </Stack>
                {isMobile && <Flex direction='column' pos='absolute' bottom='60px' left='0' justify='center' w='100%'>
                  <MobileStepper currentPage={mobileStep} goForward={forwardMobileStep} goBack={backwardMobileStep} />
                </Flex>}
              </motion.div>
            </Flex>
          </StyledMotionDivOne>}
          <StyledMotionDivTwo>
            <Flex h='100%' direction='column' justify='center' align='flex-start' pl={secondColPl} >
              <motion.div style={{ display: !isMobile || mobileStep === 0 ? 'block' : 'none' }}>
                <Heading as="h1" size="lg" mt={brandMt} color={isMobile ? 'rgb(91, 99, 117)' : 'rgb(53, 61, 77)'} fontSize={brandFs} textAlign={headingTextAligns} p={thanksPadding}>{
                  isMobile
                    ? <>
                      <Text
                        fontSize='48px'
                        lineHeight='48px'
                        p='0 20px'
                      >Thanks for signing up to</Text>
                      <Text
                        fontSize='40px'
                        lineHeight='40px'
                        mt='40px'
                        fontWeight='600'
                        fontFamily='Rubik, Helvetica Neue, Helvetica, Arial, sans-serif'
                      >Full Context Development</Text>
                    </>
                    : 'Full Context Development'
                }</Heading>
                <Heading as="h2" size='2xl' fontSize={sloganFontSizes} mt={subTextMarginTs} color={isMobile ? 'rgb(105, 113, 132)' : 'rgb(53, 61, 77)'} textAlign='center' fontStyle='italic' pl={sloganPl} w={sloganW}>The way to create value with code</Heading>
                {isMobile && <Flex direction='column' pos='absolute' bottom='50px'>
                  <Text textAlign='center' p='0 20px' fontSize='1.1rem'>We are launching in <Text as='span' textDecor='underline'>early access</Text>, click the link to learn what does it mean. TLDR: Cheap prices and some expected issues.</Text>
                  <MobileStepper currentPage={mobileStep} goForward={forwardMobileStep} goBack={backwardMobileStep} />
                </Flex>}
              </motion.div>
              <motion.div style={{ display: !isMobile || mobileStep === 1 ? 'block' : 'none', width: '100%' }}>
                <Box
                  w={descriptionWidths}
                  maxW='880px'
                  minH={featuresMinH}
                  m={descriptionMargins}
                  backgroundColor={descriptionBg}
                  color={isMobile ? 'white' : '#6a6a6a'}
                  boxShadow={descriptionBoxShadows}
                >
                  {accountType === 'personal'
                    ? <>
                      {!isMobile && <Heading as="h2" size='xl' textAlign='center' fontSize={accTypeFs}>
                        <Icon
                          as={IoPersonOutline}
                          w={descIconSize}
                          h={descIconSize}
                          mr='11px'
                          pos='relative'
                          top='-3px'
                        />The Personal Account
                      </Heading>}

                      <Text fontSize={featuresFs} fontWeight='bold' textAlign='center' mb='25px'>{isMobile ? 'IT INCLUDES' : 'GIVES YOU'}</Text>
                      <List
                        fontSize={featureListFs}
                        pl={isMobile ? '15px' : null}
                        fontWeight='400'
                        fontFamily='Inter,sans-serif'
                        m='15px auto 0 auto'
                        w={featureListW}
                        spacing={2.5}
                        textAlign='start'
                          
                      >
                        <ListItem><ListIcon as={GiCheckMark} color='teal.500' fontSize='1.3rem' />Lifetime access to the online book</ListItem>
                        <ListItem><ListIcon as={GiCheckMark} color='teal.500' fontSize='1.3rem' />Simultanious login from up to 4 devices</ListItem>
                        <ListItem><ListIcon as={GiCheckMark} color='teal.500' fontSize='1.3rem' />Membership in our closed communities</ListItem>
                        <ListItem><ListIcon as={GiCheckMark} color='teal.500' fontSize='1.3rem' />The right to contribute to the material</ListItem>
                        <ListItem><ListIcon as={GiCheckMark} color='teal.500' fontSize='1.3rem' />A public showcase of your contributions</ListItem>
                        <ListItem><ListIcon as={GiCheckMark} color='teal.500' fontSize='1.3rem' />All future updates</ListItem>
                      </List>
                      {!isMobile && <Text textAlign='center' mt='20px' color='#888'><sup>*</sup>See the Features page for an in depth explanation of how contribution work</Text>}
                    </>
                    : <>
                      {!isMobile && <Heading as="h2" size='xl' textAlign='center'  fontSize={accTypeFs}>
                        <Icon
                          as={VscOrganization}
                          w={descIconSize}
                          h={descIconSize}
                          mr='11px'
                          pos='relative'
                          top='-3px'
                        />The Organization Account
                      </Heading>}

                      <Text fontSize={featuresFs} fontWeight='bold' textAlign='center' mb='25px'>{isMobile ? 'IT INCLUDES' : 'GIVES YOU'}</Text>
                      <List
                        fontSize={featureListFs}
                        pl={isMobile ? '15px' : null}
                        fontWeight='400'
                        fontFamily='Inter,sans-serif'
                        m='15px auto 0 auto'
                        w={featureListW}
                        spacing={2.5}
                        textAlign='start'
                      >
                        <ListItem><ListIcon as={GiCheckMark} color='teal.500' fontSize='1.3rem' />A discounted per member price</ListItem>
                        <ListItem><ListIcon as={GiCheckMark} color='teal.500' fontSize='1.3rem' />An organization admin account</ListItem>
                        <ListItem><ListIcon as={GiCheckMark} color='teal.500' fontSize='1.3rem' />Creating teams inside your organization</ListItem>
                        <ListItem><ListIcon as={GiCheckMark} color='teal.500' fontSize='1.3rem' />Inviting users to your teams</ListItem>
                        <ListItem><ListIcon as={GiCheckMark} color='teal.500' fontSize='1.3rem' />With lifetime access to the online book</ListItem>
                        <ListItem><ListIcon as={GiCheckMark} color='teal.500' fontSize='1.3rem' />All future updates</ListItem>
                      </List>
                      {!isMobile && <Text textAlign='center' mt='20px' color='#888'><sup>*</sup>See the Features page for an in depth explanation of how teams work</Text>}
                    </>
                  }
                </Box>
                {isMobile && <Flex direction='column' pos='absolute' bottom='80px' justify='center' w='100%'>
                  <MobileStepper currentPage={mobileStep} goForward={forwardMobileStep} goBack={backwardMobileStep} />
                </Flex>}
              </motion.div>
            </Flex>
          </StyledMotionDivTwo>
        </>
          : currentPage === 2 ? <>
            <Flex flexDir='column' alignItems='center' w={firstColWidths} pl={firstColPaddingLs} zIndex='1'>
              <Heading as="h1" size={isMobile ? 'md' : "lg"} color='white' mt={firstHeadingMarginTs} mb={isMobile ? '15px' : '33px'} textAlign={headingTextAligns} fontWeight='400'>
                <Icon as={IoShieldCheckmarkOutline} fontSize={isMobile ? '1.8rem' : '2.5rem'} /> Pay securely using our partner
                </Heading>
              <Link href='https://paddle.com' target='_blank' mb={isMobile ? '5px' : '33px'} minH='45px'>
                <Image src='/paddle.svg' width={isMobile ? '85px' : '120px'}/>
              </Link>
              <PaddleWrapper className="paddle-checkout" minW={paddleMinW} w={paddleW} boxShadow={isMobile ? '4px 4px 15px 0px #484848' : signupFormBoxShadows} mb={isMobile ? '200px' : '80px'} hideContent={paddleLoading} pos='relative'>
                {paddleLoading ? <Flex
                  direction='column'
                  justify='center'
                  align='center'
                  pos='absolute'
                  top='50%'
                  left='0'
                  right='0'
                  bg='white'
                  boxShadow={isMobile ? '4px 4px 15px 0px #484848' : signupFormBoxShadows}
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
              {isMobile && <Flex direction='column' pos='absolute' bottom='50px' justify='center' w='100%'>
                  <MobileStepper currentPage={mobileStep} goForward={forwardMobileStep} goBack={backwardMobileStep} />
                </Flex>}
            </Flex>
            {!isMobile && <Flex w={secondColWidths} h='100%' order={flexOrders} zIndex='1' direction='column' justify='center' align='flex-start' pl='50px' pr='20px'>
              <Heading as="h1" size="lg" mt={brandMt} color='rgb(53, 61, 77)' fontSize={brandFs} textAlign={headingTextAligns}>
                Full Context Development
              </Heading>
              <Heading as="h2" size='2xl' fontSize={sloganFontSizes} mt={subTextMarginTs} color={isMobile ? 'rgb(105, 113, 132)' : 'rgb(53, 61, 77)'} textAlign='center' fontStyle='italic' pl={sloganPl} w={sloganW}>The way to create value with code</Heading>
              <Box
                w={descriptionWidths}
                maxW='880px'
                minH='490px'
                m={priceMargins}
                borderRadius='10px'
                backgroundColor='transparent'
                pl={descriptionPl}
                color='#6a6a6a'
              >
                <Flex w='100%' maxW='470px' fontFamily='Inter, sans-serif' m='0 auto 0 auto' justify='center' align='center' direction='column'>
                  <Icon as={FiShoppingCart} fontSize='2.2rem' />
                  <Text fontSize='2rem'>You are purchasing</Text>
                </Flex>
                <Flex w='100%' maxW='470px' fontFamily='Inter, sans-serif' m='20px auto 0 auto' bg='#eee' p='20px' borderRadius='8px' border='1px solid #dbdbdb' color='black'>
                  <Flex direction='column' w={accountType === 'personal' ? '90%' : '70%'} justify='flex-start' align='flex-start'>
                    <Text fontSize={bookFs} lineHeight='2.2rem' fontWeight='bold' color='#64acff'><Icon as={FaBook} mr='10px' pos='relative' top='-3px' />The Online Book</Text>
                    <Text mt='20px'>Account type: {accountType === 'personal' ? 'Personal' : 'Organization'}</Text>
                    {accountType === 'team' ? <Text>Team size: {accountData.quantity}</Text> : null}
                    <Box w='100%' m='25px 0 20px 0' borderBottom='2px solid #8e8e8e59'></Box>
                    {paddleLoading ? <Skeleton h='10px' w='90%' mb='15px' /> : <Text>Tax:</Text>}
                    {paddleLoading ? <Skeleton h='10px' w='90%' mb='15px' /> : <Text>Subtotal:</Text>}
                    {paddleLoading ? <Skeleton h='10px' w='90%' /> : <Text fontWeight='bold'>Final price:</Text>}
                  </Flex>
                  <Flex direction='column' w={accountType === 'personal' ? '10%' : '30%'} justify='flex-start' align='flex-end'>
                    <Text lineHeight='2.2rem'>Price</Text>
                    <Text mt='20px'>${accountType === 'personal' ? '65' : `${perMemberPrice} / member`}</Text>
                    {accountType === 'team' ? <Text>${parseInt('' + accountData.quantity) * perMemberPrice}</Text> : null}
                    <Box w='100%' m='25px 0 20px 0' borderBottom='2px solid #8e8e8e59'></Box>
                    {paddleLoading ? <Skeleton h='10px' w='90%' mb='15px' /> : <Text>${tax}</Text>}
                    {paddleLoading ? <Skeleton h='10px' w='90%' mb='15px' /> : <Text>${subTotal}</Text>}
                    {paddleLoading ? <Skeleton h='10px' w='90%' /> : <Text fontWeight='bold'>${total}</Text>}
                  </Flex>
                </Flex>
              </Box>
            </Flex>}
        </>
        : <>
          <Flex direction='column' align='center' w='100%' minH='86vh'>
            <Icon as={IoMdCheckmarkCircleOutline} fontSize='4rem' color='#44ff41' mt={isMobile ? null : '20px'}/>
            <Heading size='2xl' fontSize={thankYouFs} color='white' mt='30px' textAlign={isMobile ? 'center' : null}>Thank you for your purchase</Heading>
            <Text color='white' mt='30px' fontSize='1.2rem'>The payment was successful</Text>
            <ScaleFade in={revealWelcome} initialScale={0.7}>
              <Flex direction='column' align='center' mt={isMobile ? '90px' : null}>
                {!isMobile && <Text color='#585e75' mt={welcomeMt} mb='50px' fontSize={welcomeFs} fontWeight='600' maxW='1000px' textAlign='center' lineHeight='3rem' p='0 20px'>Welcome in the <Text as='span' whiteSpace='nowrap'>Full Context Development</Text> community!</Text>}
                {isGenerating && <Text color='#585e75' fontSize='1.1rem' maxW='700px' w='90%' textAlign='center' fontWeight='600'>Your account is being generated.</Text>}
                <Text color='#585e75' fontSize='1.1rem' maxW='700px' w='90%' textAlign='center' fontWeight='600'>{isGenerating ? 'Once done ' : null}You can log in automatically using the button below.</Text>
                {generationError === 5
                  ? <Text color='#64acff' mt='20px' fontSize='1.1rem' maxW='700px' w='90%' textAlign='center' fontWeight='600'>The process seems to take more time than usual but it's still normal, please wait a bit more, for maximum a half minute.</Text>
                  : generationError === 30
                  ? <Text color='red.500' mt='20px' fontSize='1.1rem' lineHeight='1.5rem' maxW='700px' w='90%' textAlign='center' fontWeight='600'>It's so emberassing but our system likely run into a major technical issue. Don't worry, your payment is recorded. Try logging in manually in a minute, our auto recovery might be able to solve the problem by then, if not please contact support and we will get your account ready asap.</Text>  
                  : null
                }
                {!isGenerating &&
                  <Text color='#585e75' mt='10px' fontSize='0.95rem' maxW='700px' w='90%' textAlign='center' fontStyle='italic'>Our payment provider Paddle sent the receipt to your email address.</Text>
                }
                <Button m='50px' variant="solid" size='md' onClick={onLogin} colorScheme='green' isLoading={isGenerating || loginProgress} loadingText={isGenerating ? 'We are working' : 'Logging in'} leftIcon={<Icon as={IoMdLogIn} fontSize='1.5rem' m='0 -3px'/>}>
                  <Text fontWeight='bold'>Get Started</Text>
                </Button>  
              </Flex>
            </ScaleFade>  
          </Flex>
        </>
      }
      </Flex>
      {!isMobile && <RegStepper currentPage={currentPage} goBack={onPrevStepClick}/>}
    </Box>
  )
}

const RegStepper = ({ currentPage, goBack }) => {
  return <>
    <HStack justify='center'>
      {currentPage === 2 ? 
        <Button mr='15px' variant="outline" size='sm' onClick={goBack}>
          <Text fontSize={12} color='#6f6f6f;' fontWeight='bold'>&larr; Previous Step</Text>
        </Button>
      : null}
      <Icon as={currentPage === 1 ? FaRegDotCircle : MdCheckCircle} color={currentPage > 1 ? 'green.500' : 'rgb(53, 61, 77, 0.8)'} fontSize={currentPage === 1 ? null : '1.25rem'} ></Icon>
      <Text color='rgb(53, 61, 77, 0.8)'>Step 1: Account info</Text>
      <Progress value={currentPage >= 2 ? 100 : 0} w='10%' colorScheme='blackAlpha' size='xs'/>
      <Icon as={currentPage < 2 ? FaRegCircle : currentPage === 2 ? FaRegDotCircle : MdCheckCircle} color={currentPage === 3 ? 'green.500' : 'rgb(53, 61, 77, 0.8)'} fontSize={currentPage < 2 ? null : currentPage === 2 ? null : '1.25rem'}></Icon>
      <Text color='rgb(53, 61, 77, 0.8)'>Step 2: Payment</Text>
      <Progress value={currentPage === 3 ? 100 : 0} w='10%' colorScheme='blackAlpha' size='xs'/>
      <Icon as={currentPage < 3 ? FaRegCircle : FaRegDotCircle} color='rgb(53, 61, 77, 0.8)' fontSize={currentPage < 3 ? null : '1.25rem'}></Icon>
      <Text color='rgb(53, 61, 77, 0.8)'>Step 3: Start reading</Text>
    </HStack>
  </>
}

const MobileStepper = ({ currentPage, goBack, goForward }) => {
  return <>
    <VStack justify='center' mt='30px'>
      {currentPage === 2 || currentPage === 3 ? 
        <Button  variant="outline" size='md' onClick={goBack}>
          <Text fontSize={12} color='#6f6f6f;' fontWeight='bold'>&larr; Previous</Text>
        </Button>
      : null}
      {currentPage === 1 ? 
        <Button variant='solid' size='md' onClick={goForward} colorScheme='teal' >
          <Text fontSize={14} color='white' fontWeight='bold'>{currentPage === 1 ? 'Get Started' : 'Next'} &rarr;</Text>
        </Button>
      : null}
      <Text color='rgb(53, 61, 77, 0.8)'>Step {currentPage} / 3</Text>
    </VStack>
  </>
}

const getMemberPrice = (memberCount) => {
  if (memberCount <= 6) {
    return 54
  }
  if (memberCount <= 15) {
    return 50
  }
  if (memberCount <= 50) {
    return 47.5
  }
  return 45
}

const getProductId = (type, quantiy, isDev) => {
  if (type === 'personal') {
    return isDev ? 12736 : 600033
  } else {
    if (quantiy <= 6) {
      return isDev ? 12736 : 600033
    }
    if (quantiy <= 15) {
      return isDev ? 12736 : 600033
    }
    if (quantiy <= 50) {
      return isDev ? 12736 : 600033
    }
    return isDev ? 12736 : 600033
  }
}

const SignupIssuesInfo = ({ issues, dismiss }) => {
  return (
    <Container pl='1.7rem' mt='20px' bg='teal.500' pt='10px' pb='10px' maxW='300px' color='white' borderRadius='5px' fontSize='var(--chakra-fontSizes-sm)' lineHeight='1.1rem' pos='relative'>
      <Button
        h="1rem"
        size="sm"
        onClick={dismiss}
        _hover={showPasswordIconHoverStyles}
        _active={noBg}
        variant='ghost'
        color='white'
        pos='absolute'
        right='0'
        top='10px'
      >
        X
      </Button>
      <Text pos='relative' left='-1.1rem' fontWeight='600' mb='10px'>
        There are some problems:<br />
      </Text>
      <ul>
        {issues.limit && <li>You exceeded the maximum signup attempts for a while.</li>}
        {issues.org && <li>The organization name is already in use.</li>}
        {issues.email && <li>The email address is already in use{issues.email === 'team' ? ' in the given organization': ''}.</li>}
        {issues.email && issues.email === 'team' && <li>However you can register it again with a new organization.</li>}
        {issues.burner && <li>You tried to use a burner or low reputation email provider.</li>}
      </ul>
    </Container>
  )
}

const AccountChooser = ({ headingMb, headingMt, headingTa, onRadio, radioValue, radioMb, isMobile }) => {
  return <>
    {!isMobile && <Heading as="h1" size='lg' color='white' mb={headingMb} mt={headingMt} textAlign={headingTa}>CHOOSE THE ACCOUNT TYPE</Heading>}
    <RadioGroup onChange={onRadio} value={radioValue} color='white' mb={radioMb}>
      <Stack direction="row" fontWeight='bold'  justify='center'>
        <Radio value="personal" minW={isMobile ? '150px' : null} size={isMobile ? 'lg' : null}>PERSONAL</Radio>
        <Radio value="team" size={isMobile ? 'lg' : null}>ORGANIZATION</Radio>
      </Stack>
    </RadioGroup>
  </>
}