import {
  useDisclosure
} from '@chakra-ui/hooks'
import { ChevronRightIcon, CloseIcon, HamburgerIcon } from '@chakra-ui/icons'
import {
  Box, Button, Divider, Flex, Icon, Link, Menu, MenuButton, MenuDivider, MenuGroup, MenuItem, MenuList, Modal, ModalContent, ModalOverlay, Text
} from '@chakra-ui/react'
import styled from '@emotion/styled'
import { ModalViews } from 'constants/singInModal'
import { BackgroundContext } from 'contexts/BackgroundProvider'
import { HeaderContext } from 'contexts/HeaderProvider'
import { MobileContext } from 'contexts/MobileProvider'
import { NavigationContext } from 'contexts/NavigationProvider'
import { UserContext } from 'contexts/UserProvider'
import { logout } from 'lib/services/sessionClientService'
import { statusMap } from 'lib/services/sessionResponseHelper'
import NextLink from 'next/link'
import { useRouter } from 'next/router'
import { Dispatch, forwardRef, SetStateAction, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { BsPersonCircle } from 'react-icons/bs'
import { HiOutlineLogin } from 'react-icons/hi'
import { IoLogOutOutline, IoPersonOutline } from 'react-icons/io5'
import { RiShoppingCartLine } from 'react-icons/ri'
import { unselectable } from 'styles/util'
import Logo from './Logo'
import { CaptchaModalContent } from './modal/CaptchaContent'
import ForgotModalContent from './modal/ForgotContent'
import LogInModalContent from './modal/LogInContent'
import { CaptchaSuccess as ReminderCaptchaSuccess } from './success/reminder/CaptchaSuccess'

const getSuccessMessage = action => {
  switch (action) {
    case 'RESET': {
      return ReminderCaptchaSuccess
    }
  }
}

const menuTextFontSizes = ['1.05rem', '1.05rem', '1rem']

const SimpleMenuItem = (props) => {
  const { children, isLast, to = '/', icon, noNav, ...rest } = props
  const { context } = useContext(HeaderContext)
  const { onClick } = context
  const mbs = useMemo(() => ({ base: isLast ? 0 : 4, sm: isLast ? 0 : 4, md: 0 }), [isLast])
  const mrs = useMemo(() => ({ base: 0, sm: 0, md: isLast ? 0 : 4 }), [isLast])

  return (
    <Text
      mb={mbs}  
      mr={mrs}
      as='div'
      onClick={onClick}
      fontSize={menuTextFontSizes}
      _hover={{cursor: 'pointer'}}
      {...rest}
    >{noNav ? children : <NextLink href={to} passHref>{children}</NextLink>}
    </Text>
  )
}

const StyledSimpleMenuItem = styled(SimpleMenuItem)`
  a {
    position: absolute;
    width: 100%;
    height: 100%;
    left: 0;
    top: 0;
    padding: 3px 0 0 38px;
  }
`

const FilteringSimpleMenuItem = ({ skipStyle, ...restProps }: {skipStyle?: boolean, [key: string] : any}) => <SimpleMenuItem {...restProps} />

const HeaderMenuItem = styled(FilteringSimpleMenuItem)`
  ${({ skipStyle }) => {
    if (!skipStyle) {
      return `
        a:focus {
          outline: none;
        }
        a:after {
          display:block;
          content: '';
          border-bottom: solid 3px #64acff;  
          transform: scaleX(0);  
          transition: transform 250ms ease-in-out;
        }
        a:hover:after, a:focus:after { transform: scaleX(1); }
      `
    }
  }}

  @media screen and (min-width: 48em) {
    margin-right: var(--chakra-space-6);
  }

  @media screen and (min-width: 62em) {
    margin-right: var(--chakra-space-7);
  }

  @media screen and (min-width: 80em) {
    margin-right: var(--chakra-space-8);
  }
`

const FilteringFlex = forwardRef(({ fontStyles, ...restProps }: any, ref) => <Flex ref={ref} {...restProps} />)

const MenuFlexContainer = styled(FilteringFlex)`
  > * {
    ${unselectable}
  }

  ${({ fontStyles }) => fontStyles}
`

const StyledModalContent = styled(ModalContent)`
  background-color: #EEE;
`

const modalWidths = ['95%']

const SignInButtonHoverStyles = {
  bg: 'blue.600',
  borderColor: 'blue.600',
  transition: 'none'
}

const SignInButtonScrolledHoverStyles = {
  bg: 'blue.500',
  borderColor: 'blue.500',
  color: 'white',
  transition: 'none'
}

type ModalViewValues = keyof typeof ModalViews

const MenuWithoutSession = ({ isMobile, atTop, bookView, showMenu, onOpen, isCheckBookPath }) => (
  <>
    {isMobile && (<>
      <Flex fontSize='0.9rem' align='center' mb='1' wrap='wrap' color='#adb7bb'>
        PAGES
      </Flex>
      <Divider mb='4' borderColor='#adb7bb' opacity='1'/>
    </>)}
    <HeaderMenuItem to='/'><Text as='span'>{isMobile && <ChevronRightIcon />}Home</Text></HeaderMenuItem>
    <HeaderMenuItem to='/book'><Text as='span'>{isMobile && <ChevronRightIcon />}Book</Text></HeaderMenuItem>
    <HeaderMenuItem to='/pricing'><Text as='span'>{isMobile && <ChevronRightIcon />}Pricing</Text></HeaderMenuItem>
    {/* <HeaderMenuItem to='/blog'><Text as='span'>{isMobile && <ChevronRightIcon />}Blog</Text></HeaderMenuItem> */}
    <HeaderMenuItem to='https://discord.gg/UmX5bUbB2Q' target='_blank' skipStyle>
      <Text pos='relative' as='span'>
        {isMobile && <ChevronRightIcon pos='absolute' top='0' />}
        <Text
          ml={isMobile ? '12px' : null}
          bg={`url(/img/discord${isMobile || atTop || bookView ? '' : '-dark'}.svg) 50% no-repeat`}
          w='99px'
          h='27px'
          backgroundSize='88px 27px'
          display='inline-block'
          color='white'
          pos='relative'
          top='5px'
        ></Text>
      </Text>
    </HeaderMenuItem>
    
    {!isMobile && !bookView && (<>
      <HeaderMenuItem skipStyle noNav>
        <Button
          fontSize={menuTextFontSizes}
          size={isMobile ? 'md' : 'sm'}
          variant='outline'
          rounded='md'
          fontWeight='400'
          color={bookView ? 'white' : (isMobile && showMenu) ? 'white' : !atTop ? 'rgb(55, 65, 81)' : 'white'}
          borderColor={bookView ? 'white' : (isMobile && showMenu) ? 'white' : !atTop ? 'rgb(55, 65, 81)' : 'white'}
          onClick={onOpen}
          _hover={atTop ? SignInButtonHoverStyles : SignInButtonScrolledHoverStyles}
          _active={atTop ? SignInButtonHoverStyles : SignInButtonScrolledHoverStyles}
          transition='none'
        >
          Log In <Icon as={BsPersonCircle} w={isMobile ? '1.4rem' : '1.2rem'} h={isMobile ? '1.4rem' : '1.2rem'} ml='5px' />
        </Button>
      </HeaderMenuItem>
      <HeaderMenuItem to={isCheckBookPath ? '/' : '/signup'} skipStyle isLast>
        <Button
          fontSize={menuTextFontSizes}
          size={isMobile ? 'md' : 'sm'}
          rounded='md'
          fontWeight='400'
          color='white'
          colorScheme='blue'
          bg='rgb(86, 134, 255)'
        >
          {isCheckBookPath ? 'Check the book' : 'Buy the book'}
        </Button>
      </HeaderMenuItem>
    </>)}
    {!isMobile && <HeaderMenuItem noNav skipStyle>
      <Menu placement='bottom-start'>
        <MenuList color='black'>
          <MenuGroup title="Help">
            <MenuItem fontStyle='italic'>Support</MenuItem>
            <MenuItem fontStyle='italic'>FAQ</MenuItem>
          </MenuGroup>
        </MenuList>
      </Menu>
    </HeaderMenuItem>}
  </>
)

const MenuWithSession = ({onLogout, user, isMobile, atTop, showMenu, bookView, isOnStickyPage }) => (
  <>
    {isMobile && (<>
      <Flex fontSize='0.9rem' align='center' mb='1' wrap='wrap' color='#adb7bb'>
        PAGES
      </Flex>
      <Divider mb='4' borderColor='#adb7bb' opacity='1'/>
    </>)}
    <HeaderMenuItem to='/home'><Text as='span'>{isMobile && <ChevronRightIcon />}Home</Text></HeaderMenuItem>
    <HeaderMenuItem to='/book'><Text as='span'>{isMobile && <ChevronRightIcon />}Book</Text></HeaderMenuItem>
    {/* <HeaderMenuItem to='/blog'><Text as='span'>{isMobile && <ChevronRightIcon />}Blog</Text></HeaderMenuItem> */}
    <HeaderMenuItem to='https://discord.gg/UmX5bUbB2Q' target='_blank' skipStyle>
      <Text pos='relative' as='span'>
        {isMobile && <ChevronRightIcon pos='absolute' top='0' />}
        <Text
          ml={isMobile ? '12px' : null}
          bg={`url(/img/discord${isMobile || atTop || bookView ? '' : '-dark'}.svg) 50% no-repeat`}
          w='99px'
          h='27px'
          backgroundSize='88px 27px'
          display='inline-block'
          color='white'
          pos='relative'
          top='5px'
        ></Text>
      </Text>
    </HeaderMenuItem>
    {!isMobile && <HeaderMenuItem noNav skipStyle>
      <Menu placement='bottom-start'>
        <MenuButton
          as={Button}
          fontSize={menuTextFontSizes}
          fontWeight='500'
          size={isMobile ? 'md' : 'sm'}
          variant='outline'
          rounded='md'
          color={bookView ? 'white' : (isMobile && showMenu) ? 'white' : isOnStickyPage && user.loggedIn ? 'white' : !atTop ? 'black' : 'white'}
          borderColor={bookView ? 'white' : (isMobile && showMenu) ? 'white' : isOnStickyPage && user.loggedIn ? 'white' : !atTop ? 'black' : 'white'}
          _hover={atTop ? SignInButtonHoverStyles : SignInButtonScrolledHoverStyles}
          _active={atTop ? SignInButtonHoverStyles : SignInButtonScrolledHoverStyles}
          transition='none'
        >
          <Icon as={BsPersonCircle} w='1.2rem' h='1.2rem' mr='5px' />
          User
        </MenuButton>
        <MenuList color='black'>
          <MenuGroup title="Account">
            <MenuItem as='div' pos='relative'><Icon as={IoPersonOutline} w='1.2rem' h='1.2rem' mr='5px' /><StyledSimpleMenuItem to='/account'> My Profile</StyledSimpleMenuItem></MenuItem>
            <MenuItem onClick={onLogout}><Icon as={IoLogOutOutline} w='1.2rem' h='1.2rem' mr='5px' /> Sign Out</MenuItem>
          </MenuGroup>
          <MenuDivider />
          <MenuGroup title="Help">
            <MenuItem fontStyle='italic'>Support</MenuItem>
            <MenuItem fontStyle='italic'>FAQ</MenuItem>
          </MenuGroup>
        </MenuList>
      </Menu>
    </HeaderMenuItem>}
  </>
)

const alignHeaders = ['flex-start', 'flex-start', 'center' ]
const justifyHeaders = ['flex-start', 'flex-start', 'center', 'space-between']
const menuToggleDisplays = { base: 'block', md: 'none' }
const menuContainerFlexBasis = { base: '0', md: 'auto' }
const menuFlexContainerJustifys = ['flex-start', 'flex-start', 'flex-end', 'flex-end']
const menuFlexContainerDirections = ['column', 'column', 'row', 'row']
const menuFlexContainerPaddingTs = [4, 4, 0, 0]
const menuFlexContainerAlign = { base: 'flex-start', md: 'center' }

const beforeNavMobileBgCover = {
  content: '""',
  display: 'block',
  width: '100%',
  height: '100px',
  position: 'absolute',
  left: 0,
  top: '-90px',
  backgroundColor: 'black !important',
  zIndex: 9999
}

const afterNavMobileBgCover = {
  content: '""',
  display: 'block',
  width: '100%',
  height: '100px',
  position: 'absolute',
  left: 0,
  bottom: '-90px',
  backgroundColor: 'black !important',
  zIndex: 9999
}

const innerW = { base: '100%', md: 'auto'}

const Header = (props) => {
  const { background, padding, fontStyles, bookView, atTop } = props
  const { user, setLoggedOut } = useContext(UserContext)
  const [showMenu, setShowMenu] = useState(false)
    const [ email, setEmail ] = useState('')
  const [ action, setAction ] = useState('')
  const [ modalContent, setModalContent ] : [ModalViewValues, Dispatch<SetStateAction<ModalViewValues>>] = useState(ModalViews.SIGNIN_VIEW as ModalViewValues)
  const { isOpen, onOpen, onClose } = useDisclosure()
  const router = useRouter()
  const { isMobile, isMedium } = useContext(MobileContext)
  const { isNavigating, setIsNavigating } = useContext(NavigationContext)
  const { storeContext } = useContext(HeaderContext)
  const { bgView } = useContext(BackgroundContext)
  const menuContainerDispalys = useMemo(() => ({ base: showMenu ? 'block' : 'none', md: 'block' }), [showMenu])
  
  const isOnStickyPage = useMemo(() => {
    return router.pathname === '/'
  }, [router.pathname])

  const isCheckBookPath = useMemo(() => {
    return router.pathname.startsWith('/blog') || router.pathname.startsWith('/code-to-money-roadmap')
  }, [router.pathname])
  
  const toggleMenu = useCallback(() => {
    if (isMobile) {
      document.documentElement.style.setProperty('--body-overflow', showMenu ? 'auto' : 'hidden')
      document.documentElement.style.setProperty('--root-z', showMenu ? '0' : '2')
      setShowMenu(!showMenu) 
    }
  }, [showMenu, isMobile])

  useEffect(() => {
    storeContext({ onClick: toggleMenu })
  }, [toggleMenu])

  useEffect(() => {
    const handleRouteChangeComplete = () => {
      setTimeout(() => {
        setIsNavigating(false)
      }, 600) // the duration of the animation
    }
    router.events.on('routeChangeComplete', handleRouteChangeComplete)

    const handleRouteChangeStart = () => {
      setIsNavigating(true)
    }
    router.events.on('routeChangeStart', handleRouteChangeStart)

    return () => {
      router.events.off('routeChangeComplete', handleRouteChangeComplete)
      router.events.off('routeChangeStart', handleRouteChangeStart)
    }
  }, [router])

  const onLogout = useCallback(async () => {
    const result = await logout()
    if (result.status === statusMap.LOGGEDOUT) {
      setLoggedOut()
    } else if (result.status === statusMap.ERROR) {
      // TODO show error toast
    }
  }, [])

  const onModalClose = useCallback(() => {
    setModalContent(ModalViews.SIGNIN_VIEW)
    onClose()
  }, [onClose])

  useEffect(() => {
    isOpen && setModalContent(ModalViews.SIGNIN_VIEW)
  }, [isOpen])

  useEffect(() => {
    if (modalContent !== 'CAPTCHA_VIEW') {
      setAction('')
      setEmail('')
    }
  }, [modalContent])

  const setModalContentOnNavigation = useCallback((view: ModalViewValues, email?: string, action?: string) => {
    if (email) {
      setEmail(email)
    }
    if (action) {
      setAction(action)
    }
    setModalContent(view)
  }, [])

  const getCaptchaData = useCallback(() => {
    const data = { action, email }
    return data
  }, [email, action])

  const menuState = useMemo(() => {
    return getMenuState({isMobile, showMenu, padding, atTop, isMedium, bookView, background, isOnStickyPage, bgView, user})
  }, [isMobile, showMenu, padding, atTop, isMedium, bookView, background, isOnStickyPage, bgView, user])

  const onMobileLogin = useCallback(() => {
    toggleMenu()
    onOpen()
  }, [onOpen, toggleMenu])

  const PageList = useMemo(() => {
    return isMobile
      ? ({ children }) => <Flex direction='column' w='100%' h='60vh' overflow='scroll' display={!showMenu ? 'none' : null}>{children}</Flex>
      : ({ children }) => <div>{children}</div>
  }, [isMobile, showMenu])
 
  return (
    <FilteringFlex
      as='nav'
      direction='row'
      align={alignHeaders}
      justify={justifyHeaders}
      wrap='wrap'
      w='100%'
      h={menuState.h}
      p={menuState.p}
      bg={null}
      backgroundColor={menuState.bgc}
      color={menuState.c}
      zIndex='100'
      pos='fixed'
      top='initial'
      bottom={showMenu ? '0' : null}
      maxW='100vw'
      maxH={!showMenu ? '91px' : null}
      minH='60px'
      transition={getTransition(isNavigating, isMobile)}
      backdropFilter={bgView === 'blogPost' ? 'blur(6px)' : null}
      boxShadow={bookView ? null : '0 5px 10px rgba(0,0,0,0.12)'}
      _before={isMobile && showMenu ? beforeNavMobileBgCover : null}
      _after={isMobile && showMenu ? afterNavMobileBgCover : null}
    >
      <Flex align='center' justify='space-between' w={innerW}>
        <Logo
          fontSize={isMobile ? '1.1rem' : null}
          logoSize={menuState.ls}
          showMenu={showMenu}
          bookView={bookView}
        />
        {isMobile && !user.loggedIn && isOnStickyPage && !atTop && !showMenu && <Flex
          borderRadius='50%'
          h='30px'
          w='30px'
          bg='blue.500'
          align='center'
          justify='center'
          pos='relative'
          top='2px'
        >
          <NextLink href='/signup' passHref>
            <Link display='flex'>
              <Icon as={RiShoppingCartLine} color='white' fontSize='1.1rem' />
            </Link>
          </NextLink>
        </Flex>}
        <Box display={menuToggleDisplays} onClick={toggleMenu} color={menuState.mc}>
          {showMenu ? <CloseIcon w={6} h={6} /> : <HamburgerIcon w={6} h={6} />}
        </Box>
      </Flex>
      {isMobile && user.loggedIn && showMenu && (
        <Flex
          w='100%'
          fontSize='1.05rem'
          mb={{ base: 4, md: 0 }}
          mt='25px'
          borderRadius='3px'
          justify='flex-end'
          align='flex-start'
          direction='column'
          color='white'
        >
          <Flex fontSize='0.9rem' align='center' mb='1' wrap='wrap' color='#adb7bb' justify='space-between' w='100%'>
            <Text>ACCOUNT</Text>
            <Text maxW='200px' whiteSpace='nowrap' overflow='hidden' textOverflow='ellipsis'>Logged in</Text>
          </Flex>
          <Divider mb='4' borderColor='#adb7bb' opacity='1'/>
          <NextLink href='/account' passHref>
            <Link display='flex' justifyContent='flex-start' mb='4' alignItems='center' onClick={toggleMenu}>
              <Icon as={IoPersonOutline} w='1.2rem' h='1.2rem' mr='5px' /> Profile
            </Link>
          </NextLink>
          <Flex as='button' justifyContent='flex-start' alignItems='center' onClick={onLogout}>
            <Icon as={IoLogOutOutline} w='1.2rem' h='1.2rem' mr='5px' /> Log out
          </Flex>
        </Flex>
      )}
      <PageList>
        <>
          <Box display={menuContainerDispalys} flexBasis={menuContainerFlexBasis} w={isMobile && showMenu ? '100%' : null}>
            <MenuFlexContainer
              align={menuFlexContainerAlign}
              justify={menuFlexContainerJustifys}
              direction={menuFlexContainerDirections}
              pt={menuFlexContainerPaddingTs}
              fontStyles={!isMobile ? fontStyles : null} //custom stuff used in the styled component
              fontFamily='Rubik, Helvetica Neue, Helvetica, Arial, sans-serif;'
              fontWeight='400'
            >
              {!user.loggedIn
                ? <MenuWithoutSession onOpen={onOpen} isMobile={isMobile} atTop={atTop} showMenu={showMenu} bookView={bookView} isCheckBookPath={isCheckBookPath}/>
                : <MenuWithSession onLogout={onLogout} user={user} isMobile={isMobile} atTop={atTop} showMenu={showMenu} bookView={bookView} isOnStickyPage={isOnStickyPage}/>
              }
            </MenuFlexContainer>
          </Box>
          {isMobile && !user.loggedIn && showMenu && (
            <Flex
              w='100%'
              fontSize='1.05rem'
              mb={{ base: 4, md: 0 }}
              mt='25px'
              borderRadius='3px'
              justify='flex-end'
              align='flex-start'
              direction='column'
              color='white'
            >
              <Flex fontSize='0.9rem' align='center' mb='1' wrap='wrap' color='#adb7bb' justify='space-between' w='100%'>
                <Text>ACTIONS</Text>
              </Flex>
              <Divider mb='4' borderColor='#adb7bb' opacity='1'/>
              <Flex as='button' justifyContent='flex-start' alignItems='center' onClick={onMobileLogin} border='1px solid white' borderRadius='4px' p='2px 10px' w='115px'  mb='4' >
                <Icon as={HiOutlineLogin} w='1.2rem' h='1.2rem' mr='5px' /> Log in
              </Flex>
              <NextLink href='/signup' passHref>
                <Link display='flex' justifyContent='flex-start' alignItems='center' onClick={toggleMenu} border='1px solid' borderColor='rgb(86, 134, 255)' bg='rgb(86, 134, 255)' borderRadius='4px' p='2px 10px' w='150px'>
                  <Icon as={RiShoppingCartLine} w='1.2rem' h='1.2rem' mr='5px' /> Buy the book
                </Link>
              </NextLink>
            </Flex>
          )}
          {isMobile && user.loggedIn && showMenu && (
            <Flex
              w='100%'
              fontSize='1.05rem'
              mb={{ base: 4, md: 0 }}
              mt='25px'
              borderRadius='3px'
              justify='flex-end'
              align='flex-start'
              direction='column'
              color='white'
            >
              <Flex fontSize='0.9rem' align='center' mb='1' wrap='wrap' color='#adb7bb' justify='space-between' w='100%'>
                <Text>HELP</Text>
              </Flex>
              <Divider mb='4' borderColor='#adb7bb' opacity='1'/>
              <NextLink href='/faq' passHref>
                <Link display='flex' justifyContent='flex-start' alignItems='center' onClick={toggleMenu} mb='4'>
                  <Text as='span' fontStyle='italic'>{isMobile && <ChevronRightIcon />}FAQ</Text>
                </Link>
              </NextLink>
              <NextLink href='/support' passHref>
                <Link display='flex' justifyContent='flex-start' alignItems='center' onClick={toggleMenu}>
                  <Text as='span' fontStyle='italic'>{isMobile && <ChevronRightIcon />}Support</Text>
                </Link>
              </NextLink>
            </Flex>
          )}
        </>
      </PageList>
      {/* @ts-ignore */}
      <Modal isOpen={isOpen} onClose={onClose} isCentered size={modalContent === ModalViews.CAPTCHA_VIEW ? 'xl' : 'sm'} preserveScrollBarGap='false'>
        <ModalOverlay />
        <StyledModalContent w={modalWidths}>
          {(modalContent === ModalViews.SIGNIN_VIEW) && <LogInModalContent onNavigation={setModalContent} onModalClose={onModalClose}/>}
          {(modalContent === ModalViews.FORGOT_VIEW) && <ForgotModalContent onNavigation={setModalContentOnNavigation} />}
          {(modalContent === ModalViews.CAPTCHA_VIEW) && <CaptchaModalContent isOpen={isOpen} handleClose={onClose} getCaptchaData={getCaptchaData} successMessage={getSuccessMessage(action)} />}
        </StyledModalContent>
      </Modal>
    </FilteringFlex>
  )
}
 
export default Header

function getTransition(isNavigating, isMobile) {
  if (isNavigating || isMobile) {
    return null
  }

  return 'padding 0.6s ease-out'
}

function getMenuState({ isMobile, showMenu, padding, atTop, isMedium, bookView, background, isOnStickyPage, bgView, user }) {
  atTop = isMobile ? !isOnStickyPage ? false : atTop : atTop
  return {
    h: isMobile && showMenu ? '100%' : null,
    p: isOnStickyPage && user.loggedIn ? (isMedium ? 4 : 8) : showMenu ? 8 : padding || (atTop ? isMedium ? 4 : 8 : isMedium ? 1 : 4),
    bgc: isOnStickyPage && user.loggedIn ? 'black' : (showMenu ? 'black' : bookView ? background : atTop ? bgView === 'blogPost' && !isMobile ? '#0000008f' : background : bgView === 'blogPost' && !isMobile ? '#ffffffd4' : 'white') + ' !important',
    c: isOnStickyPage && user.loggedIn ? 'white' : bookView ? 'white' : (isMobile && showMenu) || atTop ? 'white' : 'rgb(55, 65, 81)',
    ls: isMobile && (isOnStickyPage && user.loggedIn) ? null : isMobile && !showMenu && atTop ? '33px' : null,
    mc: bookView ? 'white' : atTop || showMenu || (isMobile && isOnStickyPage && user.loggedIn) ? 'white' : 'rgb(55, 65, 81)'
  }
}