import { Modal, ModalOverlay, ModalContent } from '@chakra-ui/react'
import { getQuestion } from '../lib/captchaClientService'
import styled from '@emotion/styled'
import { useMemo, useContext, useCallback, useEffect, FunctionComponent } from 'react'
import { CaptchaContext, defaultCaptchaState } from '../contexts/CaptchaProvider'
import { CaptchaModalContent } from './modal/CaptchaContent'

const StyledModalContent = styled(ModalContent)`
  background-color: #EEE;
`

type CaptchaProps = { 
  isOpen: boolean
  onClose: (...args) => void
  getCaptchaData:  () => void
  successMessage: FunctionComponent
}
export function Captcha({ isOpen, onClose, getCaptchaData, successMessage }: CaptchaProps) {
  const { answerState, updateQuestionState, updateCaptchaState, captchaError } = useContext(CaptchaContext)

  const handleClose = useCallback(() => {
    updateCaptchaState(defaultCaptchaState)
    onClose(answerState, captchaError)
  }, [answerState, captchaError])
  
  return (
    <Modal isOpen={isOpen} onClose={handleClose} isCentered size='xl'>
      <ModalOverlay />
      <StyledModalContent>
        {<CaptchaModalContent isOpen={isOpen} handleClose={handleClose} getCaptchaData={getCaptchaData} successMessage={successMessage}/>}
      </StyledModalContent>
    </Modal>
  )
}