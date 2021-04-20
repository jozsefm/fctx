import { Ref, useCallback, useRef, useState } from "react"
import { Box, Flex, FormControl, FormErrorMessage, FormHelperText, FormLabel, Input, InputGroup, InputLeftElement, InputRightElement, Text } from "@chakra-ui/react"
import { CheckIcon } from "@chakra-ui/icons"
import { useEmailValidation } from "hooks/useEmailValidation"
import { FaPlus } from 'react-icons/fa'
import { HiOutlineMail } from 'react-icons/hi'

const inputPlaceholderStyles = { color: 'black' }

export default function InviteTeamMembers({ memberLimit }) {
  const [invitees, setInvitees] = useState([])
  const emailRef: Ref<HTMLInputElement> = useRef()
  const [isEmailValid, isEmailValidated, setEmailValidity] = useEmailValidation(emailRef)
  const resetEmailValidity = useCallback(() => {
    if (emailRef.current?.value) {
      setEmailValidity({reset: true})
    }
  }, [emailRef])
  
  return (
    <>
      <Flex mt='15px' justifyContent='center'>
        <FormControl id="email" isInvalid={!isEmailValid}>
          <InputGroup>
            <Input
              size='sm'
              pr="4.5rem"
              borderRadius="4px"
              type='text'
              placeholder={`Enter email address...`}
              color='black'
              borderColor={isEmailValidated && isEmailValid ? '#2aad67' : 'black'}
              ref={emailRef}
              onBlur={setEmailValidity}
              onFocus={resetEmailValidity}
              _placeholder={inputPlaceholderStyles}
            />
            {isEmailValidated && isEmailValid && <InputRightElement children={<CheckIcon color="#2aad67" pos='relative' top='-4px'/>} />}
            <InputLeftElement children={<Box pos='relative' top='-4px'><HiOutlineMail color="#2aad67" fontSize='1.3rem' /></Box>} />
          </InputGroup>
          <FormErrorMessage>The email is missing or invalid</FormErrorMessage>
        </FormControl>
        <Flex h='100%' pt='1px' pl='20px'>
          <Flex backgroundColor='var(--chakra-colors-blackAlpha-100)' h='30px' w='30px' borderRadius='5px' justifyContent='center' alignItems='center'>
            <FaPlus fontSize='1.4em' color='rgb(142, 142, 142)'/>
          </Flex>
        </Flex>
      </Flex>
      <Text fontSize='0.7rem' color='black'>Add multiple email addresses separated by <Text as='span' fontSize='1rem'>;</Text> signs</Text>
    </>
  )
}