import { useState, useCallback, SetStateAction, Dispatch, useEffect, useContext, forwardRef, useMemo } from 'react'
import NextLink from 'next/link'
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
  Menu,
  MenuButton,
  MenuItem,
  MenuGroup,
  MenuDivider,
  MenuList,
  Divider,
} from '@chakra-ui/react'
import { ChevronRightIcon, CloseIcon, HamburgerIcon } from '@chakra-ui/icons'
import { BsPeopleCircle, BsBuilding } from 'react-icons/bs'
import { IoLogOutOutline, IoPersonOutline } from 'react-icons/io5'
import { VscOrganization } from 'react-icons/vsc'
import styled from '@emotion/styled'
import Logo from './Logo'
import { unselectable } from 'styles/util'
import LogInModalContent from './modal/LogInContent'
import { ModalViews } from 'constants/singInModal'
import { CaptchaModalContent } from './modal/CaptchaContent'
import { CaptchaSuccess as ConfirmCaptchaSuccess } from './success/confirm/CaptchaSuccess'
import { CaptchaSuccess as ResetCaptchaSuccess } from './success/reset/CaptchaSuccess'
import { CaptchaSuccess as TeamReminderCaptchaSuccess } from './success/team/CaptchaSuccess'
import { UserContext } from 'contexts/UserProvider'
import { logout } from 'lib/services/sessionClientService'
import { statusMap } from 'lib/services/sessionResponseHelper'
import ForgotModalContent from './modal/ForgotContent'
import { normalize } from 'lib/normalizeString'
import { useRouter } from 'next/router'
import { HeaderContext } from 'contexts/HeaderProvider'
import { MobileContext } from 'contexts/MobileProvider'
import { NavigationContext } from 'contexts/NavigationProvider'
import { BackgroundContext } from 'contexts/BackgroundProvider'
import { HiOutlineLogin } from 'react-icons/hi'
import { FiUserPlus } from 'react-icons/fi'
import { RiShoppingCartLine } from 'react-icons/ri'

const getSuccessMessage = action => {
  switch (action) {
    case 'CONFIRM_RESEND': {
      return ConfirmCaptchaSuccess
    }
    case 'FORGOT_PASSWORD': {
      return ResetCaptchaSuccess
    }
    case 'FORGOT_TEAM': {
      return TeamReminderCaptchaSuccess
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
      display='block'
      onClick={onClick}
      fontSize={menuTextFontSizes}
      {...rest}
    >{noNav ? children : <Link href={to} as={NextLink} passHref>{children}</Link>}
    </Text>
  )
}

const FilteringSimpleMenuItem = ({ skipStyle, ...restProps }: {skipStyle?: boolean, [key: string] : any}) => <SimpleMenuItem {...restProps} />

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
  bg: 'blue.300',
  borderColor: 'blue.300',
  transition: 'none'
}

type ModalViewValues = keyof typeof ModalViews

const MenuWithoutSession = ({onOpen, isMobile, atTop, showMenu, bookView}) => (
  <>
    {isMobile && (<>
      <Flex fontSize='0.9rem' align='center' mb='1' wrap='wrap' color='#adb7bb'>
        PAGES
      </Flex>
      <Divider mb='4' borderColor='#adb7bb' opacity='1'/>
    </>)}
    <HeaderMenuItem to='/'><Text as='a'>{isMobile && <ChevronRightIcon />}Home</Text></HeaderMenuItem>
    <HeaderMenuItem to='/book'><Text as='a'>{isMobile && <ChevronRightIcon />}Book</Text></HeaderMenuItem>
    <HeaderMenuItem to='/features'><Text as='a'>{isMobile && <ChevronRightIcon />}Features</Text></HeaderMenuItem>
    <HeaderMenuItem to='/blog'><Text as='a'>{isMobile && <ChevronRightIcon />}Blog</Text></HeaderMenuItem>
    {!isMobile && (<>
      <HeaderMenuItem noNav>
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
          Log In <Icon as={BsPeopleCircle} w={isMobile ? '1.4rem' : '1.2rem'} h={isMobile ? '1.4rem' : '1.2rem'} ml='5px' />
        </Button>
      </HeaderMenuItem>
      <HeaderMenuItem to='/signup' isLast>
        <Button
          fontSize={menuTextFontSizes}
          size={isMobile ? 'md' : 'sm'}
          rounded='md'
          fontWeight='400'
          color='white'
          colorScheme='blue'
        >
          Sign Up
        </Button>
      </HeaderMenuItem>
    </>)}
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
    <HeaderMenuItem to='/'><Text as='a'>{isMobile && <ChevronRightIcon />}Home</Text></HeaderMenuItem>
    <HeaderMenuItem to='/book'><Text as='a'>{isMobile && <ChevronRightIcon />}Book</Text></HeaderMenuItem>
    <HeaderMenuItem to='/blog'><Text as='a'>{isMobile && <ChevronRightIcon />}Blog</Text></HeaderMenuItem>
    {!user.isOrgAdmin && <HeaderMenuItem to='https://discord.com/channels/720263958262710332' skipStyle>
      <Text pos='relative' as='a' target='_blank'>
        {isMobile && <ChevronRightIcon pos='absolute' top='0' />}
        <Text
          ml={isMobile ? '12px' : null}
          bg={`url(/discord${isMobile || atTop || bookView || (isOnStickyPage && user.loggedIn) ? '' : '-dark'}.svg) 50% no-repeat`}
          w='99px'
          h='27px'
          backgroundSize='88px 27px'
          display='inline-block'
          color='white'
          pos='relative'
          top='5px'
        ></Text>
      </Text>
    </HeaderMenuItem>}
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
           <Icon as={BsPeopleCircle} w='1.2rem' h='1.2rem' mr='5px' /> {user.userName || 'Hi!'}
        </MenuButton>
        <MenuList color='black'>
          <MenuGroup title="Account">
            <MenuItem as='div' pos='relative'><Icon as={IoPersonOutline} w='1.2rem' h='1.2rem' mr='5px' /><StyledSimpleMenuItem to='/account'> My Profile</StyledSimpleMenuItem></MenuItem>
            {user.isOrgAdmin ? (
              <MenuItem as='div' pos='relative'><Icon as={BsBuilding} w='1.2rem' h='1.2rem' mr='5px' pos='relative' left='-2px' /><StyledSimpleMenuItem to='/manage'> Organization</StyledSimpleMenuItem></MenuItem>
            ) : null}
              {!user.isOrgAdmin && user.isTeamAdmin ? (
              <MenuItem as='div' pos='relative'><Icon as={VscOrganization} w='1.2rem' h='1.2rem' mr='5px' pos='relative' left='-2px' /><StyledSimpleMenuItem to='/manage'> Team</StyledSimpleMenuItem></MenuItem>
            ) : null}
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

const Header = (props) => {
  const { background, padding, fontStyles, bookView, atTop } = props
  const { user, loggedOut } = useContext(UserContext)
  const [ loginParams, setLoginParams ] = useState(null)
  const [ showMenu, setShowMenu ] = useState(false)
  const [ email, setEmail ] = useState('')
  const [ action, setAction ] = useState('')
  const [ team, setTeam ] = useState('')
  const [ org, setOrg ] = useState('')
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
  
  const toggleMenu = useCallback(() => {
    if (isMobile) {
      document.documentElement.style.setProperty('--body-overflow', showMenu ? 'auto' : 'hidden')
      document.documentElement.style.setProperty('--root-z', showMenu ? '0' : '2')
      setShowMenu(!showMenu) 
    }
  }, [showMenu, isMobile])

  useEffect(() => {
    const { action, u, o, t } = router.query
    if (action) {
      setLoginParams({ action, u, o, t })
      onOpen()
    }
  }, [router.query])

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
      loggedOut()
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
      setTeam('')
      setOrg('')
      setAction('')
      setEmail('')
    }
  }, [modalContent])

  const setModalContentOnNavigation = useCallback((view: ModalViewValues, email?: string, team?: string, org?: string, action?: string) => {
    if (email) {
      setEmail(email)
    }
    if (action) {
      setAction(action)
    }
    if (team) {
      setTeam(team)
    }
    if (org) {
      setOrg(org)
    }
    setModalContent(view)
  }, [])

  const getCaptchaData = useCallback(() => {
    const data = { action, email }
    if (action !== 'FORGOT_TEAM') {
      data['teamHandler'] = normalize(team)
      data['orgHandler'] = normalize(org)
    }
    return data
  }, [email, action, team])

  const menuState = useMemo(() => {
    return getMenuState({isMobile, showMenu, padding, atTop, isMedium, bookView, background, isOnStickyPage, bgView, user})
  }, [isMobile, showMenu, padding, atTop, isMedium, bookView, background, isOnStickyPage, bgView, user])

  const onMobileLogin = useCallback(() => {
    toggleMenu()
    onOpen()
  }, [onOpen, toggleMenu])
 
  return (
    <FilteringFlex
      as='nav'
      direction={isMobile ? 'column' : 'row'}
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
      top='inherit'
      bottom={showMenu ? '0' : null}
      maxW='100vw'
      maxH={!showMenu ? '91px' : null}
      minH='60px'
      transition={getTransition(isNavigating, isMobile)}
      backdropFilter={bgView === 'blogPost' ? 'blur(6px)' : null}
      boxShadow={bookView ? null : '0 5px 10px rgba(0,0,0,0.12)'}
    >
      <Flex align='center' justify='space-between' w={isMobile ? '100%' : null}>
        <Logo
          fontSize={isMobile ? '1.1rem' : null}
          logoSize={menuState.ls}
          showMenu={showMenu}
          bookView={bookView}
        />
        {isMobile && !user.loggedIn && bgView === 'index' && !atTop && !showMenu && <Flex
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
            <Link>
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
            {user.userName
              ? <Text maxW='200px' whiteSpace='nowrap' overflow='hidden' textOverflow='ellipsis'>Logged in as: {user.userName}</Text>
              : <Link as={NextLink} href='/account'>{"Hey, what's your name? 🤔"}</Link>
            }
          </Flex>
          <Divider mb='4' borderColor='#adb7bb' opacity='1'/>
          <NextLink href='/account' passHref>
            <Link display='flex' justifyContent='flex-start' mb='4' alignItems='center' onClick={toggleMenu}>
              <Icon as={IoPersonOutline} w='1.2rem' h='1.2rem' mr='5px' /> Profile
            </Link>
          </NextLink>
          {user.isOrgAdmin ? (
            <NextLink href='/manage' passHref>
              <Link display='flex' justifyContent='flex-start' mb='4' alignItems='center' onClick={toggleMenu}>
                <Icon as={BsBuilding} w='1.2rem' h='1.2rem' mr='5px' pos='relative' left='-2px' /> Organization
              </Link>
            </NextLink>)
            : null
          }
          {!user.isOrgAdmin && user.isTeamAdmin ? (
            <NextLink href='/manage' passHref>
              <Link display='flex' justifyContent='flex-start' mb='4' alignItems='center' onClick={toggleMenu}>
                <Icon as={VscOrganization} w='1.2rem' h='1.2rem' mr='5px' pos='relative' left='-2px' /> Team
              </Link>
            </NextLink>)
            : null
          }
          <Flex as='button' justifyContent='flex-start' alignItems='center' onClick={onLogout}>
            <Icon as={IoLogOutOutline} w='1.2rem' h='1.2rem' mr='5px' /> Log out
          </Flex>
        </Flex>
      )}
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
            ? <MenuWithoutSession onOpen={onOpen} isMobile={isMobile} atTop={atTop} showMenu={showMenu} bookView={bookView}/>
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
            <Link display='flex' justifyContent='flex-start' alignItems='center' onClick={toggleMenu} border='1px solid' borderColor='blue.500' bg='blue.500' borderRadius='4px' p='2px 10px' w='115px'>
              <Icon as={FiUserPlus} w='1.2rem' h='1.2rem' mr='5px' /> Sign up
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
              <Text as='a' fontStyle='italic'>{isMobile && <ChevronRightIcon />}FAQ</Text>
            </Link>
          </NextLink>
          <NextLink href='/support' passHref>
            <Link display='flex' justifyContent='flex-start' alignItems='center' onClick={toggleMenu}>
              <Text as='a' fontStyle='italic'>{isMobile && <ChevronRightIcon />}Support</Text>
            </Link>
          </NextLink>
        </Flex>
      )}
      {/* @ts-ignore */}
      <Modal isOpen={isOpen} onClose={onClose} isCentered size={modalContent === ModalViews.CAPTCHA_VIEW ? 'xl' : 'sm'} preserveScrollBarGap='false'>
        <ModalOverlay />
        <StyledModalContent w={modalWidths}>
          {(modalContent === ModalViews.SIGNIN_VIEW) && <LogInModalContent onNavigation={setModalContent} onModalClose={onModalClose} loginParams={loginParams}/>}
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