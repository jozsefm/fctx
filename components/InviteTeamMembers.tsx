import { memo, Ref, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react"
import { Box, Flex, Divider , Icon, Spinner, FormControl, FormErrorMessage, FormHelperText, FormLabel, Input, InputGroup, InputLeftElement, InputRightElement, Text, Button, Heading, Table, Thead, Tr, Th, Td, Tbody } from "@chakra-ui/react"
import { CheckIcon, CloseIcon } from "@chakra-ui/icons"
import { useEmailValidation } from "hooks/useEmailValidation"
import { AiOutlineStop } from 'react-icons/ai'
import { FaPlus } from 'react-icons/fa'
import { HiOutlineMail } from 'react-icons/hi'
import { IoIosSend, IoMdClose } from 'react-icons/io'
import { IoTrashBinSharp } from 'react-icons/io5'
import { BsCheckCircle, BsInfoCircle } from 'react-icons/bs'
import { SiMinutemailer } from 'react-icons/si'
import styled from '@emotion/styled'
import { getDuplicatedAddresses, getEmailList } from "lib/emailUtils"
import { closeExplanationActiveStyles, closeExplanationHoverStyles, TextButtonsActiveStyles, TextButtonsFocusStyles, TextButtonsHoverStyles } from 'elements/Button'
import { inviteTeamMembers } from "lib/manageClientService"
import { OrganizationContext } from 'contexts/OrganizationProvider'

const EmailInputGroup = styled(InputGroup)`
   input {
    padding-right: 10px;
  }
`

const Sup = styled.sup`
  top: 0;
  line-height: 1rem;
  padding-left: 1px;
`

const ProcessList = styled.ol`
  padding-left: 20px;
`

const FailedEmail = styled.li`
  font-size: 0.7rem;
`

const inputPlaceholderStyles = { color: 'black' }

const editPlaceholderStyles = { color: 'black', fontSize: '0.75rem' }

const addEmailHoverStyles = {
  backgroundColor: 'var(--chakra-colors-blackAlpha-300)',
  color: '#727272'
}

const addEmailActiveStyles = {
  boxShadow: 'var(--chakra-shadows-outline)'
}

const explanationHoverStyles = {
  textDecoration: 'underline',
  cursor: 'pointer',
  color: 'blue'
}

const defaultEmailErrorState = () => { return { single: false, multiple: false, missing: false, duplicated: [], existing: [] } }

export default function InviteTeamMembers({ memberLimit, teamId }) {
  const [showExplanation, setShowExplanation] = useState(false)
  const [showTitle, setShowTitle] = useState(true)
  
  const toggleExplanation = useCallback(() => {
    setShowExplanation(!showExplanation)
  }, [showExplanation])
  
  const toggleExplanationWithKey = useCallback((event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      setShowExplanation(!showExplanation)
    }
  }, [showExplanation])

  return (
    <>
    {Boolean(memberLimit)
      ? <>
          {showTitle ? (
            <Text fontSize='0.8rem' textAlign='center'>
              Send an invitation email to the people you want to add to the team. {!showExplanation && <Text
                as='span'
                color='#089be3'
                onClick={toggleExplanation}
                onKeyDown={toggleExplanationWithKey}
                tabIndex={0}
                _hover={explanationHoverStyles}>How does it work?
                </Text>}
            </Text>
          ): null }
          <Box display={showExplanation ? 'none' : null}>
            <InnerContent memberLimit={memberLimit} teamId={teamId} setShowTitle={setShowTitle} />
          </Box>
          <Box display={!showExplanation ? 'none' : null}>
            <Explanation toggleExplanation={toggleExplanation} />
          </Box>
        </>
      : <Flex pr='0px' pl='0px' flexDir='column' alignItems='center'>
          <AiOutlineStop fontSize='3rem' color='#9e9e9e'/>
          <Text fontSize='0.8rem' textAlign='center' mt='10px' fontWeight='bold'>
            This team is already full. If you want to add more members you can buy a limit extension or free up space by removing members on the Team Overview screen.
          </Text>
        </Flex>
    }
    </>
  )
}


const InnerContent = ({ memberLimit, teamId, setShowTitle }) => {
  const emailRef: Ref<HTMLInputElement> = useRef()
  const [sentRequest, setSentRequest] = useState(false)
  const [updatedRefersh, setUpdatedRefersh] = useState(false)
  const [requestAnswer, setRequestAnswer]: [{
    default?: boolean
    failed?: string[]
    burner?: string[]
    system?: string[]
    existing?: string[]
    delivered?: number
    exceeding?: number
    full?: boolean
  }, any]  = useState({ default: true})
  const [currentPage, setCurrentPage] = useState(0)
  const [invitees, setInvitees] : [ any[], any] = useState([])
  const [canSendIvites, setCanSendIvites] = useState(false)
  const [confirmStep, setConfirmStep] = useState(false)
  const [faultyEmails, setFaultyEmails] = useState([])
  const [add, triggerAddition] = useState(false)
  const [showErrors, setShowErrors]: [
    { single: boolean; multiple: boolean; missing: boolean; duplicated: string[], existing: string[] },
    any
  ] = useState({ ...defaultEmailErrorState() })
  const [isEmailValid, isEmailValidated, setEmailValidity] = useEmailValidation(emailRef)
  const { context, updateContext } = useContext(OrganizationContext)

  const onClose = useCallback(() => {
    context.closeModal()
  }, [context])

  const resetEmailValidity = useCallback(() => {
    setEmailValidity({ reset: true })
    setShowErrors({...defaultEmailErrorState()})
  }, [])

  const setMultipleEmailValidity = useCallback(() => {
    const newFaultyEmails = setEmailValidity({ multiple: true })
    const emails = getEmailList(emailRef)

    setShowErrors({
      single: emails.length === 1 && Boolean(newFaultyEmails?.length),
      multiple: emails.length > 1 && Boolean(newFaultyEmails?.length),
      missing: false,
    })

    setFaultyEmails(newFaultyEmails)
  }, [emailRef])

  const onAddEmail = useCallback(() => {
    if (!isEmailValidated) {
      setEmailValidity({ force: { value: false } }) // the email is valid by definition and no error would display

      return setShowErrors({
        ...defaultEmailErrorState(),
        missing: true
      })
    }

    const emails = getEmailList(emailRef)

    if (!isEmailValid) {
      return setShowErrors({
        single: emails.length === 1,
        multiple: emails.length > 1 && Boolean(faultyEmails?.length),
        missing: false
      })
    }

    let emailsToAdd
    if (emails.length) {
      const duplicatedEntries = getDuplicatedAddresses(emails)
      
      if (duplicatedEntries.length) {
        setEmailValidity({ force: { value: false } }) // the email is valid by definition and no error would display

        return setShowErrors({
          ...defaultEmailErrorState(),
          duplicated: duplicatedEntries
        })
      }

      const existingAddresses = invitees.map(invitee => invitee.email)
      emailsToAdd = emails.reduce((acc, email) => {
        if (existingAddresses.includes(email)) {
          acc.existing.push(email)
        } else {
          acc.list.push(email)
        }
        return acc
      }, { existing: [], list: [] })
      
      if (emailsToAdd.list.length !== emails.length) {
        setEmailValidity({ force: { value: false } }) // the email is valid by definition and no error would display

        setShowErrors({
          ...defaultEmailErrorState(),
          existing: emailsToAdd.existing
        })
      }

      setInvitees([...invitees, ...emailsToAdd.list.map(email => ({ name: '', email }))])
    }

    if (emailRef.current) {
      emailRef.current.value = ''
      !emailsToAdd.existing.length && setEmailValidity({ multiple: true })
    }
  }, [emailRef, invitees, isEmailValid, isEmailValidated, faultyEmails, showErrors])

  const onEmailInputEnter = useCallback((event) => {
    if (event.key === 'Enter') {
      setMultipleEmailValidity()
      triggerAddition(true) // trigger the workaround, I didn't find a better solution
    }
  }, [setMultipleEmailValidity])

  // This is a workaround to wait for the proper setting of email validity values for the enter keypress event
  // it needs 2 render cycles, first to do the validation and then to execute the onAddEmail callback with the updated values
  useEffect(() => {
    if (add) {
      onAddEmail()
      triggerAddition(false)
    }
  }, [add, onAddEmail])

  const updaters = useMemo(() => {
    return invitees.map((invitee, i) => {
      return (update) => {
        if (update) {
          if (update.delete) {
            invitees.splice(i, 1)
          } else {
            invitees.splice(i, 1, {
              ...invitee,
              ...update
            }) 
          }
          setInvitees(Array.from(invitees))
        }
      }
    })
  }, [invitees])

  useEffect(() => {
    const invalids = invitees.filter(invitee => invitee.invalid)
    setCanSendIvites(invalids.length === 0 && Boolean(invitees.length))
  }, [invitees])
  
  const onPrevPage = useCallback(() => {
    setCurrentPage(currentPage - 1)
  }, [currentPage])
  
  const onNextPage = useCallback(() => {
    setCurrentPage(currentPage + 1)
  }, [currentPage])

  // this is the real number of possuble pages not a 0-based index, so we need to compensate for that elsewhere
  const maxPage = useMemo(() => Math.floor(invitees.length / 5) + (invitees.length % 5 ? 1 : 0), [invitees])

  useEffect(() => {
    // don't do it on the first page (index 0)
    if (currentPage && (currentPage + 1) > maxPage) {
      setCurrentPage(maxPage - 1)
    }
  }, [maxPage, currentPage])

  const onSend = useCallback(async () => {
    setConfirmStep(true)
  }, [])

  const onConfirm = useCallback(async () => {
    setConfirmStep(false)
    setSentRequest(true)
    setShowTitle(false)
    const results = await inviteTeamMembers(teamId, invitees)
    if (results.delivered) {
      updateContext(context, { reload: true, updateTeam: context.view === 'team' })
    }
    setRequestAnswer(results)
  }, [teamId, invitees, context])

  const onCancel = useCallback(async () => {
    setConfirmStep(false)
  }, [])

  const lastResponsCategoryIndex = useMemo(() => Object
    .values(requestAnswer)
    .reduce((acc, value, index) => {
      let array: any = value // just to avoid typescript complications a line below
      if (array.length) {
        acc = index
      }
      return acc
    }, 0),
    [requestAnswer])

  return (
    <>
      {!sentRequest ? (
        <>
          <Flex mt='15px' justifyContent='center'  width='100%'>
            <FormControl id="email" isInvalid={!isEmailValid} width='85%'>
              <EmailInputGroup>
                <Input
                  size='sm'
                  pr="4.5rem"
                  borderRadius="4px"
                  backgroundColor='white'
                  type='text'
                  placeholder={`Enter email address...`}
                  color='black'
                  borderColor={isEmailValidated && isEmailValid ? '#2aad67' : 'black'}
                  ref={emailRef}
                  onBlur={setMultipleEmailValidity}
                  onFocus={resetEmailValidity}
                  onKeyPress={onEmailInputEnter}
                  _placeholder={inputPlaceholderStyles}
                />
                <InputLeftElement children={<Box pos='relative' top='-4px'><HiOutlineMail color="#2aad67" fontSize='1.3rem' /></Box>} />
              </EmailInputGroup>
              <FormErrorMessage>{Object.entries(showErrors).map(([key, value]) => {
                const message = getEmailErrors(key, value, faultyEmails)
                return !message
                  ? null
                  : (
                    <Text key={key} color={key === 'existing' ? 'black' : null}>
                      {message}
                    </Text>
                  )
                })}
              </FormErrorMessage>
            </FormControl>
            <Flex h='100%' pt='1px' pl='20px'  width='15%'>
              <Flex
                as='button'
                onClick={onAddEmail}
                backgroundColor='var(--chakra-colors-blackAlpha-100)'
                h='30px'
                w='30px'
                borderRadius='5px'
                justifyContent='center'
                alignItems='center'
                color='rgb(142, 142, 142)'
                _hover={addEmailHoverStyles}
                _active={addEmailActiveStyles}
                _focus={addEmailActiveStyles}
              >
                <FaPlus fontSize='1.4em'/>
              </Flex>
            </Flex>
          </Flex>
          <Text w='85%' fontSize='0.7rem' color='red'></Text>
          {Boolean(invitees.length) && (
            <Flex mt='10px' alignItems='center' flexDirection='column' width='100%'>
              <Flex backgroundColor='#f2f2f2' width='100%'>
                <Flex width='25%'><Text w='100%' textAlign='center' fontSize='0.8rem'>First name</Text></Flex>
                <Flex justifyContent="center" width='60%'><Text w='100%' textAlign='center' fontSize='0.8rem'>Email</Text></Flex>
                <Flex width='15%'/>
              </Flex>
              {invitees.length <= 5
                ? invitees.map((invitee, i) => {
                    return <Invitee invitee={invitee} index={i} update={updaters[i]} />
                  })
                : (<>
                    {invitees.slice(currentPage * 5, (currentPage * 5) + 5).map((invitee, i) => {
                      return <Invitee invitee={invitee} index={(currentPage * 5) + i} update={updaters[(currentPage * 5) + i]} />
                    })}
                    <Flex w='100%' pt='20px' justifyContent='space-around'>
                      <Flex
                        as='button'
                        disabled={currentPage === 0}
                        visibility={currentPage === 0 ? 'hidden' : null}
                        onClick={onPrevPage}
                        backgroundColor='transparent'
                        justifyContent='center'
                        alignItems='center'
                        w='100%'
                        _hover={TextButtonsHoverStyles}
                        _active={TextButtonsActiveStyles}
                        _focus={TextButtonsFocusStyles}
                      >
                        <Text fontSize={12} color='black' fontWeight='bold'>🠬 Previous</Text>
                      </Flex>
                      <Flex w='100%' justifyContent='center'>{`Page ${currentPage + 1} of ${maxPage}`}</Flex>
                      <Flex
                        as='button'
                        disabled={currentPage + 1 === maxPage }
                        visibility={currentPage + 1 === maxPage ? 'hidden' : null}
                        onClick={onNextPage}
                        backgroundColor='transparent'
                        justifyContent='center'
                        alignItems='center'
                        w='100%'
                        _hover={TextButtonsHoverStyles}
                        _active={TextButtonsActiveStyles}
                        _focus={TextButtonsFocusStyles}
                      >
                        <Text fontSize={12} color='black' fontWeight='bold'>Next ➞</Text>
                      </Flex>
                    </Flex>
                  </>)
              }
            </Flex>
          )}
          {confirmStep ? (
            <Flex mt='40px' mb='20px' justifyContent='space-between'>
              <Box backgroundColor='green.100' h='25px' borderRadius='5px'>
                <Button
                  w='90px'
                  h='25px'
                  pos='relative'
                  top='-2px'
                  onClick={onConfirm}
                  disabled={!canSendIvites}
                  variant='outline'
                  colorScheme='green'
                  size='sm'
                  fontSize='0.8rem'
                  leftIcon={<CheckIcon pos='relative' top='0' fontSize='1rem'/>}
                >
                  Confirm
                </Button>
              </Box>
              <Text fontSize='0.95rem' fontWeight='bold' >Are you sure?</Text>
              <Box backgroundColor='blue.100' h='25px'  borderRadius='5px'>
                <Button
                  w='85px'
                  h='25px'
                  pos='relative'
                  top='-2px'
                  onClick={onCancel}
                  variant='outline'
                  colorScheme='blue'
                  size='sm'
                  fontSize='0.8rem'
                  leftIcon={<CloseIcon pos='relative' top='-2px' fontSize='0.7rem'/>}
                >
                  Back
                </Button>
              </Box>
            </Flex>
          ): (
            <Flex mt='20px' justifyContent='center'>
              <Button
                onClick={onSend}
                disabled={!canSendIvites}
                variant='solid'
                colorScheme='grey'
                size='sm'
                backgroundColor='#64acff'
                color='white'
                leftIcon={<IoIosSend color='white' fontSize='1.1rem'/>}
              >
                Send invite{invitees.length > 1 ? 's' : ''}
              </Button>
            </Flex> 
          )}  
        </>
      ) : (
          <Flex w='100%' mt='20px' justifyContent='center'>
            { requestAnswer.default ? (
              <Flex w='100%' flexDirection='column' alignItems='center' minH='100px'>
                <Heading size='md'>
                  <Box display='inline-block' mr='10px' position='relative' top='6px'><SiMinutemailer fontSize='1.5rem' /></Box>
                  Sending the invitations
                </Heading>
                <Spinner color="blue.200" mt='25px' />
              </Flex>
            ) : (
              <Flex w='100%' flexDirection='column' alignItems='center'>
                  {requestAnswer.delivered === invitees.length ? (
                    <>
                      <Heading size='md' mb='15px'>Emails delivered</Heading>
                      <BsCheckCircle color='green' fontSize='5rem' />
                    </>
                  ) : (
                    <>
                      {Boolean(requestAnswer.delivered)
                        ? <><Heading size='md' mb='7px'>{requestAnswer.delivered} email(s) were delivered</Heading><Text mb='8px'> - and - </Text></>
                        : <Heading size='md' mb='7px'>No invitations were sent</Heading>
                      }
                      <Text mb='10px'> The following issues happened: </Text>
                        {Object.entries(requestAnswer).map(([key, value], i) => {
                          let addresses: any = value // to circumvent typescript complications a line below.
                          if (!addresses.length) {
                            return null
                          } else {
                            return (
                              <>
                                {i > 0 ? <Divider borderColor='#888' mt='15px'/>: null}
                                <Text fontSize='0.7rem' mt={i > 0 ? '15px': null} mb='5px'>{getDeliveryIssueExplanation(key)}</Text>
                                {Boolean(Array.isArray(addresses))
                                  ? <ul>
                                      {addresses.map((address) => [
                                        <FailedEmail>{address}</FailedEmail>
                                      ])}
                                    </ul>
                                  : null
                                }
                                {i === lastResponsCategoryIndex ? <Divider borderColor='#888' mt='15px'/>: null}
                              </>
                            )
                          }
                        })}
                        { Boolean(requestAnswer.exceeding)
                          ? <Text textAlign='center'>You tried to add {requestAnswer.exceeding} more users than how much can fit into the member limit.</Text>
                          : null
                        }
                        { Boolean(requestAnswer.full)
                          ? <Text textAlign='center'>The team is already full. You can purchase a limit extension or remove current members to free up space.</Text>
                          : null
                        }
                    </>
                    
                )}
                {Boolean(requestAnswer.delivered)
                  ? <Text mt='15px' fontSize='0.75rem' textAlign='center'>Track the progress of joining for each member on the View/Edit Team screen.</Text>
                  : null
                }
                <Button
                  mt='15px'
                  onClick={onClose}
                  variant='solid'
                  size='sm'
                  colorScheme='grey'
                  backgroundColor='#64acff'
                  color='white'
                >
                  Close
                </Button>
              </Flex>
            )}
        </Flex>
      )}
    </>
  )
}


const Invitee = memo(({ invitee, index, update }: any) => {
  const emailRef: Ref<HTMLInputElement> = useRef()
  const [isEmailValid, isEmailValidated, setEmailValidity] = useEmailValidation(emailRef)
  const nameRef: Ref<HTMLInputElement> = useRef()
  const [isNameValid, setIsNameValid] = useState(true)
  const [isNameValidated, setIsNameValidated] = useState(false)

  const resetEmailValidity = useCallback(() => {
    setEmailValidity({ reset: true })
  }, [emailRef])

  useEffect(() => {
    emailRef.current && setEmailValidity({multiple: false})
  }, [emailRef, update])

  const onEmailChangeHandler = useCallback((event) => {
    update({
      email: event.target.value,
      invalid: !setEmailValidity({value: event.target.value})
    })
  }, [update, isEmailValid])

  const resetNameValidity = useCallback(() => {
    setIsNameValidated(false)
  }, [nameRef])

  const onNameChangeHandler = useCallback((event) => {
    update({
      name: event.target.value
    })
  }, [update])

  const setNameValidity = useCallback(() => {
    const name = nameRef.current?.value
    if (!name) {
      setIsNameValidated(false)
    } else {
      if (name?.length > 100) {
        setIsNameValid(false)
      } else {
        setIsNameValid(true)
      }
      setIsNameValidated(true)
    }
  }, [nameRef])

  const onDeleteHandler = useCallback((event) => {
    update({
      delete: true
    })
  }, [update])

  return (
    <Flex key={index} paddingTop='15px'>
      <Box textAlign="center" width='25%'>
        <Input
          value={invitee.name}
          ref={nameRef}
          onChange={onNameChangeHandler}
          size='sm'
          borderRadius="4px"
          backgroundColor='white'
          type='text'
          color='black'
          borderColor={isNameValidated && !isNameValid ?  'red' : '#7c7c7c'}
          onBlur={setNameValidity}
          onFocus={resetNameValidity}
          placeholder='optional...'
          _placeholder={editPlaceholderStyles}
          minW='80px'
        />
      </Box>
      <Box textAlign="center" paddingLeft='var(--chakra-space-4)' paddingRight='0' width='60%'>
        <Input
          value={invitee.email}
          ref={emailRef}
          onChange={onEmailChangeHandler}
          size='sm'
          borderRadius="4px"
          backgroundColor='white'
          type='email'
          color='black'
          borderColor={isEmailValidated && !isEmailValid ? 'red' : '#7c7c7c'}
          textOverflow='ellipsis'
          onBlur={setEmailValidity}
          onFocus={resetEmailValidity}
          placeholder='required...'
          _placeholder={editPlaceholderStyles}
        />
      </Box>
      <Flex textAlign="center" paddingLeft='22px' paddingRight='0' width='15%' alignItems='center'>
        <Flex
          as='button'
          onClick={onDeleteHandler}
          h='24px'
          w='24px'
          borderRadius='5px'
          justifyContent='center'
          alignItems='center'
          color='rgb(142, 142, 142)'
          _hover={addEmailHoverStyles}
          _active={addEmailActiveStyles}
          _focus={addEmailActiveStyles}
        >
          <IoTrashBinSharp fontSize='1.1rem'/>
        </Flex>
      </Flex>
    </Flex>
  )
})

const Explanation = ({ toggleExplanation: dismiss }) => {
  return (
    <Flex flexDirection='column' backgroundColor='white' p='10px 5px' mt='10px' pos='relative' borderRadius='8px' border='1px solid #80808054'>
      <Flex mb='5px'>
        <Flex w='100%' pt='5px' pb='5px' justifyContent='center' alignItems='center' flexDir='row'><Icon as={BsInfoCircle} fontSize='1.2rem' mr='3px'/><Heading size='sm'>THE PROCESS</Heading></Flex>
        <Flex pos='absolute' top='11px' right='11px' >
          <Flex
            as='button'
            onClick={dismiss}
            backgroundColor='var(--chakra-colors-blackAlpha-100)'
            h='24px'
            w='24px'
            borderRadius='5px'
            justifyContent='center'
            alignItems='center'
            color='rgb(142, 142, 142)'
            _hover={closeExplanationHoverStyles}
            _active={closeExplanationActiveStyles}
            _focus={closeExplanationActiveStyles}
          >
            <IoMdClose fontSize='1.2em'/>
          </Flex>
        </Flex>
      </Flex>
      <ProcessList>
        <li>
          <Text fontSize='0.8rem' mb='5px' >
            Here you can send invitiation emails for anyone to joint this team up to the number of member limit.
          </Text>
        </li>
        <li>    
          <Text fontSize='0.8rem' mb='5px' >
            <Text as='span' textDecor='underline'>You can enter multiple email addresses</Text> to the form at once by separating them with semicolons.
          </Text>
        </li>
        <li>    
          <Text fontSize='0.8rem' mb='5px' >
            Then you will have the option to set their first names to make the invitation email more personal.
          </Text>
        </li>
        <li>
          <Text fontSize='0.8rem' mb='5px' >
            The recipients will get a custom link they can use to set up an account as a member of your organization and this team.
          </Text>
        </li> 
        <li>    
          <Text fontSize='0.8rem'>
            You can check the progress of joining for each address on the team edit/details screen.
          </Text>
        </li>
      </ProcessList>
    </Flex>
  )
}

const getEmailErrors = (key, value, faultyEmails) => {
  if (value === true || value.length) {
    if (key === 'missing') {
      return 'Missing address'
    }
  
    if (key === 'single') {
      return 'The email address is invalid'
    }
  
    if (key === 'multiple') {
      return `The following emails are invalid:${faultyEmails?.map(email => ` ${email.address}`)},`
    }
    
    if (key === 'duplicated' && value?.length) {
      return `You tried to add the following emails twice:${value.map(email => ` ${email}`)},`
    }
    
    if (key === 'existing' && value?.length) {
      return `The following emails were already included:${value.map(email => ` ${email}`)},`
    }
  }
  
  return null
}

const burnerDescription = 'These emails belong to providers that are either very low reputation or offer burner accounts. We are not delivering invitations to such addresses, please ask the members for a different email.'

const failedDescription = 'The delivery process failed for these addresses, which is likely an issue with either their email providers or our email sending system. Please try them again later.'

const systemDescription = 'Our system encountered internal errors while delivering the invitation to the following addresses. Please try them again later and if the problem persits contact support.'

const existingDescription = 'These addresses are already members of the team.'

const getDeliveryIssueExplanation = (key) => {
  if (key === 'burner') {
    return burnerDescription
  } else if (key === 'failed') {
    return failedDescription
  } else if (key === 'system') {
    return systemDescription
  } else if (key === 'existing') {
    return existingDescription
  }
}