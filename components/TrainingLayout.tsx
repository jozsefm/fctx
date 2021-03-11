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
import { ChevronDownIcon, ChevronUpIcon } from '@chakra-ui/icons'
import NextLink from 'next/link'
import Header from './Header'
import styled from '@emotion/styled'
import { Global, css } from '@emotion/react'
import { Scrollbars } from 'rc-scrollbars'
import { useRouter } from 'next/router'
import useDarkMode from 'use-dark-mode'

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

const noBg = {
  backgroundColor: 'transparent'
}

const noOutline = {
  outline: 'none'
}

const navConfig = [
  { type: 'group', title: 'Training' },
  { type: 'element', path: 'intro', title: 'Introduction' },
  { type: 'element', path: 'chapter-1', title: 'Chapter 1', sub: 'Redefine Software' },
  { type: 'element', path: 'chapter-2', title: 'Chapter 2', sub: 'Our Unique Inight' },
  { type: 'element', path: 'chapter-3', title: 'Chapter 3', sub: 'Defining Business Value' },
  { type: 'element', path: 'chapter-4', title: 'Chapter 4', sub: 'Business & Development' },
  { type: 'element', path: 'chapter-5', title: 'Chapter 5', sub: 'Influencing Business Value' },
  { type: 'element', path: 'chapter-6', title: 'Chapter 6', sub: 'Defining User Value' },
  { type: 'element', path: 'chapter-7', title: 'Chapter 7', sub: 'Users & Development' },
  { type: 'element', path: 'chapter-8', title: 'Chapter 8', sub: 'Influencing User Value' },
  { type: 'element', path: 'chapter-9', title: 'Chapter 9', sub: 'Defining Organization Value' },
  { type: 'element', path: 'chapter-10', title: 'Chapter 10', sub: 'Organization & Development' },
  { type: 'element', path: 'chapter-11', title: 'Chapter 11', sub: 'Influencing Organization Value' },
  { type: 'element', path: 'chapter-12', title: 'Chapter 12', sub: 'Tech Evaluation' },
  { type: 'element', path: 'chapter-13', title: 'Chapter 13', sub: 'Work Methodology' },
  { type: 'group', title: 'How to' },
  { type: 'element', path: 'guide-1', title: 'Guide 1', sub: 'Business Context Definition' },
  { type: 'element', path: 'guide-2', title: 'Guide 2', sub: 'User Context Definition' },
  { type: 'element', path: 'guide-3', title: 'Guide 3', sub: 'Organization Context Definition' },
  { type: 'element', path: 'guide-4', title: 'Guide 4', sub: 'Development Context Definition' }
]
  
const smoothScroll = css`
  html {
    scroll-behavior: smooth;
  }

  #page-wrapper::before {
    content: '';
    display: block;
    width: 100%;
    position: absolute;
    height: 64px;
    top: 0;
    background: linear-gradient(-70deg,#64acff, #5635ca);
    z-index: 2;
  }

  #page-header {
    width: 100%;
    height: 3rem;
    background-color: white;
    border-bottom: 1px solid rgba(150,150,150,0.3);
    position: sticky;
    top: -1px;
    z-index: 1;

    display: flex;
    justify-content: flex-end;

    #secondary-user {
      transition-property: opacity;
      transition-duration: 300ms;
      opacity: 1;
    }

    .top-visible {
      #secondary-user {
        opacity: 0;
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
  background-color: #e8e8e84d;
  align-self: flex-start;
  box-shadow: 0 2px 3px rgb(0 0 0 / 6%);
  border-right: 1px solid rgba(150,150,150,0.3);
  z-index: 2;

  &.closed {
    width: 30px;
    height: auto;
    background-color: transparent;
  }

  tr.active {
    background-color: #ececec;
    border-right: 1px solid #ccc;
    user-select: none;

    &.collapsed ul {
      display: none;
    }

    & div:hover {
      cursor: pointer;
    }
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
        color: #0040ff;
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
  z-index: 1;
`

const TOCLink = styled.a`
  &:focus, &:active {
    outline: none;
  }
`

const TOCLineWrapper = ({ children, paddingTop, isGroup }) => {
  if (isGroup) {
    return (
      <Th>{children}</Th>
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
                      <Text as='span' fontWeight='bold'>{entry.title}</Text>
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
  const headerRef: any = useRef()

  const observer = useMemo(() => {
    if (process.browser) {
      return new IntersectionObserver((entries) => {
        const currentChapter = TOC.current.find((entry) => entry?.current?.actual)
        const chapterTOC = currentChapter.current.children['toc-content']
        entries.forEach(({ isIntersecting, target, boundingClientRect, }) => {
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
    const onScroll = function () {
      const deltaY = window.pageYOffset
      if (deltaY < 60) { // didn't pass the height of the nav bar
        const marginTop = 60 - deltaY
        buttonRef.current.setAttribute(
          'style',
          `margin-top: ${marginTop}px`
        )
        done = false
        headerRef?.current?.classList.add('top-visible')
      } else if (!done) { // passed it for the first time while scrolling
        buttonRef.current.setAttribute(
          'style',
          `margin-top: 0`
        )
        done = true
        headerRef?.current?.classList.remove('top-visible')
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

    if (process.browser) {
      createContentHeader(contentRef, headerRef)
    }

    return () => {
      observer.disconnect()
      router.events.off('routeChangeComplete', handleRouteChangeComplete)
      router.events.off('routeChangeStart', handleRouteChangeStart)
    }
  }, [TOC, router])

  const addRef = useMemo(() => {
    return ref => TOC.current.length < navConfig.length && TOC.current.push(ref)
  }, [TOC])

  const toggleDarkModeCb = useCallback(
    (e) => {
      e.preventDefault()
      darkMode.toggle()
    },
    [darkMode.toggle]
  )

  const propsChildren = useMemo(() => {
    return cloneElement(props.children, { darkMode: darkMode.value })
  }, [props.children, darkMode.value])
  
  return (
    <>
      <Global styles={smoothScroll} />
      <Header background='black' padding={3} />
      <Flex
        direction='row'
        align='center'
        w='100%'
        m='0 auto'
        id='page-wrapper'
      >
        <AsideWrapper>
          <Aside>
            <Scrollbars style={scrollerSize} universal autoHide hideTracksWhenNotNeeded>
              <Flex direction='row' justifyContent='flex-end' w='100%' ref={buttonRef}>  
                <Button variant='ghost' _hover={noBg} _active={noBg} _focus={noOutline} position='fixed'>
                  <Icon as={CgPushChevronLeft} w='1.5rem' h='1.5rem' color='gray' mr='-10px'/>
                </Button>
              </Flex>
              <NavTable route={route} addRef={addRef}/>
            </Scrollbars>
          </Aside>
        </AsideWrapper>
        <Box ref={contentRef} w='100%' id='content'>
          {propsChildren}
        </Box>
        {router.asPath !== '/training' && (
          <Box ref={headerRef} className='top-visible'>
            <Icon as={BsPeopleCircle} w='1.5rem' h='1.5rem' mt='10px' id='secondary-user'/>
            <Button variant='ghost' _hover={noBg} _active={noBg} _focus={noOutline} onClick={toggleDarkModeCb}>
              <Icon as={darkMode.value ? IoSunnyOutline : IoMoonSharp} w='1.5rem' h='1.5rem' color='gray' mt='10px'/>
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
      if (notionTitle) {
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
        a.onclick = (event) => {
          manualContentNavigation = true
          const chapterTOC = currentChapter.children['toc-content']
          const TOCChildrens = Array.from(chapterTOC.children)
          TOCChildrens.forEach((li: HTMLElement) => li.classList.remove('current'))
          event.target.parentNode.classList.add('current')
        }
        li.appendChild(a)
        ul.appendChild(li)
      }
    })
    fragment.appendChild(ul)
    currentChapter.appendChild(fragment)
  }
}

function createContentHeader(contentRef, headerRef) {
  const notionPage: HTMLElement = contentRef?.current?.querySelector('.notion-page-scroller')
  if (notionPage) { // on root /training it's not there
    // const notionHeader = contentRef?.current?.querySelector('.notion-header')
    
    const pageHeader = document.createElement('div')
    pageHeader.id = 'page-header'
    
    const headerContent = headerRef?.current
    console.log(headerContent)
    if (headerContent) {
      headerContent?.parentNode?.removeChild(headerContent)
      pageHeader.appendChild(headerContent)
    }
  
    notionPage.insertBefore(pageHeader, notionPage.firstChild)
  }
}