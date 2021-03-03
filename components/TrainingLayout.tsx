import { useMemo, useRef, memo, useEffect } from 'react'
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
} from '@chakra-ui/react'
import { CgPushChevronLeft, CgPushChevronRight } from 'react-icons/cg'
import NextLink from 'next/link'
import Header from './Header'
import styled from '@emotion/styled'
import { Scrollbars } from 'rc-scrollbars'

const scrollerSize = {
  width: '15vw',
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
  { type: 'group', title: 'Extras' },
  { type: 'element', path: 'guide-1', title: 'Guide 1', sub: 'Business Context Definition' },
  { type: 'element', path: 'guide-2', title: 'Guide 2', sub: 'User Context Definition' },
  { type: 'element', path: 'guide-3', title: 'Guide 3', sub: 'Organization Context Definition' },
  { type: 'element', path: 'guide-4', title: 'Guide 4', sub: 'Development Context Definition' }
]
  
const NavTable = memo(({ route }: {route: string}) => {
  return (
    <Table size="sm" ml='0.5vw' w='calc(100% - 0.5vw)' mb='20px' mt='10px'>
      {navConfig.map((entry) => {
        const path = `/training/${entry.path}`
        const isGroup = entry.type === 'group'
        const hasSub = entry.sub
        const LineWrapper = ({ children, paddingTop }) => {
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
        const linkClass = path === route ? {className: 'active'} : null
        return (
          <Tr key={entry.title}>
            <LineWrapper paddingTop='0.8rem'>{isGroup ? entry.title : (
              <NextLink passHref href={path} {...linkClass}><a><Text as='span' fontWeight='bold'>{entry.title}</Text>{hasSub && (<><br/><Text as='span' color='gray'>{entry.sub}</Text></>)}</a></NextLink>
            )}</LineWrapper>
          </Tr>)
      })}
    </Table>
  )
})

const Aside = styled.aside`
  pointer-events: auto;
  position: fixed;
  top: 0;
  width: 15vw;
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

  a.active {
    font-weight: bold;
  }
  
  a.done {
    color: #2ea647;
  }
`

const AsideWrapper = styled.div`
  position: sticky;
  top: 0;
  width: 18vw;
  height: 100vh;
  pointer-events: none;
  z-index: 1;
`
export default function SiteLayout(props) {
  let route = ''
  if (typeof window !== 'undefined') {
    route = useMemo(() => {
      const url = new URL(window.location.href)
      return url.pathname
    }, [window.location.href])
  }
  let buttonRef: any = useRef()

  useEffect(() => {
    buttonRef.current.setAttribute(
      'style',
      `margin-top: 60px`
    )
    let done = false
    const onScroll = function() {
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
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])
  
  return (
    <>
      <Header background='linear-gradient(-70deg,#5635ca,#64acff)' padding={3} />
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
              <NavTable route={route} />
            </Scrollbars>
          </Aside>
        </AsideWrapper>
        {props.children}
      </Flex>
    </>
  )
}