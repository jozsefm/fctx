import { memo, Ref, useCallback, useMemo, useRef, useState } from "react"
import { Box, Flex, FormControl, FormErrorMessage, FormHelperText, FormLabel, Input, InputGroup, InputLeftElement, InputRightElement, Text, Button, Heading, Table, Thead, Tr, Th, Td, Tbody } from "@chakra-ui/react"
import { CheckIcon } from "@chakra-ui/icons"
import { useEmailValidation } from "hooks/useEmailValidation"
import { FaPlus } from 'react-icons/fa'
import { HiOutlineMail } from 'react-icons/hi'
import { IoIosSend } from 'react-icons/io'
import { IoTrashBinSharp } from 'react-icons/io5'
import styled from '@emotion/styled'

const EmailInputGroup = styled(InputGroup)`
   input {
    padding-right: 10px;
  }
`

const ThinTh = styled(Th)`
  padding-top: var(--chakra-space-2);
  padding-bottom: var(--chakra-space-2);
  padding-left: 0;
`

const DoubleThinTh = styled(ThinTh)`
  padding-right: 0;
  padding-left: 14px;
  text-align: left;
`

const ThinTd = styled(Td)`
  padding-top: var(--chakra-space-2);
  padding-bottom: var(--chakra-space-2);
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

export default function InviteTeamMembers({ memberLimit }) {
  const [invitees, setInvitees] = useState([])
  const emailRef: Ref<HTMLInputElement> = useRef()
  const [isEmailValid, isEmailValidated, setEmailValidity] = useEmailValidation(emailRef)

  const resetEmailValidity = useCallback(() => {
    setEmailValidity({ reset: true })
  }, [emailRef])

  const setMultipleEmailValidity = useCallback(() => {
    setEmailValidity({ multiple: true })
  }, [emailRef])

  const onAddEmail = useCallback(() => {
    const emails = emailRef.current?.value?.replace(/\s+/g, '')?.split(';')
    if (emails?.length) {
      setInvitees([...invitees, ...emails.map(email => ({ name: '', email }))])
    }
    if (emailRef.current) {
      emailRef.current.value = ''
      setEmailValidity({ multiple: true })
    }
  }, [emailRef, invitees])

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
  
  return (
    <>
      <Flex mt='15px' justifyContent='center'>
        <FormControl id="email" isInvalid={!isEmailValid}>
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
              _placeholder={inputPlaceholderStyles}
            />
            <InputLeftElement children={<Box pos='relative' top='-4px'><HiOutlineMail color="#2aad67" fontSize='1.3rem' /></Box>} />
          </EmailInputGroup>
          <FormErrorMessage>The email is missing or invalid</FormErrorMessage>
        </FormControl>
        <Flex h='100%' pt='1px' pl='20px'>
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
      <Text fontSize='0.7rem' color='black'>Add multiple emails at once by separating them with <Text as='span' fontSize='1rem'>;</Text> signs</Text>
      {Boolean(invitees.length) && (
        <Flex mt='10px' mb='5px' alignItems='center' flexDirection='column'>
          <Table variant="simple">
            <Thead>
              <Tr backgroundColor='#f2f2f2'>
                <DoubleThinTh textAlign="center">First name</DoubleThinTh>
                <ThinTh textAlign="center">Email<sup>*</sup></ThinTh>
                <DoubleThinTh textAlign="center" />
              </Tr>
            </Thead>
            <Tbody>
              {invitees.map((invitee, i) => {
                return <Invitee invitee={invitee} index={i} update={updaters[i]} />
              })}
            </Tbody>
          </Table>
        </Flex>
      )}
      <Flex mt='20px' justifyContent='center'>
        <Button
          disabled={!invitees.length}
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

  const onEmailChangeHandler = useCallback((event) => {
    update({
      email: event.target.value
    })
  }, [update])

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
    if (name?.length > 100) {
      setIsNameValid(false)
    } else {
      setIsNameValid(true)
    }
    setIsNameValidated(true)
  }, [nameRef])

  const onDeleteHandler = useCallback((event) => {
    update({
      delete: true
    })
  }, [update])

  return (
    <Tr key={index}>
      <ThinTd textAlign="center" paddingLeft='10px'>
        <Input
          value={invitee.name}
          ref={nameRef}
          onChange={onNameChangeHandler}
          size='sm'
          borderRadius="4px"
          backgroundColor='white'
          type='text'
          color='black'
          borderColor={isNameValidated && isNameValid ? '#2aad67' : !isNameValid ?  'red' : '#7c7c7c'}
          onBlur={setNameValidity}
          onFocus={resetNameValidity}
          placeholder='Optional'
          _placeholder={editPlaceholderStyles}
          minW='80px'
        />
      </ThinTd>
      <ThinTd textAlign="center" paddingLeft='0' paddingRight='0'>
        <Input
          value={invitee.email}
          ref={emailRef}
          onChange={onEmailChangeHandler}
          size='sm'
          borderRadius="4px"
          backgroundColor='white'
          type='text'
          color='black'
          borderColor={isEmailValidated && isEmailValid ? '#2aad67' : !isEmailValid ?  'red' : '#7c7c7c'}
          onBlur={setEmailValidity}
          onFocus={resetEmailValidity}
          placeholder='Required'
          _placeholder={editPlaceholderStyles}
          minW='202px'
        />
      </ThinTd>
      <ThinTd textAlign="center" paddingLeft='9px' paddingRight='0'>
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
      </ThinTd>
    </Tr>
  )
})