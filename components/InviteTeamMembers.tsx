import { memo, Ref, useCallback, useEffect, useMemo, useRef, useState } from "react"
import { Box, Flex, FormControl, FormErrorMessage, FormHelperText, FormLabel, Input, InputGroup, InputLeftElement, InputRightElement, Text, Button, Heading, Table, Thead, Tr, Th, Td, Tbody } from "@chakra-ui/react"
import { CheckIcon } from "@chakra-ui/icons"
import { useEmailValidation } from "hooks/useEmailValidation"
import { FaPlus } from 'react-icons/fa'
import { HiOutlineMail } from 'react-icons/hi'
import { IoIosSend } from 'react-icons/io'
import { IoTrashBinSharp } from 'react-icons/io5'
import styled from '@emotion/styled'
import { getEmailList } from "lib/emailUtils"
import { TextButtonsActiveStyles, TextButtonsFocusStyles, TextButtonsHoverStyles } from 'elements/Button'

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

const inputPlaceholderStyles = { color: 'black' }

const editPlaceholderStyles = { color: 'black', fontSize: '0.75rem' }

const addEmailHoverStyles = {
  backgroundColor: 'var(--chakra-colors-blackAlpha-300)',
  color: '#727272'
}

const addEmailActiveStyles = {
  boxShadow: 'var(--chakra-shadows-outline)'
}

const defaultEmailErrorState = { single: false, multiple: false, missing: false }

export default function InviteTeamMembers({ memberLimit }) {
  const emailRef: Ref<HTMLInputElement> = useRef()
  const [currentPage, setCurrentPage] = useState(0)
  const [invitees, setInvitees] : [ any[], any] = useState([])
  const [canSendIvites, setCanSendIvites] = useState(false)
  const [faultyEmails, setFaultyEmails] = useState([])
  const [add, triggerAddition] = useState(false)
  const [showErrors, setShowErrors] = useState({...defaultEmailErrorState})
  const [isEmailValid, isEmailValidated, setEmailValidity] = useEmailValidation(emailRef)

  const resetEmailValidity = useCallback(() => {
    setEmailValidity({ reset: true })
    setShowErrors({...defaultEmailErrorState})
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
      return setShowErrors({
        ...defaultEmailErrorState,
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

    if (emails.length) {
      setInvitees([...invitees, ...emails.map(email => ({ name: '', email }))])
    }
    if (emailRef.current) {
      emailRef.current.value = ''
      setEmailValidity({ multiple: true })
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
  
  return (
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
            return !value
              ? null
              : (
                <Text key={key}>
                  {key === 'missing' ? 'Missing address' : key === 'single' ? 'The email address is invalid' :
                    `The following emails are invalid:${faultyEmails?.map(email => ` ${email.address}`)},`}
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
      <Flex mt='20px' justifyContent='center'>
        <Button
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