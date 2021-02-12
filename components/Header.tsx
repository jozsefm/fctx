import { useState, useCallback } from 'react'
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
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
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
  InputLeftElement
} from '@chakra-ui/react'
import { CheckIcon, CloseIcon, EmailIcon, HamburgerIcon, ViewIcon, ViewOffIcon } from '@chakra-ui/icons'
import styled from '@emotion/styled'
import Logo from './Logo'
import { BsPeopleCircle, BsAt, BsShieldLock } from 'react-icons/bs'
import { unselectable } from '../styles/util'

const modalCloseHoverStyles = { backgroundColor: '#CCC' }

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
 
const Header = (props) => {
  const [show, setShow] = useState(false)
  const toggleMenu = useCallback(() => setShow(!show), [show])

  const { isOpen, onOpen, onClose } = useDisclosure()
  const onModalClose = useCallback(() => {
    onClose()
  }, [onClose])
  const [isEmailValid, setIsEmailValid] = useState(true)
  const [isEmailValidated, setIsEmailValidated] = useState(false)
  const [isPasswordValid, setIsPasswordValid] = useState(true)
  const [isPasswordValidated, setIsPasswordValidated] = useState(false)
 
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
          <MenuItem noNav>
            <Button
              size='sm'
              variant='outline'
                rounded='md'
                color={['white', 'white', 'white', 'white']}
                onClick={onOpen}
                _hover={{
                  bg: [
                    'blue.100',
                    'blue.100',
                    'blue.600',
                    'blue.600',
                  ],
                  borderColor: 'transparent'
                }}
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
              _hover={{
                bg: [
                  'blue.100',
                  'blue.100',
                  'blue.600',
                  'blue.600',
                ],
              }}
            >
              Create Account
            </Button>
          </MenuItem>
        </MenuFlexContainer>
      </Box>
      <Modal isOpen={isOpen} onClose={onModalClose} isCentered size='sm'>
          <ModalOverlay />
          <StyledModalContent>
          <ModalHeader>
          <ModalCloseButton />
            <HStack justify='center' >
              <Image src='/favicon-small3.png' alt='The logo of full context development. A frame that represents the context sorrounding development.' width={32} height={32}/>
              <Text fontFamily='Inter'>Full Context Development</Text>
            </HStack>
          </ModalHeader>
            <ModalBody mt='-15px'>
            <Fade in={true} >
              <VStack justify='center'  mb='-5px'>
                <Heading as='h3' size='sm' >SIGN IN</Heading>
                <FormControl id="email" isRequired isInvalid={!isEmailValid}>
                  <InputGroup mt='10px'>
                    <InputLeftElement
                      pointerEvents="none"
                      children={<Icon as={BsAt} w='1.2rem' h='1.2rem' color='gray.400' />}
                    />
                    <Input
                      backgroundColor='white'
                      pr="4.5rem"
                      type='email'
                      placeholder="Email address"
                      color='black'
                      autoFocus
                      //borderColor='black'
                      required
                      // ref={emailRef}
                      // onBlur={setEmailValidity}
                      // _placeholder={inputPlaceholderStyles}
                    />
                  </InputGroup>
                  <FormErrorMessage>The email address is missing or invalid</FormErrorMessage>
                </FormControl>
                <FormControl id="password" isRequired isInvalid={!isPasswordValid}>
                  <InputGroup mt='10px' mb='10px'>
                    <InputLeftElement
                      pointerEvents="none"
                      children={<Icon as={BsShieldLock} w='1.2rem' h='1.2rem' color='gray.400' />}
                    />
                    <Input
                      backgroundColor='white'
                      colorScheme='white'
                      pr="5.8rem"
                      type={show ? "text" : "password"}
                      placeholder="Password"
                      color='black'
                      //borderColor='black'
                      //borderColor={isEmailValidated && isEmailValid ? '#31FF91' : 'white'}
                      required
                      //ref={passwordRef}
                      //onChange={setPasswordValidity}
                      //_placeholder={inputPlaceholderStyles}
                    />
                    <InputRightElement width={isPasswordValidated && isPasswordValid ? '5.4rem' : '4.5rem'}>
                      <Button
                        h="1.75rem"
                        size="sm"
                        // onClick={handleShowPasswordClick}
                        _hover={{ color: 'black' }}>
                        {show ? <ViewOffIcon w={5} h={5}/> : <ViewIcon w={5} h={5}/>}
                      </Button>
                      {isPasswordValidated && isPasswordValid && <CheckIcon color="#31FF91"  ml='5px'/>}
                    </InputRightElement>
                  </InputGroup>
                  <FormErrorMessage>The password is missing or invalid</FormErrorMessage>
                </FormControl>
                <Button
                  mb='5px'
                  size='sm'
                  fontSize='1.1rem'
                  w='100%'
                  h='40px'
                  rounded='md'
                  color={['white', 'white', 'white', 'white']}
                  bg='#64acff'
                  _hover={{
                    bg: [
                      'blue.100',
                      'blue.100',
                      'blue.600',
                      'blue.600',
                    ],
                  }}
                >
                  SEND
                </Button>
                <HStack justify='space-between' w='100%' p='0 5px'>
                  <Text fontSize={12} color='#6f6f6f;' fontWeight='bold'>Forgot password ➞</Text>
                  <Text fontSize={12} color='#6f6f6f;' fontWeight='bold'>Resend confirmation ➞</Text></HStack>
              </VStack>
            </Fade>
            </ModalBody>

          <ModalFooter>
              {/* <Button mr={3} onClick={onModalClose} variant="ghost" _hover={modalCloseHoverStyles}>
                Close
              </Button>
              <Button
                variant="solid"
                colorScheme="green"
                disabled={true}
                // onClick={onAnswerSend}
                // isLoading={answerState.status === statusMap.SUBMITTING}
                loadingText="Checking Answer">
                  Send Answer
                </Button> */}
            </ModalFooter>
          </StyledModalContent>
        </Modal>
    </Flex>
  )
}
 
export default Header