import { useMemo, useRef, memo, useEffect, useState } from 'react'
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
import { ChevronDownIcon, ChevronUpIcon } from '@chakra-ui/icons'
import NextLink from 'next/link'
import Header from './Header'
import styled from '@emotion/styled'
import { Global, css } from '@emotion/react'
import { Scrollbars } from 'rc-scrollbars'
import { useRouter } from 'next/router'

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
  let route = ''
  if (process.browser) {
    route = useMemo(() => {
      const url = new URL(window.location.href)
      return url.pathname
    }, [window.location.href])
  }
  let buttonRef: any = useRef()
  const contentRef: any = useRef()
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
              Array.from(chapterTOC.children).forEach(li => li.classList.remove('current'))
              currentTOCItem.parentNode.classList.add('current')
            } else if (y < 250){ // they enter at the top as we scroll up
              const TOCChildrens = Array.from(chapterTOC.children)
              const currentIndex = TOCChildrens.findIndex(node => node.classList.contains('current'))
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
      if (deltaY < 60) {
        const marginTop = 60 - deltaY
        buttonRef.current.setAttribute(
          'style',
          `margin-top: ${marginTop}px`
        )
        done = false
      } else if (!done) {
        buttonRef.current.setAttribute(
          'style',
          `margin-top: 0`
        )
        done = true
      }
      trackScrollEnd()
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  // to set up TOC even on direct page loads
  useEffect(() => {
    const url = router.asPath
    createContentTOC(contentRef, url, navConfig, TOC, observer)
    return () => observer.disconnect()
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

    return () => {
      observer.disconnect()
      router.events.off('routeChangeComplete', handleRouteChangeComplete)
      router.events.off('routeChangeStart', handleRouteChangeStart)
    }
  }, [TOC, router])

  const addRef = useMemo(() => {
    return ref => TOC.current.length < navConfig.length && TOC.current.push(ref)
  }, [TOC])
  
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
        {...props}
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
          {props.children}
        </Box>
      </Flex>
    </>
  )
}

function createContentTOC(contentRef, url, navConfig, TOC, observer) {
  const headings = contentRef?.current?.querySelectorAll('[id]')
  const route = url.replace('/training/', '')
  const TOCIndex = navConfig.findIndex(entry => {
    return entry.path === route
  })
  const currentChapter = TOC.current[TOCIndex]?.current
  if (currentChapter) {    
    const fragment = document.createDocumentFragment()
    const ul = document.createElement('ul')
    ul.id = 'toc-content'

    Array.from(headings).forEach(notionHeading => {
      const notionTitle = notionHeading.parentNode.children[2]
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
        TOCChildrens.forEach(li => li.classList.remove('current'))
        event.target.parentNode.classList.add('current')
      }
      li.appendChild(a)
      ul.appendChild(li)
    })
    fragment.appendChild(ul)
    currentChapter.appendChild(fragment)
  }
}