import styled from '@emotion/styled'
import { Button, HStack, ModalBody, ModalCloseButton, ModalFooter, ModalHeader, Text, VStack } from '@chakra-ui/react'
import { Ref, useCallback, useRef, useState, useContext } from 'react'
import { useEmailValidation } from 'hooks/useEmailValidation'
import { normalize } from 'lib/normalizeString'


const BottomButtonsHoverStyles = {
  bg: 'transparent',
  textDecoration: 'underline'
}

const BottomButtonsFocusStyles = {
  outline: 'none'
}

const BottomButtonsActiveStyles = {
  bg: 'transparent',
  pos: 'relative',
  bottom: '-1px'
}

const InviteModalContent = ({ onModalClose, memberLimit }) => {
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
        <VStack justify='center'  mb='-5px'>
          <Text>Content - {memberLimit}</Text>
        </VStack>
        
      </ModalBody>

      <ModalFooter mb='5px'>
        <HStack justify='space-between' w='100%' p='0 5px'>
          <Button
            size='sm'
            bg='transparent'
            
            _hover={BottomButtonsHoverStyles}
            _focus={BottomButtonsFocusStyles}
            _active={BottomButtonsActiveStyles}>
            <Text fontSize={12} color='#6f6f6f;' fontWeight='bold'>Cancel</Text>
          </Button>
          <Button
            size='sm'
            bg='transparent'

            _hover={BottomButtonsHoverStyles}
            _focus={BottomButtonsFocusStyles}
            _active={BottomButtonsActiveStyles}>
            <Text fontSize={12} color='#6f6f6f;' fontWeight='bold'>Send</Text>
          </Button>
        </HStack>
      </ModalFooter>
    </>
  )
}

export default InviteModalContent