import { useState, useCallback, SetStateAction, Dispatch, useEffect } from 'react'
import NextLink from 'next/link'
import Image from 'next/image'
import {
  Box,
  Flex,
  Text,
  Button,
  Link,
  Icon,
  Modal,
  ModalOverlay,
  ModalContent,
  useDisclosure,
  Fade,
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
  HStack,
  VStack,
  Heading, 
  FormControl,
  FormLabel,
  InputGroup,
  Input,
  FormErrorMessage,
  InputRightElement,
  InputLeftElement,
} from '@chakra-ui/react'
import { CheckIcon, CloseIcon, EmailIcon, HamburgerIcon } from '@chakra-ui/icons'
import { BsPeopleCircle } from 'react-icons/bs'
import styled from '@emotion/styled'
import Logo from './Logo'
import { unselectable } from '../styles/util'
import SignupModalContent from './modal/SingupContent'
import { ModalViews } from '../constants/singInModal'
import ConfirmModalContent from './modal/ConfirmContent'
import { CaptchaModalContent } from './modal/CaptchaContent'
import { CaptchaSuccess } from './signin/CaptchaSuccess'

const menuItem = (props) => {
  const { children, isLast, to = '/', icon, noNav, ...rest } = props
  return (
      <Text
        mb={{ base: isLast ? 0 : 8, sm: 0 }}
        mr={{ base: 0, sm: isLast ? 0 : 8 }}
        display='block'
        {...rest}
    >{noNav ? children : <Link href={to} as={NextLink}>{children}</Link>}
      </Text>
  )
}

const MenuItem = styled(menuItem)`
  a:focus {
    outline: none;
  }
  a:after {
    display:block;
    content: '';
    border-bottom: solid 4px #64acff;  
    transform: scaleX(0);  
    transition: transform 250ms ease-in-out;
    // transform-origin:  0% 50%;
  }
  a:hover:after, a:focus:after { transform: scaleX(1); }
`

const MenuFlexContainer = styled(Flex)`
  > * {
    ${unselectable}
  }
`

const StyledModalContent = styled(ModalContent)`
  background-color: #EEE;
`

const SignInButtonHoverStyles = {
  bg: [
    'blue.100',
    'blue.100',
    'blue.600',
    'blue.600',
  ],
  borderColor: 'transparent'
}

const CreateAccountButtonHoverStyles = {
  bg: [
    'blue.100',
    'blue.100',
    'blue.600',
    'blue.600',
  ],
}

type ModalViewValues = keyof typeof ModalViews

const Header = (props) => {
  const [show, setShow] = useState(false)
  const [email, setEmail] = useState('')
  const [modalContent, setModalContent] : [ModalViewValues, Dispatch<SetStateAction<ModalViewValues>>] = useState(ModalViews.SIGNIN_VIEW as ModalViewValues)
  const toggleMenu = useCallback(() => setShow(!show), [show])
  const { isOpen, onOpen, onClose } = useDisclosure()

  const onModalClose = useCallback(() => {
    setModalContent(ModalViews.SIGNIN_VIEW)
    onClose()
  }, [onClose])

  useEffect(() => {
    isOpen && setModalContent(ModalViews.SIGNIN_VIEW)
  }, [isOpen])

  const setModalContentOnNavigation = useCallback((view: ModalViewValues, email?: string) => {
    if (email) {
      setEmail(email)
    }
    setModalContent(view)
  }, [])

  const getAnswerData = useCallback(() => {
    return { action: 'CONFIRM_RESEND', email }
  }, [email])
 
  return (
    <Flex
      as='nav'
      align='center'
      justify='space-between'
      wrap='wrap'
      w='100%'
      p={8}
      bg='transparent'
      color='white'
      zIndex='2'
      {...props}
    >
      <Flex align='center'>
        <Logo
          color={'white'}
        />
      </Flex>
 
      <Box display={{ base: 'block', md: 'none' }} onClick={toggleMenu}>
        {show ? <CloseIcon w={6} h={6} /> : <HamburgerIcon w={6} h={6} />}
      </Box>
 
      <Box
        display={{ base: show ? 'block' : 'none', md: 'block' }}
        flexBasis={{ base: '100%', md: 'auto' }}
      >
        <MenuFlexContainer
          align={['center', 'center', 'center', 'center']}
          justify={['center', 'space-between', 'flex-end', 'flex-end']}
          direction={['column', 'row', 'row', 'row']}
          pt={[4, 4, 0, 0]}
        >
          <MenuItem to='/'>Home</MenuItem>
          <MenuItem to='/features'>Features </MenuItem>
          <MenuItem to='/pricing'>Pricing </MenuItem>
          <MenuItem to='/contributors'>Contributors </MenuItem>
          <MenuItem to='/blog'>Blog </MenuItem>
          <MenuItem to='/training'>Training </MenuItem>
          <MenuItem noNav>
            <Button
              size='sm'
              variant='outline'
                rounded='md'
                color={['white', 'white', 'white', 'white']}
                onClick={onOpen}
                _hover={SignInButtonHoverStyles}
              >
              Sign In <Icon as={BsPeopleCircle} w='1.2rem' h='1.2rem' ml='5px'  />
            </Button>
          </MenuItem>
          <MenuItem to='/signup' isLast>
            <Button
              size='sm'
              rounded='md'
              color={['white', 'white', 'white', 'white']}
              bg='#64acff'
              _hover={CreateAccountButtonHoverStyles}
            >
              Create Account
            </Button>
          </MenuItem>
        </MenuFlexContainer>
      </Box>
      <Modal isOpen={isOpen} onClose={onClose} isCentered size={modalContent === ModalViews.CAPTCHA_VIEW ? 'xl' : 'sm'} >
        <ModalOverlay />
        <StyledModalContent>
          {(modalContent === ModalViews.SIGNIN_VIEW) && <SignupModalContent onNavigation={setModalContent} />}
          {(modalContent === ModalViews.CONFIRM_VIEW) && <ConfirmModalContent onNavigation={setModalContentOnNavigation} />}
          {(modalContent === ModalViews.CAPTCHA_VIEW) && <CaptchaModalContent isOpen={isOpen} handleClose={onClose} getAnswerData={getAnswerData} successMessage={CaptchaSuccess} />}
        </StyledModalContent>
      </Modal>
    </Flex>
  )
}
 
export default Header