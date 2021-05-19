import { Flex, Heading, Spinner, Text, Icon, Tooltip, useBreakpointValue, Button, FormControl, InputGroup, Input, FormErrorMessage, InputRightElement } from '@chakra-ui/react'
import withSession, { SSRHandlerWithSession } from 'lib/session'
import Head from 'components/Head'
import { Ref, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { IoPersonOutline, IoTrashBinSharp } from 'react-icons/io5'
import { UserContext } from 'contexts/UserProvider'
import { getProfile } from 'lib/services/profileClientService'
import { GroupLoadErrorState } from 'components/GroupLoadErrorState'
import { BiEdit, BiIdCard, BiQuestionMark } from 'react-icons/bi'
import { HiOutlineMail } from 'react-icons/hi'
import { ActionButton } from 'elements/Button'
import { VscAccount } from 'react-icons/vsc'
import { ConfirmAction } from 'components/ConfirmAction'
import { CheckIcon } from '@chakra-ui/icons'
import { useEmailValidation } from 'hooks/useEmailValidation'
import { ImCancelCircle } from 'react-icons/im'
import { FiCheckCircle } from 'react-icons/fi'
import { ControlledTooltip } from 'components/ControlledTooltip'

const deleteButtonHoverStyles = {
  opacity: 1
}

export const getServerSideProps = withSession(async function (props) {
  const { req, res } = props
  const user = req.session.get('user')

  if (user === undefined) {
    res.setHeader('location', '/')
    res.statusCode = 302
    res.end()
  }
  
  return {
    props: {
      ssrUser: {
        name: user.name,
        email: user.userEmail,
        type: user.type,
        isOrgAdmin: user.orgData?.isOrgAdmin || null,
        isTeamAdmin: user.teamData?.isTeamAdmin || null,
      }
    }
  }
  
} as SSRHandlerWithSession)

export default function MyAccount({ ssrUser }) {
  const [loadingState, setLoadingState] = useState('loaded')
  const [error, setError] = useState(false)
  const [profile, setProfile] = useState({
    name: ssrUser.name,
    email: ssrUser.email,
    type: getUserType(ssrUser)
  })
  const { user } = useContext(UserContext)
  const nameRef: Ref<HTMLInputElement> = useRef()
  const emailRef: Ref<HTMLInputElement> = useRef()
  const tooltipStart: any = useBreakpointValue({ sm: 'auto-end', md: 'right-end' })
  const [ editingName, setEditingName ] = useState(false)
  const [ editingEmail, setEditingEmail ] = useState(false)
  const [ isNameValid, setIsNameValid ] = useState(true)
  const [ isNameValidated, setIsNameValidated ] = useState(false)
  const [ isEmailValid, isEmailValidated, setEmailValidity ] = useEmailValidation(emailRef)

  const loadProfile = useCallback(async (user) => {
    setLoadingState('loading')
    const { error, email } = await getProfile()
    if (error) {
      setError(true)
    } else {
      setProfile({
        name: user.userName,
        email,
        type: getUserType(user)
      })
      setError(false) // after a failed attempt we need to set it otherwise the error screen won't go away.
    }
    setLoadingState('loaded')
  }, [])

  useEffect(() => {
    // TODO reload the data later after it's updated. maybe update it in the session as well
    // loadProfile(user)
  }, [user])

  const DeleteAccountRenderFn = useCallback(onClick => (
    <Button
      leftIcon={<IoTrashBinSharp fontSize='1.4rem' />}
      variant="outline"
      size='sm'
      colorScheme='red'
      opacity='0.5'
      _hover={deleteButtonHoverStyles}
      onClick={onClick}
    >Delete Account</Button>
  ), [])

  const EditNameRenderFn = useCallback((openTooltip, closeTooltip) => {
    return <ActionButton
      leftIcon={<BiEdit fontSize='1.4rem' />}
      variant="outline"
      size='sm'
      colorScheme='green'
      onMouseEnter={openTooltip}
      onMouseLeave={closeTooltip}
      onClick={onEditName}
    />
  }, [])

  const SaveNameChangesRenderFn = useCallback((openTooltip, closeTooltip) => {
    return <ActionButton
    leftIcon={<FiCheckCircle fontSize='1.2rem' />}
    variant="outline"
    size='sm'
    colorScheme='green'
    onMouseEnter={openTooltip}
    onMouseLeave={closeTooltip}
    onClick={onEditName}
    disabled={!isNameValid || !isNameValidated}
    />
  }, [isNameValidated, isNameValid])
  
  const CancelNameChangesRenderFn = useCallback((openTooltip, closeTooltip) => {
    return <ActionButton
    leftIcon={<ImCancelCircle fontSize='1.2rem' />}
    variant="outline"
    size='sm'
    colorScheme='black'
    onMouseEnter={openTooltip}
    onMouseLeave={closeTooltip}
    onClick={onCancelEditName}
    />
  }, [])
  
  const EditEmailRenderFn = useCallback((openTooltip, closeTooltip) => {
    return <ActionButton
      leftIcon={<BiEdit fontSize='1.4rem' />}
      variant="outline"
      size='sm'
      colorScheme='green'
      onMouseEnter={openTooltip}
      onMouseLeave={closeTooltip}
      onClick={onEditEmail}
    />
  }, [])
  
  const SaveEmailChangesRenderFn = useCallback((openTooltip, closeTooltip) => {
    return <ActionButton
    leftIcon={<FiCheckCircle fontSize='1.2rem' />}
    variant="outline"
    size='sm'
    colorScheme='green'
    onMouseEnter={openTooltip}
    onMouseLeave={closeTooltip}
    onClick={onEditEmail}
    disabled={!isEmailValid || !isEmailValidated}
    />
  }, [isEmailValidated, isEmailValid])
  
  const CancelEmailChangesRenderFn = useCallback((openTooltip, closeTooltip) => {
    return <ActionButton
    leftIcon={<ImCancelCircle fontSize='1.2rem' />}
    variant="outline"
    size='sm'
    colorScheme='black'
    onMouseEnter={openTooltip}
    onMouseLeave={closeTooltip}
    onClick={onCancelEditEmail}
    />
  }, [])

  const ExplainNameRenderFn = useCallback((openTooltip, closeTooltip) => {
    return <ActionButton
      leftIcon={<BiQuestionMark fontSize='1.3rem' />}
      variant="outline"
      size='sm'
      colorScheme='black'
      onMouseEnter={openTooltip}
      onMouseLeave={closeTooltip}
      onClick={onExplainName}
    />
  }, [])

  const ExplainEmailRenderFn = useCallback((openTooltip, closeTooltip) => {
    return <ActionButton
      leftIcon={<BiQuestionMark fontSize='1.3rem' />}
      variant="outline"
      size='sm'
      colorScheme='black'
      onMouseEnter={openTooltip}
      onMouseLeave={closeTooltip}
      onClick={onExplainEmail}
    />
  }, [])

  const onDeleteAccount = useCallback(() => { }, [])
  
  const onEditName = useCallback(() => { setEditingName(true) }, [])
  const onEditEmail = useCallback(() => { setEditingEmail(true) }, [])
  
  const onCancelEditName = useCallback(() => { setEditingName(false) }, [])
  const onCancelEditEmail = useCallback(() => { setEditingEmail(false) }, [])
  
  const onExplainName = useCallback(() => { }, [])
  const onExplainEmail = useCallback(() => { }, [])
  
  useEffect(() => {
    if (editingName) {
      nameRef.current.value = profile.name
    } else {
      setIsNameValid(true)
      setIsNameValidated(false)
    }
  }, [editingName, nameRef, profile])

  useEffect(() => {
    if (editingEmail) {
      emailRef.current.value = profile.email
    } else {
      setEmailValidity({ reset: true })
    }
  }, [editingEmail, emailRef, profile])
  
  const setNameValidity = useCallback(() => {
    const name = nameRef.current?.value
    if (!name || name.length > 100) {
      setIsNameValid(false)
    } else {
      setIsNameValid(true)
    }
    setIsNameValidated(true)
  }, [nameRef, setIsNameValid, setIsNameValidated])
  
  return <>
    <Head title='My Account • Full Context Development' />
    <Flex minW='790px' justifyContent='center' flexDir='column'>
      {error
        ? <GroupLoadErrorState groupType='account' onRetry={loadProfile} />
        : <>
          <Heading as="h1" size="lg" color='black' textAlign='center' mt='20px'>
            {loadingState === 'loading' ? (
                <span>Loading account data <Spinner color="black" ml='15px' pos='relative' top='4px' /></span>
              ) : (
              <Text>Your Profile</Text>
            )}
          </Heading>
          {Boolean(profile) && loadingState === 'loaded'
            ? (
              <>
                <Heading as='h2' size='md' mb='25px' mt='8px' textTransform='uppercase' fontSize='1rem' textAlign='center'>
                  <Icon as={IoPersonOutline} w='1.5rem' h='1.5rem' m='0 auto' mb='8px' display='block' /><Text as='span' lineHeight='1.5rem'>basic info</Text>
                </Heading>
                <Flex flexDir='column' mt='20px' maxW='500px' minW='300px' ml='auto' mr='auto'>
                  <Flex w='100%' justifyContent='space-between' alignItems='flex-start' mb='20px'>
                    <Flex
                      h='40px'
                      minW='85px'
                      justifyContent='left'
                      alignItems='center'
                      backgroundColor='#e3e3e3'
                      color='black'
                      borderRadius='6px'
                      p='2px 5px 3px 7px'
                    >
                      <Icon as={VscAccount} mr='5px' /><Text>Type:</Text>
                    </Flex>
                    <Flex h='40px' w='100%' justifyContent='left' alignItems='center' pl='20px'>{profile.type}</Flex>
                  </Flex>
                  <Flex w='100%' justifyContent='space-between' alignItems='flex-start' mb='20px'>
                    <Flex
                      h='40px'
                      minW='85px'
                      justifyContent='left'
                      alignItems='center'
                      backgroundColor='#e3e3e3'
                      color='black'
                      borderRadius='6px'
                      p='2px 5px 3px 7px'
                    >
                      <Icon as={BiIdCard} mr='5px' /><Text>Name:</Text>
                    </Flex>
                    <Flex w='100%' justifyContent='left' alignItems='center' pl='20px'>{
                      editingName
                        ? <>
                          <FormControl id="name" isRequired isInvalid={!isNameValid}>
                            <InputGroup>
                              <Input
                                pr="4.5rem"
                                type='text'
                                placeholder="Enter your name"
                                color='black'
                                required
                                ref={nameRef}
                                onChange={setNameValidity}
                              />
                            </InputGroup>
                            <FormErrorMessage>The name is missing or invalid</FormErrorMessage>
                          </FormControl>
                        </>
                        : <Flex h='40px' alignItems='center'>{profile.name}</Flex>
                    }</Flex>
                    <Flex
                      h='40px'
                      pl={editingName ? '3px' : '12px'}
                      minW='50px'
                      alignItems='center'
                    >{
                      editingName
                        ? <>
                            <ControlledTooltip
                              label="Save Changes"
                              aria-label="A tooltip saying: Save Changes"
                              fontSize="sm"
                              placement={tooltipStart}
                              closeOnClick
                            >
                              {SaveNameChangesRenderFn}
                            </ControlledTooltip>
                            <ControlledTooltip
                              label="Cancel Editing"
                              aria-label="A tooltip saying: Cancel Editing"
                              fontSize="sm"
                              placement={tooltipStart}
                              closeOnClick
                            >
                              {CancelNameChangesRenderFn}
                            </ControlledTooltip>
                        </>
                        : <>
                            <ControlledTooltip
                              label="Edit Name"
                              aria-label="A tooltip saying: Edit Name"
                              fontSize="sm"
                              placement={tooltipStart}
                              closeOnClick
                            >
                              {EditNameRenderFn}
                            </ControlledTooltip>
                            <ControlledTooltip
                              label="How does it work?"
                              aria-label="A tooltip saying: How does it work?"
                              fontSize="sm"
                              placement={tooltipStart}
                              closeOnClick
                            >
                              {ExplainNameRenderFn}
                            </ControlledTooltip>
                          </>
                    }
                    </Flex>
                  </Flex>
                  <Flex w='100%' justifyContent='space-between' alignItems='flex-start'>
                    <Flex
                      h='40px'
                      minW='85px'
                      justifyContent='left'
                      alignItems='center'
                      backgroundColor='#e3e3e3'
                      color='black'
                      borderRadius='6px'
                      p='2px 5px 3px 7px'
                    >
                      <Icon as={HiOutlineMail} mr='5px' /><Text>Email:</Text>
                    </Flex>
                    <Flex w='100%' justifyContent='left' alignItems='center' pl='20px'>{
                      editingEmail
                        ? <>
                          <FormControl id="name" isRequired isInvalid={!isEmailValid}>
                            <InputGroup>
                              <Input
                                pr="4.5rem"
                                type='email'
                                placeholder="Enter email address"
                                color='black'
                                required
                                ref={emailRef}
                                onChange={setEmailValidity}
                              />
                            </InputGroup>
                            <FormErrorMessage>The email address is missing or invalid</FormErrorMessage>
                          </FormControl>
                        </>
                        : <Flex h='40px' alignItems='center'>{profile.email}</Flex>}</Flex>
                    <Flex
                      h='40px'
                      pl={editingEmail ? '3px' : '12px'}
                      minW='50px'
                      alignItems='center'
                    >{
                      editingEmail
                      ? <>
                          <ControlledTooltip
                            label="Save Changes"
                            aria-label="A tooltip saying: Save Changes"
                            fontSize="sm"
                            placement={tooltipStart}
                            closeOnClick
                          >
                            {SaveEmailChangesRenderFn}
                          </ControlledTooltip>
                          <ControlledTooltip
                            label="Cancel Editing"
                            aria-label="A tooltip saying: Cancel Editing"
                            fontSize="sm"
                            placement={tooltipStart}
                            closeOnClick
                          >
                            {CancelEmailChangesRenderFn}
                          </ControlledTooltip>
                        </>
                      : <>
                          <ControlledTooltip
                            label="Edit Email"
                            aria-label="A tooltip saying: Edit Email"
                            fontSize="sm"
                            placement={tooltipStart}
                            closeOnClick
                          >
                            {EditEmailRenderFn}
                          </ControlledTooltip>
                          <ControlledTooltip
                            label="How does it work?"
                            aria-label="A tooltip saying: How does it work?"
                            fontSize="sm"
                            placement={tooltipStart}
                            closeOnClick
                          >
                            {ExplainEmailRenderFn}
                          </ControlledTooltip>
                        </>
                    }
                    </Flex>
                  </Flex>
                  <Flex w='100%' justifyContent='center' mt='50px' alignItems='center'>
                    <Heading as='h2' size='md' mt='8px' textTransform='uppercase' fontSize='1rem' textAlign='center' pos='relative'>
                      <Text as='span' lineHeight='1.5rem'>danger zone</Text>
                    </Heading>
                  </Flex>
                  <Flex w='100%' justifyContent='center' mt='20px' h='40px'>
                    <ConfirmAction
                      clickHandler={onDeleteAccount}
                      action={`You won't be able to log into this account anymore.
                        ${user.isOrgAdmin ? ' All your managed teams and team accounts will be disabled as well.' : ''}`
                      }
                      longText
                    >
                      {DeleteAccountRenderFn}
                    </ConfirmAction>
                  </Flex>
                </Flex>
              </>
            )
          : null}
        </>
      }
    </Flex>
  </>
}

function getUserType(user) {
  return user.type === 'personal'
  ? 'Personal account'
  : user.isOrgAdmin
    ? 'Organization Admin'
    : user.isTeamAdmin
      ? 'Team Admin'
      : 'Team Member'
}