import { Flex, Button, HStack, ModalBody, ModalCloseButton, ModalFooter, ModalHeader, Text, VStack } from '@chakra-ui/react'
import { Ref, useCallback, useRef, useState, useContext } from 'react'
import { useEmailValidation } from 'hooks/useEmailValidation'
import { normalize } from 'lib/normalizeString'
import InviteTeamMembers from 'components/InviteTeamMembers'
import { AiOutlineStop } from 'react-icons/ai'
import { TiArrowMaximise } from 'react-icons/ti'
import { BiEdit } from 'react-icons/bi'
import styled from '@emotion/styled'


const BottomButtonsHoverStyles = {
  bg: 'var(--chakra-colors-blackAlpha-100)',
}

const BottomButtonsFocusStyles = {
  outline: 'none'
}

const BottomButtonsActiveStyles = {
  bg: 'var(--chakra-colors-blackAlpha-100)',
}

const ActionButton = styled(Button)`
  padding-left: 4px;
`

const InviteModalContent = ({ onModalClose, memberLimit }) => {
  const [ invitable, setInvitable ] = useState(memberLimit)
  const onSend = useCallback(async () => {
    onModalClose()
  }, [onModalClose])
  
  return (
    <>
      <ModalHeader>
        <ModalCloseButton />
        <HStack justify='center' >
          <Text fontFamily='Inter' letterSpacing='-.015em'>Invite Members</Text>
        </HStack>
      </ModalHeader>

      <ModalBody mt='-15px'>
        {Boolean(invitable)
          ? <>
              <Text fontSize='0.8rem' textAlign='center'>Send an invitation email to the people you want to add to the team</Text>
              <InviteTeamMembers memberLimit={invitable}/>
            </>
          : <Flex pr='0px' pl='0px' flexDir='column' alignItems='center'>
              <AiOutlineStop fontSize='3rem' color='#9e9e9e'/>
              <Text fontSize='0.8rem' textAlign='center' mt='10px' fontWeight='bold'>
                This team is already full. If you want to add more members you can buy a limit extension or free up space by removing someone from the team on the Edit screen.
              </Text>
            </Flex>
        }
      </ModalBody>

      <ModalFooter mb={Boolean(invitable)? '-15px' : null}>
        <HStack justify='space-between' w='100%' p='0 60px'>
        {Boolean(invitable)
          ? null
          : <>
              <ActionButton
                size='sm'
                bg='transparent'
                _hover={BottomButtonsHoverStyles}
                _focus={BottomButtonsFocusStyles}
                _active={BottomButtonsActiveStyles}>
                <TiArrowMaximise fontSize='1.5rem' color='inherit'/>
                <Text fontSize={12} fontWeight='bold' color='inherit'>Extend</Text>
              </ActionButton>
              <ActionButton
                size='sm'
                bg='transparent'
                _hover={BottomButtonsHoverStyles}
                _focus={BottomButtonsFocusStyles}
                _active={BottomButtonsActiveStyles}>
                <BiEdit fontSize='1.4rem' color='inherit'/>
                <Text display='inline-block' ml='4px' fontSize={12} fontWeight='bold' color='inherit'>Edit</Text>
              </ActionButton>
            </>
        }
        </HStack>
      </ModalFooter>
    </>
  )
}

export default InviteModalContent