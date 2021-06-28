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
} from '@chakra-ui/react'
import { CloseIcon, HamburgerIcon } from '@chakra-ui/icons'
import { BsPeopleCircle, BsBuilding } from 'react-icons/bs'
import { IoLogOutOutline, IoPersonOutline } from 'react-icons/io5'
import { VscOrganization } from 'react-icons/vsc'
import styled from '@emotion/styled'
import Logo from './Logo'
import { unselectable } from '../styles/util'
import LogInModalContent from './modal/LogInContent'
import { ModalViews } from '../constants/singInModal'
import { CaptchaModalContent } from './modal/CaptchaContent'
import { CaptchaSuccess as ConfirmCaptchaSuccess } from './success/confirm/CaptchaSuccess'
import { CaptchaSuccess as ResetCaptchaSuccess } from './success/reset/CaptchaSuccess'
import { CaptchaSuccess as TeamReminderCaptchaSuccess } from './success/team/CaptchaSuccess'
import { UserContext } from '../contexts/UserProvider'
import { logout } from '../lib/services/sessionClientService'
import { statusMap } from '../lib/services/sessionResponseHelper'
import ForgotModalContent from './modal/ForgotContent'
import { normalize } from 'lib/normalizeString'
import { useRouter } from 'next/router'
import { HeaderProvider, HeaderContext } from 'contexts/HeaderProvider'
import { useScrollTracking } from 'hooks/useScrollTracking'
import { MobileContext } from 'contexts/MobileProvider'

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

const menuTextFontSizes = ['1.25rem', '1.25rem', '1rem']

const SimpleMenuItem = (props) => {
  const { children, isLast, to = '/', icon, noNav, ...rest } = props
  const { context } = useContext(HeaderContext)
  const { onClick } = context
  const mbs = useMemo(() => ({ base: isLast ? 0 : 8, sm: isLast ? 0 : 8, md: 0 }), [isLast])
  const mrs = useMemo(() => ({ base: 0, sm: 0, md: isLast ? 0 : 8 }), [isLast])

  return (
      <Text
        mb={mbs}
        mr={mrs}
        display='block'
        onClick={onClick}
        fontSize={menuTextFontSizes}
        {...rest}
    >{noNav ? children : <Link href={to} as={NextLink}>{children}</Link>}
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
  bg: '#64acff',
  borderColor: '#64acff',
  transition: 'none'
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

const MenuWithoutSession = ({onOpen, isMobile, atTop, showMenu, isNavigating}) => (
  <>
    <HeaderMenuItem to='/'>Home</HeaderMenuItem>
    <HeaderMenuItem to='/features'>Features</HeaderMenuItem>
    <HeaderMenuItem to='/pricing'>Pricing</HeaderMenuItem>
    <HeaderMenuItem to='/contributors'>Contributors</HeaderMenuItem>
    <HeaderMenuItem to='/blog'>Blog</HeaderMenuItem>
    <HeaderMenuItem noNav>
      <Button
        fontSize={menuTextFontSizes}
        size={isMobile ? 'md' : 'sm'}
        variant='outline'
        rounded='md'
        fontWeight='400'
        color={(isMobile && showMenu) ? 'white' : !atTop ? 'black' : 'white'}
        borderColor={(isMobile && showMenu) ? 'white' : !atTop ? 'black' : 'white'}
        onClick={onOpen}
        _hover={atTop ? SignInButtonHoverStyles : SignInButtonScrolledHoverStyles}
        _active={atTop ? SignInButtonHoverStyles : SignInButtonScrolledHoverStyles}
        transition={!isNavigating ? 'color 0.6s ease-out, border-color 0.6s ease-out' : null}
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
        bg='#64acff'
        _hover={CreateAccountButtonHoverStyles}
      >
        Sign Up
      </Button>
    </HeaderMenuItem>
  </>
)

const MenuWithSession = ({onLogout, user, isMobile, atTop, showMenu, isNavigating, noTransitions}) => (
  <>
    <HeaderMenuItem to='/'>Home</HeaderMenuItem>
    <HeaderMenuItem to='/training'>Training</HeaderMenuItem>
    <HeaderMenuItem to='/map'>Map</HeaderMenuItem>
    <HeaderMenuItem to='/contributors'>Contributors</HeaderMenuItem>
    <HeaderMenuItem to='/blog'>Blog</HeaderMenuItem>
    <HeaderMenuItem to='/blog'>Forum</HeaderMenuItem>
    <HeaderMenuItem noNav skipStyle>
      <Menu placement='bottom-start'>
        <MenuButton
          as={Button}
          fontSize={menuTextFontSizes}
          fontWeight='500'
          size={isMobile ? 'md' : 'sm'}
          variant='outline'
          rounded='md'
          color={noTransitions ? 'white' : (isMobile && showMenu) ? 'white' : !atTop ? 'black' : 'white'}
          borderColor={noTransitions ? 'white' : (isMobile && showMenu) ? 'white' : !atTop ? 'black' : 'white'}
          _hover={atTop ? SignInButtonHoverStyles : SignInButtonScrolledHoverStyles}
          _active={atTop ? SignInButtonHoverStyles : SignInButtonScrolledHoverStyles}
          transition={!isNavigating ? 'color 0.6s ease-out, border-color 0.6s ease-out' : null}
        >
           <Icon as={BsPeopleCircle} w='1.2rem' h='1.2rem' mr='5px' /> {user.userName || 'Hi!'}
        </MenuButton>
        <MenuList color='black'>
          <MenuGroup title="Profile">
            <MenuItem as='div' pos='relative'><Icon as={IoPersonOutline} w='1.2rem' h='1.2rem' mr='5px' /><StyledSimpleMenuItem to='/account'> My Account</StyledSimpleMenuItem></MenuItem>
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
    </HeaderMenuItem>
  </>
)

const alignHeaders = ['flex-start', 'flex-start', 'center' ]
const justifyHeaders = ['space-between', 'space-between', 'center', 'space-between']
const menuToggleDisplays = { base: 'block', md: 'none' }
const menuContainerFlexBasis = { base: '100%', md: 'auto' }
const menuFlexContainerJustifys = ['center', 'center', 'flex-end', 'flex-end']
const menuFlexContainerDirections = ['column', 'column', 'row', 'row']
const menuFlexContainerPaddingTs = [4, 4, 0, 0]

const HeaderWithProvider = (props) => <HeaderProvider>
  <Header {...props}/>
</HeaderProvider>

const Header = (props) => {
  const { background, padding, fontStyles, noTransitions, atTop } = props
  const { user, loggedOut } = useContext(UserContext)
  const [ loginParams, setLoginParams ] = useState(null)
  const [ isNavigating, setIsNavigating ] = useState(false)
  const [ showMenu, setShowMenu ] = useState(false)
  const [ email, setEmail ] = useState('')
  const [ action, setAction ] = useState('')
  const [ team, setTeam ] = useState('')
  const [ org, setOrg ] = useState('')
  const [ modalContent, setModalContent ] : [ModalViewValues, Dispatch<SetStateAction<ModalViewValues>>] = useState(ModalViews.SIGNIN_VIEW as ModalViewValues)
  const { isOpen, onOpen, onClose } = useDisclosure()
  const router = useRouter()
  const { isMobile, isMedium } = useContext(MobileContext)
  const { storeContext } = useContext(HeaderContext)
  const menuContainerDispalys = useMemo(() => ({ base: showMenu ? 'block' : 'none', md: 'block' }), [showMenu])
  const { isScrolling } = useScrollTracking()
  
  const isOnStickyPage = useMemo(() => {
    return router.pathname === '/'
  }, [router.pathname])
  
  const toggleMenu = useCallback(() => {
    if (isMobile) {
      document.documentElement.style.setProperty('--body-overflow', showMenu ? 'auto' : 'hidden');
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
    return getMenuState({isMobile, showMenu, padding, atTop, isMedium, noTransitions, background, isOnStickyPage})
  }, [isMobile, showMenu, padding, atTop, isMedium, noTransitions, background, isOnStickyPage])
 
  return (
    <FilteringFlex
      as='nav'
      align={alignHeaders}
      justify={justifyHeaders}
      wrap='wrap'
      w='100%'
      h={menuState.h}
      p={menuState.p}
      borderBottom={menuState.bb}
      bg={null}
      backgroundColor={menuState.bgc}
      color={menuState.c}
      zIndex='4'
      pos='fixed'
      top='inherit'
      bottom={showMenu ? '0' : null}
      maxW='100vw'
      maxH={!showMenu ? '91px' : null}
      transition={getTransition(isNavigating, isScrolling, isMobile)}
      {...props}
    >
      <Flex align='center' justify='space-between' w={isMobile ? '100%' : null}>
        <Logo
          fontSize={isMobile ? '1.1rem' : null}
          logoSize={menuState.ls}
          showMenu={showMenu}
        />
        <Box display={menuToggleDisplays} onClick={toggleMenu} color={menuState.mc}>
          {showMenu ? <CloseIcon w={6} h={6} /> : <HamburgerIcon w={6} h={6} />}
        </Box>
      </Flex>
      <Box display={menuContainerDispalys} flexBasis={menuContainerFlexBasis}>
        <MenuFlexContainer
          align='center'
          justify={menuFlexContainerJustifys}
          direction={menuFlexContainerDirections}
          pt={menuFlexContainerPaddingTs}
          mt={isMobile ? '10px' : null}
          fontStyles={fontStyles} //custom stuff used in the styled component
          fontFamily='Rubik, Helvetica Neue, Helvetica, Arial, sans-serif;'
          fontWeight='400'
        >
          {!user.loggedIn
            ? <MenuWithoutSession onOpen={onOpen} isMobile={isMobile} atTop={atTop} showMenu={showMenu} isNavigating={isNavigating}/>
            : <MenuWithSession onLogout={onLogout} user={user} isMobile={isMobile} atTop={atTop} showMenu={showMenu} isNavigating={isNavigating} noTransitions={noTransitions}/>
          }
        </MenuFlexContainer>
      </Box>
      <Modal isOpen={isOpen} onClose={onClose} isCentered size={modalContent === ModalViews.CAPTCHA_VIEW ? 'xl' : 'sm'} >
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
 
export default HeaderWithProvider

function getTransition(isNavigating, isScrolling, isMobile) {
  if (isNavigating) {
    return null
  }

  if (!isScrolling && isMobile) {
    return 'padding 0.2s ease-out'
  }

  return 'color 0.6s ease-out, padding 0.6s ease-out'
}

function getMenuState({ isMobile, showMenu, padding, atTop, isMedium, noTransitions, background, isOnStickyPage }) {
  atTop = isMobile ? !isOnStickyPage ? false : atTop : atTop
  return {
    h: isMobile && showMenu ? '100%' : null,
    p: padding || (atTop || showMenu ? 8 : isMedium ? 1 : 4),
    bb: !noTransitions && !atTop ? '1px solid rgba(150,150,150,0.7)' : null,
    bgc: (noTransitions ? background : (atTop || showMenu) ? background : 'white') + ' !important',
    c: noTransitions ? 'white' : (isMobile && showMenu) || (!isMobile && atTop) ? 'white' : 'black',
    ls: isMobile && !showMenu && atTop ? '33px' : null,
    mc: atTop || showMenu ? 'white' : 'black'
  }
}