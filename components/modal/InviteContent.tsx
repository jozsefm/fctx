import { Flex, Button, HStack, ModalBody, ModalCloseButton, ModalFooter, ModalHeader, Text, VStack, Heading, Icon, Box } from '@chakra-ui/react'
import { Ref, useCallback, useRef, useState, useContext } from 'react'
import { useEmailValidation } from 'hooks/useEmailValidation'
import { normalize } from 'lib/normalizeString'
import InviteTeamMembers from 'components/InviteTeamMembers'
import { AiOutlineStop } from 'react-icons/ai'
import { TiArrowMaximise } from 'react-icons/ti'
import { BiEdit } from 'react-icons/bi'
import { BsInfoCircle } from 'react-icons/bs'
import { IoMdClose } from 'react-icons/io'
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

const ExplanationHoverStyles = {
  textDecoration: 'underline',
  cursor: 'pointer',
  color: 'blue'
}

const closeExplanationHoverStyles = {
  backgroundColor: 'var(--chakra-colors-blackAlpha-300)',
  color: '#727272'
}

const closeExplanationActiveStyles = {
  boxShadow: 'var(--chakra-shadows-outline)'
}

const ActionButton = styled(Button)`
  padding-left: 4px;
`

const ProcessList = styled.ol`
  padding-left: 20px;
  list
`

const InviteModalContent = ({ onModalClose, memberLimit, teamId }) => {
  const [ showExplanation, setShowExplanation ] = useState(false)
  const [invitable, setInvitable] = useState(memberLimit)
  
  const onSend = useCallback(() => {
    onModalClose()
  }, [onModalClose])
  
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
      <ModalHeader>
        <ModalCloseButton />
        <HStack justify='center' >
          <Text fontFamily='Inter' letterSpacing='-.015em'>Invite Members</Text>
        </HStack>
      </ModalHeader>

      <ModalBody mt='-15px'>
        {Boolean(invitable)
          ? <>
              <Text fontSize='0.8rem' textAlign='center'>
              Send an invitation email to the people you want to add to the team. {!showExplanation && <Text
                  as='span'
                  color='#089be3'
                  onClick={toggleExplanation}
                  onKeyDown={toggleExplanationWithKey}
                  tabIndex={0}
                  _hover={ExplanationHoverStyles}>How does it work?
                  </Text>}
              </Text>
              <Box display={showExplanation ? 'none' : null}>
              <InviteTeamMembers memberLimit={invitable} teamId={teamId}/>
              </Box>
              <Box display={!showExplanation ? 'none' : null}>
                <Explanation toggleExplanation={toggleExplanation} />
              </Box>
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

export default InviteModalContent