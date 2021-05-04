import { Flex, Button, HStack, ModalBody, ModalCloseButton, ModalFooter, ModalHeader, Text, VStack, Heading, Box } from '@chakra-ui/react'
import { Ref, useCallback, useContext, useRef, useState } from 'react'
import { useEmailValidation } from 'hooks/useEmailValidation'
import { normalize } from 'lib/normalizeString'
import InviteTeamMembers from 'components/InviteTeamMembers'
import { TiArrowMaximise } from 'react-icons/ti'
import { BiEdit } from 'react-icons/bi'
import styled from '@emotion/styled'
import { OrganizationContext } from 'contexts/OrganizationProvider'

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

type InviteModalProps = { memberLimit, teamId, view }

const InviteModalContent = ({ memberLimit, teamId, view }: InviteModalProps) => {
  const { context } = useContext(OrganizationContext)

  return (
    <>
      <ModalHeader>
        <ModalCloseButton />
        <HStack justify='center' >
          <Text fontFamily='Inter' letterSpacing='-.015em'>Invite Members</Text>
        </HStack>
      </ModalHeader>

      <ModalBody mt='-15px'>
        <InviteTeamMembers memberLimit={memberLimit} teamId={teamId}/>
      </ModalBody>

      <ModalFooter mb={Boolean(memberLimit)? '-15px' : null}>
        <HStack justify={context.view === 'org' ? 'space-between' : 'center'} w='100%' p='0 60px'>
        {Boolean(memberLimit)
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
              {context.view === 'org'
                ? <ActionButton
                    size='sm'
                    bg='transparent'
                    _hover={BottomButtonsHoverStyles}
                    _focus={BottomButtonsFocusStyles}
                    _active={BottomButtonsActiveStyles}>
                    <BiEdit fontSize='1.4rem' color='inherit'/>
                    <Text display='inline-block' ml='4px' fontSize={12} fontWeight='bold' color='inherit'>Edit</Text>
                  </ActionButton>
                : null
              }
            </>
        }
        </HStack>
      </ModalFooter>
    </>
  )
}

export default InviteModalContent