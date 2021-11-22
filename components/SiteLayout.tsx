import { cloneElement, useContext, useEffect, useMemo, useState } from 'react'
import { Flex, useBreakpointValue } from '@chakra-ui/react'
import styled from '@emotion/styled'
import Header from './Header'
import { useRouter } from 'next/router'
import { SiteFooter } from './SiteFooter'
import { footerHeight } from 'constants/footer'
import { BackgroundContext } from 'contexts/BackgroundProvider'
import { UserContext } from 'contexts/UserProvider'
import { Announcement } from './Announcement'
import { AnnouncementContext } from 'contexts/AnnouncementProvider'
import { ANNOUNCEMENT_HEIGHT } from 'constants/generic'
import { getAnnouncementDismissalVersion } from 'lib/client/localStorage'

const waveTop = { index: ['220px'], default: ['266px'], accountType: ['266px'], account: ['266px'], finishSignup: ['266px'] }

const StyledDiv = styled.div``
const FilteringDiv = ({ bgView, ...restProps }: {bgView?: string, [key: string] : any}) => <StyledDiv {...restProps} />

const WaveContainer = styled(FilteringDiv)`
  pointer-events: none;

  .custom-shape-divider-bottom {
    position: absolute;
    top: ${({ bgView }) => waveTop[bgView]};
    left: 0;
    width: 100%;
    overflow: hidden;
    line-height: 0;
    transform: rotate(180deg);
  }

  .custom-shape-divider-bottom svg {
    position: relative;
    display: block;
    width: calc(103% + 1.3px);
    height: 161px;
  }

  .custom-shape-divider-bottom .shape-fill {
    fill: #FFFFFF;
  }
`

const headerBackground = {
  background: 'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 40%, rgba(51,51,51,1) 100%)'
}

const defaultHeaderBackground = {
  background: 'black'
}

const mobileBackgroundHeight = { index: '270px', indexWAnnounce: '331px', signup: '435px', accountType: '460px', account: '220px', finishSignup: '375px' }
const backgroundHeights = { index: '377px', signup: '425px', accountType: '425px', account: '425px', finishSignup: '425px' }
const signupSiteMarginTops = ['74px !important', '74px !important', '100px !important', '91px !important']
const generictSiteMarginTops = ['64px !important', '64px !important', '100px !important', '91px !important']
export const siteMarginTops = {
  index: ['87px !important', '87px !important', '100px !important', '91px !important'],
  indexWAnnounce: ['147px !important', '147px !important', '136px !important', '91px !important'],
  blog: generictSiteMarginTops,
  blogPost: '0',
  signup: signupSiteMarginTops,
  accountType: signupSiteMarginTops,
  account: signupSiteMarginTops,
  finishSignup: signupSiteMarginTops,
  generic: signupSiteMarginTops,
}

const getBgHeightName = (view, announcementVisible, atTop) => {
  return !announcementVisible ? view : atTop && view === 'index' ? 'indexWAnnounce' : view
}

const getSiteMTName = (view, announcementVisible, atTop) => {
  return !announcementVisible ? view : atTop && view === 'index' ? 'indexWAnnounce' : view
}

export default function SiteLayout(props) {
  const router = useRouter()
  const isMobile: boolean = useBreakpointValue({ base: true, sm: true, md: false })
  const { bgView } = useContext(BackgroundContext)
  const { announcementVisible, setAnnouncementVisible } = useContext(AnnouncementContext)
  const [ atTop, setAtTop] = useState(true)
  const { user } = useContext(UserContext)

  const { isWavy, pageMaxWidth, onBookView } = useMemo(() => {
    return {
      isWavy: router.pathname === '/signup' || (router.pathname === '/' && !user.loggedIn),
      pageMaxWidth: { xl: '100%' },
      onBookView: router.pathname === '/continue'
    }
  }, [router.pathname, user])

  useEffect(() => {
    const onScroll = function () {
      const deltaY = window.pageYOffset
      if (deltaY < 5) {
        setAtTop(true)
      } else {
        setAtTop(false)
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const propsChildren = useMemo(() => {
    return cloneElement(props.children, { atTop: atTop })
  }, [props.children, atTop])

  useEffect(() => {
    const dismissVersion = getAnnouncementDismissalVersion()
    const dismissed = Boolean(dismissVersion)
    if (isWavy && !dismissed) {
      setAnnouncementVisible(true)
    }
  }, [isWavy])

  return (<>
    <Flex
      id='root'
      direction='column'
      align='center'
      w='100%'
      h='100%'
      minH='100vh'
      mb={isMobile ? null : footerHeight}
      background={router.pathname === '/' && user.loggedIn ? 'black' : 'white'}
      pos='relative'
      zIndex='var(--root-z)'
      boxShadow={isMobile ? null : '0 0 30px #2b2b2bb9'}
    >
      {announcementVisible && isWavy && atTop ? <Announcement /> : null}
      <Header atTop={atTop} bookView={onBookView} background={onBookView ? 'rgb(36, 41, 46)' : 'black'} padding={onBookView ? '14px' : null} topOffset={announcementVisible && isWavy && atTop ? ANNOUNCEMENT_HEIGHT : 'initial'}/>
      {!isMobile && isWavy && <Flex
        direction='column'
        align='center'
        w='100%'
        h={backgroundHeights[bgView]}
        m='0 auto'
        pos='absolute'
        zIndex='-1'
        {...(isWavy ? headerBackground : defaultHeaderBackground)} >
      </Flex>}
      {isMobile && isWavy && <Flex
        w='100%'
        h={mobileBackgroundHeight[getBgHeightName(bgView, announcementVisible, atTop)]}
        m='0 auto'
        pos='absolute'
        zIndex='-1'
        transform='skewY(-11deg)'
        {...(headerBackground)} >
      </Flex>}
      <Flex
        direction='column'
        align='center'
        maxW={pageMaxWidth}
        w='100%'
        m='0 auto'
        mt={siteMarginTops[getSiteMTName(bgView, announcementVisible, atTop)]}
        h='100%'
        {...props}
      >
        {propsChildren}
      </Flex>
      {!isMobile && isWavy && <WaveContainer bgView={bgView}>
        <div className="custom-shape-divider-bottom">
          <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="shape-fill"></path>
          </svg>
        </div>
      </WaveContainer>}
    </Flex>
    <SiteFooter />
  </>
  )
}