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
  Text,
  Heading,
  Link,
  Container,
  Flex,
  SkeletonText,
  useToast
} from '@chakra-ui/react'
import NextLink from 'next/link'
import { CheckIcon, ViewIcon, ViewOffIcon } from '@chakra-ui/icons'
import styled from '@emotion/styled'
import { useRouter } from 'next/router'
import Head from 'components/Head'
import { resultMap } from 'lib/services/captchaResponseHelper'
import { validPassword } from 'lib/passwordValidator'
import { unselectable } from 'styles/util'
import { Captcha } from 'components/Captcha'
import { CaptchaSuccess } from 'components/success/newPassword/CaptchaSuccess'
import { noBg } from 'elements/Button'
import { UserContext } from 'contexts/UserProvider'
import { logout } from 'lib/services/sessionClientService'
import { getInvitedUserData } from 'lib/services/manageClientService'
import { inputPlaceholderStyles } from 'elements/Input'
import { acceptInvite } from 'lib/services/inviteClientService'


const SendButton = styled(Button)`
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

const showPasswordIconHoverStyles = { color: '#319795' }
const passwordMargin = ['0 10px', '0']

export default function NewPassword() {
  const { loggedOut } = useContext(UserContext)
  const passwordRef: Ref<HTMLInputElement> = useRef()
  const [errorState, setErrorState] = useState('')
  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')
  const [group, setGroup] = useState(null)
  const [show, setShow] = useState(false)
  const [isPasswordValid, setIsPasswordValid] = useState(true)
  const [isPasswordValidated, setIsPasswordValidated] = useState(false)
  const [showPwRequirements, setShowPwRequirements] = useState(false)
  const [pwReqFocus, setPwReqFocus] = useState(false)
  const handleShowPasswordClick = useCallback(() => setShow(!show), [show])
  const { isOpen, onOpen, onClose } = useDisclosure()
  const router = useRouter()
  const toast = useToast()

  const action = useMemo(() => {
    const { resetToken, inviteToken } = router.query
    if (resetToken) {
      return 'reset'
    }
    if (inviteToken) {
      return 'invite'
    }
  }, [router])

  useEffect(() => {
    if (action === 'invite') {
      try {
        const { inviteToken, token } = getActionTokens()
        getInvitedUserData(inviteToken, token)
          .then(({ user, status }) => {
            if (status === 'ERROR') {
              setErrorState('USED')
            } else {
              setFirstName(user.name)
              const { teamName, teamHandler, orgName, orgHandler, email } = user
              setGroup({ teamName, teamHandler, orgName, orgHandler })
              setEmail(email)
            }
          })
      } catch (error) {
        console.error(error)
      }
    }
  }, [action])

  const onModalClose = useCallback((answerState, captchaError) => {
    if (answerState.result === resultMap.CORRECT && !captchaError) {
      logout()
      loggedOut(false, true)
      router.push(`/?action=login`)
    }
    onClose()
  }, [onClose, router, email, group])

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

  const onSend = useCallback(async () => {
    if (isPasswordValid && passwordRef.current.value) {
      if (action === 'invite') {
        try {
          const { inviteToken, token } = getActionTokens()
          const password = passwordRef.current?.value
          const { message } = await acceptInvite(password, inviteToken, token)
          if (message) {
            toast({
              title: "Failed to process the request",
              description: message,
              status: "error",
              duration: 9000,
              isClosable: true,
            })
          } else {
            logout()
            loggedOut(false, true)
            router.push(`/?action=login&u=${email}&o=${group.orgHandler}&t=${group.teamHandler}`)
          }
        } catch (error) {
          console.error(error)
          toast({
            title: "Something went wrong",
            description: 'Corrupt invite data was loaded, please reload the page and if the problem persits contact support!',
            status: "error",
            duration: 9000,
            isClosable: true,
          })
        }
      } else {
        onOpen()
      }
    } else {
      setPasswordValidity()
    }
  }, [isPasswordValid, passwordRef, onOpen, setPasswordValidity, action, group])

  const getCaptchaData = useCallback(() => {
    try { // parsing the tokens can throw if something is malformatted
      const { resetToken, token } = getActionTokens()
      const password = passwordRef.current?.value
      if (action === 'reset') {
        return {
          action: 'NEW_PASSWORD',
          password,
          resetToken,
          token
        }
      }
    } catch (error) {
      console.error(error)
      toast({
        title: "Something went wrong",
        description: 'Corrupt reset data was loaded, please reload the page and if the problem persits contact support!',
        status: "error",
        duration: 9000,
        isClosable: true,
      })
    }
  }, [passwordRef, action])
  
  const togglePwReqHighlight = useCallback(() => {
    setPwReqFocus(!pwReqFocus)
  }, [pwReqFocus])
  
  const togglePwRequirementsList = useCallback(() => {
    togglePwReqHighlight()
    setShowPwRequirements(!showPwRequirements)
  }, [showPwRequirements, togglePwReqHighlight])

  return (
    <>
      <Head title={`${action === 'reset' ? 'New Password' : 'New Account'} • Full Context Development`} />
      <Heading as="h1" size="lg" color='black' mb={['40px', '60px']} mt={['40px', '60px']}>{
        action ? action === 'reset' ? 'CREATE A NEW PASSWORD' : 'CREATE A NEW ACCOUNT' : null
      }</Heading>
      {action === 'invite' ? (
        errorState
          ? <>
              <Heading as="h2" size="md" color='black' mt='-20px' mb='40px' maxW='600px' textAlign='center'>The invitation token is already used or expired!</Heading>
              <Text mb='40px' maxW='600px' textAlign='center'>
                  Please contact the team administrator who sent the invitation.
                  You can find their address in the email you just used.
              </Text>
            </>
          : <>
              {firstName ? <Heading as="h2" size="lg" color='black' mt='-20px' mb='10px' maxW='600px' textAlign='center'>Hi <Text as='span' color='#4b5c92'>{firstName}</Text></Heading> : null}
              <Heading as="h2" size="md" color='black' mb={group ? null : '40px'} mt={firstName ? null : '-20px'} maxW='600px' textAlign='center'>Thanks for accepting the invitation</Heading>
              {group ?
                <>
                  <Heading as="h2" size="md" color='black' maxW='600px' textAlign='center'>
                    to join the <Text as='span' color='#4b5c92' fontWeight='800'>{group.teamName}</Text> team (<i>
                      <Text as='span' color='#4b5c92'>@{group.teamHandler}</Text>
                    </i>)
                  </Heading>
                  <Heading as="h2" size="md" color='black' mb='40px' maxW='600px' textAlign='center'>
                    of the <Text as='span' color='#4b5c92' fontWeight='800'>{group.orgName}</Text> organization (<i>
                      <Text as='span' color='#4b5c92'>@{group.orgHandler}</Text>
                    </i>)
                  </Heading>
                </>
                : <SkeletonText mt="-10px" mb="40px" noOfLines={3} spacing="4" w='55%' />
              }
              <Text mb='40px' maxW='600px'>
                  I hope you will like the Full Context Development Online Book!
                  Here you only need to set a password to create your account.
                  The email address where you received the invitation will be used for logging in.
                  The organization and team name or handler will also be required so keep them around in the future.
              </Text>
            </>
      ) : null}
      <Stack margin={passwordMargin} direction='column' spacing='24px' align='center' backgroundColor='#5635ca' p='20px' borderRadius='10px' zIndex={1} boxShadow={['0 0 4px black', '5px 5px 30px black']}>
        <FormControl id="password" isRequired isInvalid={!isPasswordValid}>
          <FormLabel color='white'>Password</FormLabel>
          <InputGroup>
            <Input
              disabled={Boolean(errorState)}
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
        <SendButton colorScheme="teal" variant="solid" onClick={onSend} mt='15px !important' disabled={Boolean(errorState)}>
          Send
        </SendButton>
        <Captcha isOpen={isOpen} onClose={onModalClose} getCaptchaData={getCaptchaData} successMessage={CaptchaSuccess}/>
      </Stack>
      <ContentFooter m='80px 10px'>
        {action === 'invite' ? (
          <Flex maxW='600px' flexDir='column' alignItems='center'>
            <Text fontSize='0.8rem'><b>*</b>By creating an account you agree to our <Link href='/legal/tos' as={NextLink} target='_blank' color='#5b5eff'>Terms of Service</Link> and <Link as={NextLink} href='/legal/privacy' target='_blank' color='#5b5eff'>Privacy Policy</Link>.</Text>
            <Text fontSize='0.8rem'>If you run into any trouble please contact your team admin or <Link as={NextLink} target='_blank' href='/support' color='#5b5eff'>Support</Link></Text>
          </Flex>
        ): (            
          <Text fontSize='0.8rem'><b>*</b>Setting a new password will not log you out on any device but actions requiring access rights will be blocked on the servers until you log in again. If you run into any trouble please <Link as={NextLink} target='_blank' href='/support' color='#5b5eff'>contact support</Link>.</Text>
        )}
      </ContentFooter>
    </>
  )
}


const getActionTokens = () => {
  const url = new URL(window.location.href)
  const query: {
    resetToken?: string
    inviteToken?: string
    token?: string
  } = {}
  for (let entry of url.searchParams.entries()) {
    query[entry[0]] = entry[1]
  }

  return query
}