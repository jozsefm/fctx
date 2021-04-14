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
  Button,
  RadioGroup,
  Radio,
  Stack,
  Flex,
  useBreakpointValue,
  Box,
  Tooltip
} from '@chakra-ui/react'
import Image from 'next/image'
import { BsAt, BsShieldLock, BsBuilding } from 'react-icons/bs'
import { CheckIcon, ViewIcon, ViewOffIcon } from '@chakra-ui/icons'
import { ModalViews } from '../../constants/singInModal'
import { useEmailValidation } from '../../hooks/useEmailValidation'
import { AdminCheckbox } from 'elements/AdminCheckbox'
import { VscOrganization } from 'react-icons/vsc'
import { InfoOutlineIcon } from '@chakra-ui/icons'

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

const ForgotModalContent = ({onNavigation}) => {
  const emailRef: Ref<HTMLInputElement> = useRef()
  const teamRef: Ref<HTMLInputElement> = useRef()
  const orgRef: Ref<HTMLInputElement> = useRef()
  const [ isTooltipOpen, setIsTooltipOpen ] = useState(false)
  const [ isMember, setIsMember ] = useState(false)
  const [ showPw, setShowPw ] = useState(false)
  const [ isTeamValid, setIsTeamValid ] = useState(true)
  const [ isOrgValid, setIsOrgValid ] = useState(true)
  const [ forgotten, setForgotten ] = useState('password')
  const [ isEmailValid, isEmailValidated, setEmailValidity ] = useEmailValidation(emailRef)

  const tooltipStart: any = useBreakpointValue({ sm: 'auto-end', md: 'right-end' })

  const onBackNavigation = useCallback(() => {
    onNavigation(ModalViews.SIGNIN_VIEW)
  }, [onNavigation])

  const onSendForgotRequest = useCallback(() => {
    const email = emailRef.current.value
    const team = teamRef.current?.value
    const org = orgRef.current?.value

    const teamReminder = forgotten === 'team'
    setEmailValidity()
    if (email && isEmailValid && (teamReminder || (!isMember || (org && isOrgValid && team && isTeamValid)))) {
      onNavigation(ModalViews.CAPTCHA_VIEW, email, team, org, teamReminder ? 'FORGOT_TEAM' : 'FORGOT_PASSWORD')
    } else if (!isMember) {
      !(team && isTeamValid) && setIsTeamValid(false)
      !(org && isOrgValid) && setIsOrgValid(false)
    }
  }, [emailRef, orgRef, isEmailValid, setEmailValidity, onNavigation, isMember, teamRef, isTeamValid, isOrgValid, forgotten])

  const onRadioChange = useCallback((radioValue) => {
    setForgotten(radioValue)
  }, [])

  const onCheckboxChange = useCallback((event) => {
    setIsMember(event.target.checked)
    setIsTeamValid(true)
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

  const setTeamValidity = useCallback(() => {
    const team = teamRef.current?.value
    setIsTeamValid(Boolean(team && team.length))
  }, [teamRef])

  const setOrgValidity = useCallback(() => {
    const organization = orgRef.current?.value
    setIsOrgValid(Boolean(organization && organization.length))
  }, [orgRef])
  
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
        <VStack justify='center' mb='-5px'>
          <Flex alignItems='center' mb='10px'>
            <Heading as='h3' size='sm' mr='10px'>FORGOT</Heading>
            <RadioGroup onChange={onRadioChange} value={forgotten} color='black' pos='relative' bottom='-1px'>
              <Stack direction="row" fontWeight='bold' fontSize='0.2rem'>
                <Radio value="password" borderColor='#7D7D7D'><Text fontSize='0.8rem'>PASSWORD</Text></Radio>
                <Radio value="team" borderColor='#7D7D7D'><Text fontSize='0.8rem'>ORG/TEAM NAME</Text></Radio>
              </Stack>
            </RadioGroup>
          </Flex>
          <Text fontSize='.81rem' textAlign='center' mb='10px'>{
            forgotten === 'password'
              ? 'If you forgot or lost your password you can request a new one here.'
              : 'If you forgot the name/handler of your organization or team, request a reminder here.'
          }</Text>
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
          {forgotten === 'password' ? (
            <>
              <Box w='100%' mb={isMember? '0' : '12px'}>
                <AdminCheckbox color='#6f6f6f' isChecked={isMember} onChange={onCheckboxChange} mr='5px'>This is a team account</AdminCheckbox>
                <Tooltip
                  label="Whether it's a normal team member or an admin if the account belongs to a team please check this box."
                  aria-label="A tooltip saying: Whether it's a normal team member or an admin if the account belongs to a team please check this box."
                  fontSize="sm"
                  placement={tooltipStart}
                  closeOnClick
                  isOpen={isTooltipOpen}>
                  <Button
                    as={InfoOutlineIcon}
                    onClick={toggleTooltip}
                    onMouseEnter={openTooltip}
                    onMouseLeave={closeTooltip}
                    width='15px'
                    minWidth='15px'
                    padding='0'
                    height='15px'
                    backgroundColor='transparent'
                  />
                </Tooltip>
              </Box>
              {isMember ? (
                <>
                  <FormControl id="org" isRequired isInvalid={!isOrgValid} mb='12px'>
                    <InputGroup>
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
                  <FormControl id="team" isRequired isInvalid={!isTeamValid} mb='12px'>
                    <InputGroup mt='10px'>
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
                        required
                        ref={teamRef}
                        onBlur={setTeamValidity}
                      />
                    </InputGroup>
                    <FormErrorMessage>Team name/handler is missing</FormErrorMessage>
                  </FormControl>
                </>
              ) : null}
            </>
          ): null}
          <Button
            size='sm'
            fontSize='1.1rem'
            w='100%'
            h='40px'
            rounded='md'
            color={['white', 'white', 'white', 'white']}
            bg='#64acff'
            _hover={SendButtonHoverStyles}
            onClick={onSendForgotRequest}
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

export default ForgotModalContent