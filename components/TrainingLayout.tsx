import { useMemo, useRef, memo, useEffect, useState, cloneElement, useCallback } from 'react'
import {
  Flex,
  Button,
  Icon,
  Table,
  Thead,
  Tbody,
  Tfoot,
  Tr,
  Th,
  Td,
  TableCaption,
  Link,
  Text,
  Box,
} from '@chakra-ui/react'
import { CgPushChevronLeft, CgPushChevronRight } from 'react-icons/cg'
import { IoSunnyOutline, IoMoonSharp } from 'react-icons/io5'
import { BsPeopleCircle } from 'react-icons/bs'
import { FaBook, FaBookReader } from 'react-icons/fa'
import { HiSpeakerphone } from 'react-icons/hi'
import { ChevronDownIcon, ChevronUpIcon } from '@chakra-ui/icons'
import NextLink from 'next/link'
import Header from './Header'
import styled from '@emotion/styled'
import { Global, css } from '@emotion/react'
import { Scrollbars } from 'rc-scrollbars'
import { useRouter } from 'next/router'
import useDarkMode from 'use-dark-mode'
import { navConfig } from 'constants/pageIds'

let lastScroll = Date.now()
let manualContentNavigation = false
const trackScrollEnd = () => {
  lastScroll = Date.now()
  setTimeout(() => {
    if (Date.now() - lastScroll >= 200) {
      manualContentNavigation = false
    }
  }, 200)
}

const scrollerSize = {
  width: '14vw',
  height: '100vh'
}

const readModeScrollerSize = {
  width: '0',
  height: '100vh'
}

const noBg = {
  backgroundColor: 'transparent'
}

const noOutline = {
  outline: 'none'
}

const headingFontStyles = `
  a {
    font-size: 0.9rem;
    font-weight: 600;
  }
`
  
const globalCss = css`
  html {
    scroll-behavior: smooth;
  }

  .dark-mode {
    background: var(--bg-color);
    #page-header {
      background: var(--bg-color);
      border-bottom: none;
    }

    nav {
      border-bottom: 1px solid rgba(150,150,150,0.3);
    }

    aside {
      background: rgb(41, 46, 49);
      color: white;

      th {
        color: white;
      }

      tr.active {
        background: rgb(34, 38, 40);
        border-right: 1px solid #4f4f4f;
      }

      a span {
        color: #939393;

        &.title {
          color: white;
        }
      }
    }
  }

  #page-header {
    width: 100%;
    height: 3.2rem;
    background-color: white;
    border-bottom: 1px solid rgba(150,150,150,0.3);
    position: sticky;
    top: -1px;
    z-index: 1;

    display: flex;
    justify-content: center;
    align-items: center;

    .buttons {
      position: absolute;
      right: 0;
    }

    .to-reveal {
      transition-property: opacity;
      transition-duration: 300ms;
      opacity: 1;
    }

    &.top-visible {
      .to-reveal {
        opacity: 0;
      }
    }

    .notion-header {
      display: flex;
      position: relative;
      width: auto;
      height: 3.2rem;
      min-height: 3.2rem;
      background: none;
      
      .nav-header {
        height: 3.2rem;
        position: static;

        .title {
          font-size: 1rem;
          font-weight: 600;
        }
      }
    }
  }
`

const Aside = styled.aside`
  pointer-events: auto;
  position: fixed;
  top: 0;
  width: 14vw;
  height: 100vh;
  background-color: #f8f8f8;
  align-self: flex-start;
  box-shadow: 0 2px 3px rgb(0 0 0 / 6%);
  border-right: 1px solid rgba(150,150,150,0.3);
  z-index: 2;
  color: #777;
  transition-property: width;
  transition-duration: 200ms;

  .rc-scrollbars-container {
    transition-property: width;
    transition-duration: 100ms;
  }

  &.closed {
    width: 30px;
    height: auto;
    background-color: transparent;
  }

  tr.active {
    background-color: #ececec;
    border-right: 1px solid #dbdbdb;
    user-select: none;

    &.collapsed ul {
      display: none;
    }

    & div:hover {
      cursor: pointer;
    }
  }

  th, td {
    border-bottom: none;
  }
  
  a.done {
    color: #2ea647;
  }

  #toc-content {
    list-style-type: none;
    font-size: 0.8rem;
    line-height: 1rem;
    li {
      margin-bottom: 0.6rem;
      padding-left: 2.3rem;
      padding-right: 0.5rem;
      transition: left;
      position: relative;

      &.current {
        color: #64acff;
      }

      &:hover {
        left: -2px;
        
        &::before {
          content: '›';
          display: block;
          position: absolute;
          left: 15px;
          top: -4px;
          font-size: 2rem;
        }
      }
    }
  }
`

const AsideWrapper = styled.div`
  position: sticky;
  top: 0;
  width: 16.3vw;
  height: 100vh;
  pointer-events: none;
  z-index: 2;
  transition-property: width;
  transition-duration: 200ms;

  &.readMode {
    width: 0;

    aside {
      width: 0;
    }
  }
`

const TOCLink = styled.a`
  &:focus, &:active {
    outline: none;
  }
`

const TOCLineWrapper = ({ children, paddingTop, isGroup }) => {
  if (isGroup) {
    return (
      <Th color='black'>{children}</Th>
    )
  } else {
    return (
      <Td>{children}</Td>
    )
  }
} 
  
const NavTable = memo(({ route, addRef }: { route: string, addRef: (string) => void }) => {
  return (
    <Table size="sm" w='100%' mb='20px' mt='10px'>
      {navConfig.map((entry) => {
        const path = `/training/${entry.path}`
        const isGroup = entry.type === 'group'
        const hasSub = entry.sub
        const isCurrent = path === route
        const [expanded, setExpanded] = useState(true)
        const rowRef = useRef()
        addRef(rowRef)
        const rowClass = isCurrent ? expanded ? { className: 'active' } : { className: 'active collapsed' } : null
        
        const titleClickHandler = isCurrent ? {
          onClick: (event) => {
            event.preventDefault()
            // TODO implement toggle TOC
            setExpanded(!expanded)
          }
        } : null
        
        const linkBlocker = isCurrent ? {
          onClick: (event) => {
            event.preventDefault()
          }
        } : null
        
        return (
          <Tr key={entry.title} {...rowClass} ref={rowRef}>
            <Box ml='0.5vw' pos='relative' {...titleClickHandler}>
              <TOCLineWrapper paddingTop='0.8rem' isGroup={isGroup}>{isGroup ? entry.title : (
                <>
                  <NextLink passHref href={path}>
                    <TOCLink {...linkBlocker}>
                      <Text as='span' className='title' fontWeight='bold'>{entry.title}</Text>
                      {hasSub && (<><br /><Text as='span' color='#4f4f4f'>{entry.sub}</Text></>)}
                    </TOCLink>
                  </NextLink>
                  {isCurrent && hasSub && (
                    <Box
                      pos='absolute'
                      right='20px'
                      top='12px'
                      fontSize='1.4rem'>
                      {expanded ? <ChevronUpIcon /> : <ChevronDownIcon />}
                    </Box>
                  )}
                </>
              )}</TOCLineWrapper>
            </Box>
          </Tr>)
      })}
    </Table>
  )
})
export default function TrainingLayout(props) {
  const [readMode, setReadMode] = useState(false)
  const TOC = useRef([])
  const router = useRouter()
  const darkMode = useDarkMode(false, { classNameDark: 'dark-mode' })
  let route = ''
  if (process.browser) {
    route = useMemo(() => {
      const url = new URL(window.location.href)
      return url.pathname
    }, [window.location.href])
  }
  let buttonRef: any = useRef()
  const contentRef: any = useRef()
  const notionHeaderButtonsRef: any = useRef()
  const notionHeaderRef: any = useRef()
  
  const observer = useMemo(() => {
    if (process.browser) {
      return new IntersectionObserver((entries) => {
        const currentChapter = TOC.current.find((entry) => entry?.current?.actual)
        const chapterTOC = currentChapter.current.children['toc-content']
        entries.forEach(({ isIntersecting, target, boundingClientRect }) => {
          if (!manualContentNavigation) {
            const { y } = boundingClientRect
            const leaving = y < 0
            if (leaving) { // literally leaving the viewport at the top as we scroll down
              const id = target.parentNode.children[0].id
              const query = `a[href~=\\#${id}]`
              const currentTOCItem = chapterTOC.querySelector(query)
              Array.from(chapterTOC.children).forEach((li: HTMLElement) => li.classList.remove('current'))
              currentTOCItem.parentNode.classList.add('current')
            } else if (y < 250) { // they enter at the top as we scroll up
              const TOCChildrens: HTMLElement[] = Array.from(chapterTOC.children)
              const currentIndex = TOCChildrens.findIndex((node: HTMLElement) => node.classList.contains('current'))
              if (currentIndex > 0) {
                TOCChildrens.forEach(li => li.classList.remove('current'))
                TOCChildrens[currentIndex - 1].classList.add('current')
              }
            }
          }
        })
      }, {
        threshold: 1
      })
    }
  }, [])

  useEffect(() => {
    buttonRef.current.setAttribute(
      'style',
      `margin-top: 60px`
    )
    let done = false
    let added = true
    const onScroll = function () {
      const deltaY = window.pageYOffset
      if (deltaY < 60) { // didn't pass the height of the nav bar
        const marginTop = 60 - deltaY
        buttonRef.current.setAttribute(
          'style',
          `margin-top: ${marginTop}px`
        )
        done = false
      } else if (!done) { // passed it for the first time while scrolling
        buttonRef.current.setAttribute(
          'style',
          `margin-top: 0`
        )
        done = true
      }

      if (deltaY < 400) {
        if (!added) {
          notionHeaderRef.current?.classList.add('top-visible')
          added = true
        }
      } else if (added) {
        notionHeaderRef.current?.classList.remove('top-visible')
        added = false
      }

      trackScrollEnd()
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    // to set up TOC even on direct page loads
    const url = router.asPath
    createContentTOC(contentRef, url, navConfig, TOC, observer)

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  // to set up TOC on normal navigation
  useEffect(() => {
    const handleRouteChangeComplete = (url) => {
      createContentTOC(contentRef, url, navConfig, TOC, observer)
      const footerNavEvent = window.localStorage.getItem('footerNav') === 'true'
      if (footerNavEvent) {
        setTimeout(() => {
          window.scrollTo(0, 0)
        }, 100)
        window.localStorage.removeItem('footerNav')
      }
    }
    router.events.on('routeChangeComplete', handleRouteChangeComplete)

    const handleRouteChangeStart = (url) => {
      const toLeave = router.query.page
      const TOCIndex = navConfig.findIndex(entry => {
        return entry.path === toLeave
      })
      const currentChapter = TOC.current[TOCIndex]?.current
      currentChapter.actual = false
      const chapterTOC = currentChapter.children['toc-content']
      if (chapterTOC) {
        chapterTOC.remove()
      }
      observer.disconnect()
    }
    router.events.on('routeChangeStart', handleRouteChangeStart)

    createContentHeader(contentRef, notionHeaderButtonsRef, notionHeaderRef)

    return () => {
      observer.disconnect()
      router.events.off('routeChangeComplete', handleRouteChangeComplete)
      router.events.off('routeChangeStart', handleRouteChangeStart)
    }
  }, [TOC, router])

  const addRef = useMemo(() => {
    return ref => TOC.current.length < navConfig.length && TOC.current.push(ref)
  }, [TOC])

  const toggleDarkMode = useCallback(
    (e) => {
      e.preventDefault()
      darkMode.toggle()
    },
    [darkMode.toggle]
  )

  const propsChildren = useMemo(() => {
    return cloneElement(props.children, { darkMode: darkMode.value })
  }, [props.children, darkMode.value])

  const toggleReadMode = useCallback(() => {
    setReadMode(!readMode)
  }, [readMode])
  
  return (
    <>
      <Global styles={globalCss} />
      <Header background='rgb(36, 41, 46)' padding='14px' fontStyles={headingFontStyles}/>
      <Flex
        direction='row'
        align='center'
        w='100%'
        m='0 auto'
        id='page-wrapper'
      >
        <AsideWrapper className={readMode ? 'readMode' : null}>
          <Aside>
            <Scrollbars style={readMode ? readModeScrollerSize : scrollerSize} universal autoHide hideTracksWhenNotNeeded>
              <Flex direction='row' justifyContent='flex-end' w='100%' ref={buttonRef}>  
              </Flex>
              <NavTable route={route} addRef={addRef}/>
            </Scrollbars>
          </Aside>
        </AsideWrapper>
        <Box ref={contentRef} w='100%' id='content'>
          {propsChildren}
        </Box>
        {router.asPath !== '/training' && (
          <Box ref={notionHeaderButtonsRef} className='buttons'>
            <Button variant='ghost' _hover={noBg} _active={noBg} _focus={noOutline}>
              <Icon as={HiSpeakerphone} w='1.5rem' h='1.5rem' color='rgb(128, 128, 128)' />
            </Button>
            <Button variant='ghost' _hover={noBg} _active={noBg} _focus={noOutline} onClick={toggleReadMode}>
              {readMode
                ? <Icon as={FaBook} w='1.5rem' h='1.5rem' color='rgb(128, 128, 128)' />
                : <Icon as={FaBookReader} w='1.5rem' h='1.5rem' color='rgb(128, 128, 128)' />}
            </Button>
            <Button variant='ghost' _hover={noBg} _active={noBg} _focus={noOutline} onClick={toggleDarkMode}>
              <Icon as={darkMode.value ? IoSunnyOutline : IoMoonSharp} w='1.5rem' h='1.5rem' color='gray' />
            </Button>
          </Box>
        )}
      </Flex>
    </>
  )
}

function createContentTOC(contentRef, url, navConfig, TOC, observer) {
  const headings = contentRef?.current?.querySelectorAll('[id]')
  url = url.split('#')[0] // reload after contentTOC navigation would fail otherwise
  const route = url.replace('/training/', '')
  const TOCIndex = navConfig.findIndex(entry => {
    return entry.path === route
  })
  const currentChapter = TOC.current[TOCIndex]?.current
  if (currentChapter) {    
    const fragment = document.createDocumentFragment()
    const ul = document.createElement('ul')
    ul.id = 'toc-content'

    Array.from(headings).forEach((notionHeading: HTMLElement) => {
      const notionTitle = notionHeading.parentNode.children[2]
      if (notionTitle && notionHeading.id !== 'page-header') { // id check is to skip adding the footer content through the custom page header we add
        const target = document.createElement('div')
        target.setAttribute('style', 'position: relative; top: -250px;')
        notionTitle.parentNode.appendChild(target)
        observer.observe(target)
        currentChapter.actual = true
  
        const title = notionTitle.textContent
        const li = document.createElement('li')
        const a = document.createElement('a')
        a.textContent = title
        a.href = `#${notionHeading.id}`
        // @ts-ignore
        a.onclick = (event: { target: HTMLElement }) => {
          manualContentNavigation = true
          const chapterTOC = currentChapter.children['toc-content']
          const TOCChildrens = Array.from(chapterTOC.children)
          TOCChildrens.forEach((li: HTMLElement) => li.classList.remove('current'))
          ;(event.target.parentNode as HTMLElement).classList.add('current')
        }
        li.appendChild(a)
        ul.appendChild(li)
      }
    })
    fragment.appendChild(ul)
    currentChapter.appendChild(fragment)
  }
}

function createContentHeader(contentRef, notionHeaderButtonsRef, notionHeaderRef) {
  const notionPage: HTMLElement = contentRef?.current?.querySelector('.notion-page-scroller')
  if (notionPage) { // on root /training it's not there
    const notionHeader = contentRef?.current?.querySelector('.notion-header')
    
    const pageHeader = document.createElement('div')
    pageHeader.id = 'page-header'
    notionHeaderRef.current = pageHeader

    if (notionHeader) {
      notionHeader.classList.add('to-reveal')
      notionHeader?.parentNode?.removeChild(notionHeader)
      pageHeader.appendChild(notionHeader)
    }
    
    const headerContent = notionHeaderButtonsRef?.current
    if (headerContent) {
      headerContent?.parentNode?.removeChild(headerContent)
      pageHeader.classList.add('top-visible')
      pageHeader.appendChild(headerContent)
    }
  
    notionPage.insertBefore(pageHeader, notionPage.firstChild)
  }
}