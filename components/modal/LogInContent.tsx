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
  const { loggedIn } = useContext(UserContext)
  const [isTooltipOpen, setIsTooltipOpen] = useState(false)
  const [isMember, setIsMember] = useState(false)
  const [fillTeamData, setFillTeamData] = useState(false)
  const [actionType, setActionType] = useState(null)
  const [showPw, setShowPw] = useState(false)
  const [isPasswordValid, setIsPasswordValid] = useState(true)
  const [isOrgValid, setIsOrgValid] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [loginProgress, setLoginProgress] = useState(false)
  const handleShowPasswordClick = useCallback(() => setShowPw(!showPw), [showPw])
  const emailRef: Ref<HTMLInputElement> = useRef()
  const orgRef: Ref<HTMLInputElement> = useRef()
  const teamRef: Ref<HTMLInputElement> = useRef()
  const passwordRef: Ref<HTMLInputElement> = useRef()
  const [isEmailValid, , setEmailValidity] = useEmailValidation(emailRef)
  const router = useRouter()
  const isMobile: boolean = useBreakpointValue({ base: true, sm: true, md: false })
  const tooltipStart: any = useBreakpointValue({ base: 'auto-end', md: 'right-end' })

  const onConfirmationNavigation = useCallback(() => {
    onNavigation(ModalViews.CONFIRM_VIEW)
  }, [onNavigation])

  const onForgotNavigation = useCallback(() => {
    onNavigation(ModalViews.FORGOT_VIEW)
  }, [onNavigation])

  const setPasswordValidity = useCallback(() => {
    const password = passwordRef.current?.value
    setIsPasswordValid(Boolean(password && password.length))
  }, [passwordRef])

  const setOrgValidity = useCallback(() => {
    const organization = orgRef.current?.value
    setIsOrgValid(Boolean(organization && organization.length))
  }, [orgRef])

  const onSend = useCallback(async () => {
    setErrorMessage('')
    const email = emailRef.current.value
    const password = passwordRef.current.value
    const team = teamRef.current?.value
    const org = orgRef.current?.value
    if (email && password && isEmailValid && isPasswordValid) {
      if (!isMember || (org && isOrgValid)) {
        setLoginProgress(true)
        const loginParams = { email, password }
        if (isMember) {
          loginParams['teamHandler'] = normalize(team)
          loginParams['orgHandler'] = normalize(org)
        }
        const result = await login(loginParams)
        setLoginProgress(false)
        if (result.status === statusMap.LOGGEDIN) {
          loggedIn(result.data)
          onModalClose()
        } else if (result.status === statusMap.ERROR) {
          setErrorMessage(result.message)
        }
      }
    } else {
      setEmailValidity()
      setPasswordValidity()
      if (isMember) {
        setOrgValidity()
      }
    }
  }, [emailRef, orgRef, teamRef, passwordRef, onModalClose, isMember, isOrgValid])

  const onPasswordFocus = useCallback(() => {
    setErrorMessage('')
    const password = passwordRef.current?.value
    if (!(password && password.length)) {
      setIsPasswordValid(true)
    }
  }, [passwordRef])

  const onEmailFocus = useCallback(() => {
    setErrorMessage('')
  }, [])

  const onCheckboxChange = useCallback((event) => {
    setIsMember(event.target.checked)
  }, [])

  const toggleTooltip = useCallback(() => {
    setIsTooltipOpen(!isTooltipOpen)
  }, [isTooltipOpen])

  const openTooltip = useCallback(() => {
    setIsTooltipOpen(true)
  }, [])

  const closeTooltip = useCallback(() => {
    setIsTooltipOpen(false)
  }, [])
  
  useEffect(() => {
    if (loginParams && emailRef.current) {
      const { action, u, o } = loginParams
      if (action === 'login') {
        emailRef.current.value = u
        if (o) {
          setIsMember(true)
          // so we can wait for react to render the organization related input fields to set their values
          setFillTeamData(true)
        }
        setEmailValidity()
      }
      setActionType(action)
      router.replace('/', undefined, { shallow: true })
    }
  }, [loginParams, emailRef, teamRef, orgRef])

  useEffect(() => {
    if (fillTeamData) {
      const { o, t } = loginParams
      o && (orgRef.current.value = o)
      t && (teamRef.current.value = t)
      setOrgValidity()
    }
  }, [fillTeamData, loginParams, teamRef, orgRef, router])

  const tooltipTriggers = useMemo(() => {
    if (isMobile) {
      return {
        onTouchStart: openTooltip,
        onTouchEnd: closeTooltip
      }
    } else {
      return {
        onMouseEnter: openTooltip,
        onMouseLeave: closeTooltip

      }
    }
  }, [isMobile, openTooltip, closeTooltip])
  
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
          <Text fontWeight='500' fontFamily='Rubik, Helvetica Neue, Helvetica, Arial, sans-serif;' letterSpacing='-.015em'>Full Context Development</Text>
        </HStack>
      </ModalHeader>

      <ModalBody mt='-15px'>
        <VStack justify='center'  mb='-5px'>
          <Heading as='h3' size='sm' >LOG IN</Heading>
          <FormControl id="email" isRequired isInvalid={!isEmailValid}>
            <InputGroup mt='10px'>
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
                onFocus={onEmailFocus}
                onBlur={setEmailValidity}
              />
            </InputGroup>
            <FormErrorMessage>The email address is invalid</FormErrorMessage>
          </FormControl>
          <FormControl id="password" isRequired isInvalid={!isPasswordValid}>
            <InputGroup mt='10px' mb='10px'>
              <InputLeftElement
                pointerEvents="none"
                children={<Icon as={BsShieldLock} w='1.2rem' h='1.2rem' color='gray.400' />}
              />
              <Input
                backgroundColor='white'
                colorScheme='white'
                pr="5.8rem"
                type={showPw ? "text" : "password"}
                placeholder="Password"
                color='black'
                required
                onFocus={onPasswordFocus}
                ref={passwordRef}
              />
              <InputRightElement width='4.5rem'>
                <Button
                  h="1.75rem"
                  size="sm"
                  onClick={handleShowPasswordClick}
                  _hover={showPasswordHoverStyle}>
                  {showPw ? <ViewOffIcon w='1.2rem' h='1.2rem'/> : <ViewIcon w='1.2rem' h='1.2rem'/>}
                </Button>
              </InputRightElement>
            </InputGroup>
            <FormErrorMessage>The password is missing</FormErrorMessage>
          </FormControl>
          <Box w='100%' mb={isMember? '0' : '12px'}>
            <AdminCheckbox color='#6f6f6f' isChecked={isMember} onChange={onCheckboxChange} mr='5px'>This is a team account</AdminCheckbox>
            <Tooltip
              label="Whether it's a team member or an organization admin please check this box."
              aria-label="A tooltip saying: Whether it's a team member or an organization admin please check this box."
              fontSize="sm"
              placement={tooltipStart}
              closeOnClick
              isOpen={isTooltipOpen}>
              <Button
                as={InfoOutlineIcon}
                onClick={toggleTooltip}
                width='15px'
                minWidth='15px'
                padding='0'
                height='15px'
                backgroundColor='transparent'
                {...tooltipTriggers}
              />
            </Tooltip>
          </Box>
          {isMember ? (
            <>
              <Text color='#6f6f6f' fontSize='0.9rem'>Organization admins shouldn't fill in the team name.</Text>
              <FormControl id="team" isRequired isInvalid={!isOrgValid} mb='12px'>
                <InputGroup mt='10px'>
                  <InputLeftElement
                    pointerEvents="none"
                    children={<Icon as={BsBuilding} w='1.2rem' h='1.2rem' color='gray.400' />}
                  />
                  <Input
                    backgroundColor='white'
                    pr="4.5rem"
                    type='text'
                    placeholder="Organization name/handler"
                    color='black'
                    required
                    ref={orgRef}
                    onBlur={setOrgValidity}
                  />
                </InputGroup>
                <FormErrorMessage>Organization name/handler is missing</FormErrorMessage>
              </FormControl>
              <FormControl id="team" mb='12px'>
                <InputGroup>
                  <InputLeftElement
                    pointerEvents="none"
                    children={<Icon as={VscOrganization} w='1.2rem' h='1.2rem' color='gray.400' />}
                  />
                  <Input
                    backgroundColor='white'
                    pr="4.5rem"
                    type='text'
                    placeholder="Team name/handler"
                    color='black'
                    ref={teamRef}
                  />
                </InputGroup>
                <FormErrorMessage>Team name/handler is missing</FormErrorMessage>
              </FormControl>
            </>
          ) : null}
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
            loadingText="In progress"
          >
            SEND
          </Button>
        </VStack>
        
      </ModalBody>

      <ModalFooter mb='5px'>
        <HStack justify='space-between' w='100%' p='0 5px'>
          <Button
            size='sm'
            bg='transparent'
            onClick={onForgotNavigation}
            _hover={TextButtonsHoverStyles}
            _focus={TextButtonsFocusStyles}
            _active={TextButtonsActiveStyles}>
            <Text fontSize={12} color='#6f6f6f;' fontWeight='bold'>Forgot something ➞</Text>
          </Button>
          <Button
            size='sm'
            bg='transparent'
            onClick={onConfirmationNavigation}
            _hover={TextButtonsHoverStyles}
            _focus={TextButtonsFocusStyles}
            _active={TextButtonsActiveStyles}>
            <Text fontSize={12} color='#6f6f6f;' fontWeight='bold'>Resend confirmation ➞</Text>
          </Button>
        </HStack>
      </ModalFooter>
    </>
  )
}

export default LogInModalContent