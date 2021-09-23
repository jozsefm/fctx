import { Flex, Heading, Spinner, Text, Icon, useBreakpointValue, Button, FormControl, InputGroup, Input, FormErrorMessage, InputRightElement, useToast, Link } from '@chakra-ui/react'
import withSession, { SSRHandlerWithSession } from 'lib/server/withSession'
import Head from 'components/Head'
import { Ref, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { IoPersonOutline, IoTrashBinSharp } from 'react-icons/io5'
import { UserContext } from 'contexts/UserProvider'
import { cancelEmailChange, deleteUser, getProfile, getUserInvite, updateEmailAddress, updateUserName } from 'lib/services/profileClientService'
import { GroupLoadErrorState } from 'components/GroupLoadErrorState'
import { BiEdit, BiIdCard, BiQuestionMark } from 'react-icons/bi'
import { HiOutlineMail } from 'react-icons/hi'
import { ActionButton } from 'elements/Button'
import { VscAccount } from 'react-icons/vsc'
import { ConfirmAction } from 'components/ConfirmAction'
import { useEmailValidation } from 'hooks/useEmailValidation'
import { ImCancelCircle } from 'react-icons/im'
import { FiCheckCircle } from 'react-icons/fi'
import { ControlledTooltip } from 'components/ControlledTooltip'
import { Explanation } from 'components/Explanation'
import { SiDiscord } from 'react-icons/si'
import { ExternalLinkIcon } from '@chakra-ui/icons'

const deleteButtonHoverStyles = {
  opacity: 1,
  color: 'red.500',
  borderColor: 'red.500'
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
        newEmail: user.newEmail || null
      }
    }
  }
  
} as SSRHandlerWithSession)

export default function MyAccount({ ssrUser }) {
  const [ loadingState, setLoadingState ] = useState('loaded')
  const [ error, setError ] = useState(false)
  const [ profile, setProfile ] : [{
    name,
    email,
    type,
    newEmail?
  }, any] = useState({
    name: ssrUser.name,
    email: ssrUser.email,
    type: getUserType(ssrUser),
    newEmail: ssrUser.newEmail
  })
  const { user, updateUser, setLoggedOut } = useContext(UserContext)
  const nameRef: Ref<HTMLInputElement> = useRef()
  const emailRef: Ref<HTMLInputElement> = useRef()
  const tooltipStart: any = useBreakpointValue({ sm: 'auto-end', md: 'right-end' })
  const [ editingName, setEditingName ] = useState(false)
  const [ editingEmail, setEditingEmail ] = useState(false)
  const [ isNameValid, setIsNameValid ] = useState(true)
  const [ isNameValidated, setIsNameValidated ] = useState(false)
  const [ isEmailValid, isEmailValidated, setEmailValidity ] = useEmailValidation(emailRef)
  const [ savingName, setSavingName ] = useState(false)
  const [ savingEmail, setSavingEmail ] = useState(false)
  const [ invite, setInvite ] = useState('')
  const [ deletingUser, setDeletingUser ] = useState(false)
  const toast = useToast()

  const loadProfile = useCallback(async (user) => {
    setLoadingState('loading')
    const { error, email } = await getProfile()
    if (error) {
      setError(true)
    } else {
      setProfile({
        name: user.userName,
        email,
        type: getUserType(user),
        newEmail: user.newEmail
      })
      setError(false) // after a failed attempt we need to set it otherwise the error screen won't go away.
    }
    setLoadingState('loaded')
  }, [])

  const DeleteAccountRenderFn = useCallback(onClick => (
    <Flex direction='column' align='center' maxW='390px'>
      <Button
        maxW='150px'
        minH='32px'
        mb='10px'
        leftIcon={<IoTrashBinSharp fontSize='1.4rem' />}
        variant='outline'
        size='sm'
        colorScheme='gray'
        opacity='0.5'
        _hover={deleteButtonHoverStyles}
        onClick={onClick}
        disabled={ssrUser.type !== 'personal' && !ssrUser.isOrgAdmin}
        isLoading={deletingUser}
      >Delete Account</Button>
      {ssrUser.type !== 'personal' && !ssrUser.isOrgAdmin && <Text fontSize='0.85rem'>
        Team members can't delete their accounts, only the organization admins have the right to remove member users.
      </Text>}
      {ssrUser.isOrgAdmin && <Text fontSize='0.85rem'>
        You can transferring your account to another person instead of deleting it, by
        changing the email address to theirs. After confirming the address they can reset their password
        through the normal 'Forgot password' functionality.
      </Text>}
    </Flex>
  ), [ssrUser, deletingUser])

  const EditNameRenderFn = useCallback((openTooltip, closeTooltip) => {
    return <ActionButton
      leftIcon={<BiEdit fontSize='1.4rem' />}
      variant='outline'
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
      variant='outline'
      size='sm'
      colorScheme='green'
      onMouseEnter={openTooltip}
      onMouseLeave={closeTooltip}
      onClick={onSaveName}
      disabled={!isNameValid || !isNameValidated}
    />
  }, [isNameValidated, isNameValid])
  
  const CancelNameChangesRenderFn = useCallback((openTooltip, closeTooltip) => {
    return <ActionButton
      leftIcon={<ImCancelCircle fontSize='1.2rem' />}
      variant='outline'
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
      variant='outline'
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
      variant='outline'
      size='sm'
      colorScheme='green'
      onMouseEnter={openTooltip}
      onMouseLeave={closeTooltip}
      onClick={onSaveEmail}
      disabled={!isEmailValid || !isEmailValidated}
    />
  }, [isEmailValidated, isEmailValid])
  
  const CancelEmailChangesRenderFn = useCallback((openTooltip, closeTooltip) => {
    return <ActionButton
      leftIcon={<ImCancelCircle fontSize='1.2rem' />}
      variant='outline'
      size='sm'
      colorScheme='black'
      onMouseEnter={openTooltip}
      onMouseLeave={closeTooltip}
      onClick={onCancelEditEmail}
    />
  }, [])

  const CancelChangingEmailRenderFn = useCallback((openTooltip, closeTooltip) => {
    return <ActionButton
      leftIcon={<ImCancelCircle fontSize='1.2rem' />}
      variant='outline'
      size='sm'
      colorScheme='black'
      onMouseEnter={openTooltip}
      onMouseLeave={closeTooltip}
      onClick={onCancelEmailChange}
    />
  }, [])

  const ExplainRenderFn = useCallback((openPopup) => {
    return <ActionButton
      leftIcon={<BiQuestionMark fontSize='1.3rem' />}
      variant='outline'
      size='sm'
      colorScheme='black'
      onClick={openPopup}
    />
  }, [])

  const onDeleteAccount = useCallback(async () => {
    setDeletingUser(true)
    const { error } = await deleteUser()
    setDeletingUser(false)

    if (error) {
      toast({
        title: 'Failed to delete your account',
        description: 'Please try again later! If the problem persists contact support!',
        status: 'error',
        duration: 9000,
        isClosable: true,
      })
    }

    setLoggedOut()
  }, [])
  
  const onEditName = useCallback(() => { setEditingName(true) }, [])
  const onEditEmail = useCallback(() => { setEditingEmail(true) }, [])
  
  const onCancelEditName = useCallback(() => { setEditingName(false) }, [])
  const onCancelEditEmail = useCallback(() => { setEditingEmail(false) }, [])
  
  const onSaveName = useCallback(async () => {
    setSavingName(true)
    const name = nameRef.current.value
    const { error } = await updateUserName(name)
    if (error) {
      toast({
        title: 'Failed to update name',
        description: 'Please try again later! If the problem persists contact support!',
        status: 'error',
        duration: 9000,
        isClosable: true,
      })
    } else {
      setProfile({
        ...profile,
        name,
      })
      updateUser({ userName: name })
    }
    setSavingName(false)
    setEditingName(false)
  }, [profile])

  const onSaveEmail = useCallback(async () => {
    setSavingEmail(true)
    const email = emailRef.current.value
    const { message } = await updateEmailAddress(email)
    if (message) {
      toast({
        title: 'Failed to update email address',
        description: `${message ? message : 'Please try again later! If the problem persists contact support!'}`,
        status: 'error',
        duration: 9000,
        isClosable: true,
      })
    } else {
      setProfile({
        ...profile,
        newEmail: email
      })
    }
    setSavingEmail(false)
    setEditingEmail(false)
  }, [profile])

  const onCancelEmailChange = useCallback(async () => {
    setSavingEmail(true)
    const { message } = await cancelEmailChange()
    if (message) {
      toast({
        title: 'Failed to revert email address',
        description: `${message ? message : 'Please try again later! If the problem persists contact support!'}`,
        status: 'error',
        duration: 9000,
        isClosable: true,
      })
    } else {
      const { newEmail, ...updatedProfile } = profile
      setProfile(updatedProfile)
    }
    setSavingEmail(false)
    setEditingEmail(false)
  }, [])

    
  useEffect(() => {
    if (!user.isOrgAdmin) {
      getUserInvite()
        .then((res: any) => {
          const { invite } = res
          setInvite(invite)
        })
        .catch(err => console.error(err))
    }
  }, [user])

  useEffect(() => {
    if (editingEmail) {
      emailRef.current.value = profile.newEmail || profile.email
    } else {
      setEmailValidity({ reset: true })
    }
  }, [editingEmail, emailRef, profile])
  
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
      emailRef.current.value = profile.newEmail || profile.email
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

  const pageMaxW = { base: '100%', md: null }
  const pageMinW = { base: null, md: '790px' }
  const pagePaddingX = { base: '2', md: '0' }
  const contentPl = { base: '10px', md: '20px' }
  const buttonsMinW = { base: '70px', md: '80px' }
  
  return <>
    <Head title='My Account • Full Context Development' />
    <Flex minW={pageMinW} maxW={pageMaxW} px={pagePaddingX} justifyContent='center' flexDir='column'>
      {error
        ? <GroupLoadErrorState groupType='account' onRetry={loadProfile} />
        : <>
          <Heading as='h1' size='lg' color='black' textAlign='center' mt='20px'>
            {loadingState === 'loading' ? (
                <span>Loading account data <Spinner color='black' ml='15px' pos='relative' top='4px' /></span>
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
                      justifyContent='flex-start'
                      alignItems='center'
                      backgroundColor='#e3e3e3'
                      color='black'
                      borderRadius='6px'
                      p='2px 5px 3px 7px'
                    >
                      <Icon as={VscAccount} mr='5px' /><Text>Type:</Text>
                    </Flex>
                    <Flex h='40px' w='100%' justifyContent='left' alignItems='center' pl={contentPl}>{profile.type}</Flex>
                  </Flex>
                  <Flex w='100%' justifyContent='space-between' alignItems='flex-start' mb='20px'>
                    <Flex
                      h='40px'
                      minW='85px'
                      justifyContent='flex-start'
                      alignItems='center'
                      backgroundColor='#e3e3e3'
                      color='black'
                      borderRadius='6px'
                      p='2px 5px 3px 7px'
                    >
                      <Icon as={BiIdCard} mr='5px' /><Text>Name:</Text>
                    </Flex>
                    <Flex w='100%' justifyContent='flex-start' alignItems='center' pl={contentPl}>{
                      editingName
                        ? <>
                          <FormControl id='name' isRequired isInvalid={!isNameValid}>
                            <InputGroup>
                              <Input
                                type='text'
                                placeholder='Enter your name'
                                color='black'
                                required
                                ref={nameRef}
                                onChange={setNameValidity}
                                pr={savingName ? '40px' : null}
                              />
                            </InputGroup>
                            {savingName ? <InputRightElement padding='8px 10px 0 0' children={<Spinner color='blue.600' size='md' />} /> : null }
                            <FormErrorMessage>The name is missing or invalid</FormErrorMessage>
                          </FormControl>
                        </>
                        : <Flex h='40px' alignItems='center'>{profile.name}</Flex>
                    }</Flex>
                    <Flex
                      h='40px'
                      pl='12px'
                      minW={buttonsMinW}
                      align='center'
                      justify='flex-end'
                    >{
                      editingName
                        ? !savingName ? <>
                            {!isNameValid || !isNameValidated ? SaveNameChangesRenderFn(null, null)
                            : <ControlledTooltip
                                label='Save Changes'
                                aria-label='A tooltip saying: Save Changes'
                                fontSize='sm'
                                placement={tooltipStart}
                                closeOnClick
                              >
                                {SaveNameChangesRenderFn}
                              </ControlledTooltip>
                            }
                            <ControlledTooltip
                              label='Cancel Editing'
                              aria-label='A tooltip saying: Cancel Editing'
                              fontSize='sm'
                              placement={tooltipStart}
                              closeOnClick
                            >
                              {CancelNameChangesRenderFn}
                            </ControlledTooltip>
                          </> : null
                        : <>
                            <ControlledTooltip
                              label='Edit Name'
                              aria-label='A tooltip saying: Edit Name'
                              fontSize='sm'
                              placement={tooltipStart}
                              closeOnClick
                            >
                              {EditNameRenderFn}
                            </ControlledTooltip>
                            <Explanation
                              explanation="Changing you display name only affects what you will see in
                                correspondence and on the website, it won't make a difference anywhere else.
                                By the way, we don't require your real name, use whatever you want."
                            >
                              {ExplainRenderFn}
                            </Explanation>
                          </>
                    }
                    </Flex>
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
                      <Icon as={HiOutlineMail} mr='5px' /><Text>Email:</Text>
                    </Flex>
                    <Flex w='100%' justify='flex-start' align='flex-start' pl={contentPl} flexDir='column'>{
                      editingEmail
                        ? <>
                          <FormControl id='name' isRequired isInvalid={!isEmailValid}>
                            <InputGroup>
                              <Input
                                type='email'
                                placeholder='Enter email address'
                                color='black'
                                required
                                ref={emailRef}
                                onChange={setEmailValidity}
                                pr={savingEmail ? '40px' : null}
                              />
                            </InputGroup>
                            {savingEmail ? <InputRightElement padding='8px 10px 0 0' children={<Spinner color='blue.600' size='md' />} /> : null }
                            <FormErrorMessage>The email address is missing or invalid</FormErrorMessage>
                          </FormControl>
                        </>
                        : <>
                            <Flex h='40px' alignItems='center' color={profile.newEmail ? 'gray' : 'black'}>{profile.newEmail || profile.email}</Flex>
                            {profile.newEmail ? <Text fontSize='0.75rem'><sup>*</sup> pending confirmation</Text> : null}
                          </>
                    }</Flex>
                    <Flex
                      h='40px'
                      pl='12px'
                      minW={buttonsMinW}
                      align='center'
                      justify='flex-end'
                    >{
                      editingEmail
                      ? !savingEmail ? <>
                          {!isEmailValid || !isEmailValidated ? SaveEmailChangesRenderFn(null, null)
                          : <ControlledTooltip
                              label='Save Changes'
                              aria-label='A tooltip saying: Save Changes'
                              fontSize='sm'
                              placement={tooltipStart}
                              closeOnClick
                            >
                              {SaveEmailChangesRenderFn}
                            </ControlledTooltip>
                          }
                          <ControlledTooltip
                            label='Cancel Editing'
                            aria-label='A tooltip saying: Cancel Editing'
                            fontSize='sm'
                            placement={tooltipStart}
                            closeOnClick
                          >
                            {CancelEmailChangesRenderFn}
                          </ControlledTooltip>
                        </> : null
                      : <>
                            {profile.newEmail
                              ? <ControlledTooltip
                                  label='Cancel Change'
                                  aria-label='A tooltip saying: Cancel Change'
                                  fontSize='sm'
                                  placement={tooltipStart}
                                  closeOnClick
                                >
                                  {CancelChangingEmailRenderFn}
                                </ControlledTooltip>
                              : <ControlledTooltip
                                  label='Edit Email'
                                  aria-label='A tooltip saying: Edit Email'
                                  fontSize='sm'
                                  placement={tooltipStart}
                                  closeOnClick
                                >
                                  {EditEmailRenderFn}
                                </ControlledTooltip>
                            }
                          <Explanation
                            explanation='Changing your email address is a multi step process.
                              You start by setting the new one here. We will send a confirmation email to that address.
                              Once you validate the change by using the link in the message, you will be able to
                              log in to your account with the new email.
                              If the process fails you can try again by changing the address here.'
                          >
                            {ExplainRenderFn}
                          </Explanation>
                        </>
                    }
                    </Flex>
                  </Flex>
                  {!user.isOrgAdmin && <Flex w='100%' justifyContent='space-between' alignItems='flex-start'>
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
                      <Icon as={SiDiscord} mr='5px' /><Text>Invite:</Text>
                    </Flex>
                    <Flex h='40px' w='100%' justifyContent='left' alignItems='center' pl={contentPl}>{invite ? <Link color='#235fa9' href={invite} target='_blank' >Join Discord<ExternalLinkIcon fontSize='1rem' ml='5px' pos='relative' top='-2px'/></Link> : ' ... loading'}</Flex>
                    <Flex
                      h='40px'
                      pl='12px'
                      minW={buttonsMinW}
                      align='center'
                      justify='flex-end'
                    >
                      <Explanation
                        explanation={`
                          This is a one-use-only invite link to join our community Discord server. You are more than welcome to hop in and discuss all your ideas!
                          The link won't expire ever so you can't miss the opportunity. For now, it will also stay here on the profile page after you used it.
                        `}
                      >
                        {ExplainRenderFn}
                      </Explanation>
                    </Flex>
                  </Flex>}
                  <Flex w='100%' justifyContent='center' mt='50px' alignItems='center'>
                    <Heading as='h2' size='md' mt='8px' textTransform='uppercase' fontSize='1rem' textAlign='center' pos='relative'>
                      <Text as='span' lineHeight='1.5rem'>danger zone</Text>
                    </Heading>
                  </Flex>
                  <Flex w='100%' justifyContent='center' mt='20px' h='40px'>
                    <ConfirmAction
                      clickHandler={onDeleteAccount}
                      action={`You won't be able to log into this account anymore.
                        ${user.isOrgAdmin ? ' The organization including all your managed teams and team accounts will be deleted as well.' : ''}`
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
  ? 'Personal Account'
  : user.isOrgAdmin
    ? 'Organization Admin'
    : user.isTeamAdmin
      ? 'Team Admin'
      : 'Team Member'
}