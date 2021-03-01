import { useMemo, useRef, memo } from 'react'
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
  
const NavTable = memo(({ route }) => {
  return (
    <Table size="sm" ml='0.5vw' w='calc(100% - 0.5vw)'>
      {navConfig.map((entry) => {
        const path = `/training/${entry.path}`
        const isGroup = entry.type === 'group'
        const hasSub = entry.sub
        const LineWrapper = isGroup ? Th : Td
        const linkClass = path === route ? {className: 'active'} : null
        return (
          <Tr key={path}>
            <LineWrapper paddingTop='0.8rem'>{isGroup ? entry.title : (
              <a href={path} {...linkClass}><Text as='span' fontWeight='bold'>{entry.title}</Text>{hasSub && (<><br/><Text as='span' color='gray'>{entry.sub}</Text></>)}</a>
            )}</LineWrapper>
          </Tr>)
      })}
    </Table>
  )
})

const Aside = styled.aside`
  position: sticky;
  top: 0;
  width: 15vw;
  height: 100vh;
  background-color: #e8e8e84d;
  align-self: flex-start;
  box-shadow: 0 2px 3px rgb(0 0 0 / 6%);
  border-right: 1px solid rgba(150,150,150,0.3);
  z-index: 1;

  &.closed {
    width: 30px;
    height: auto;
    background-color: transparent;
  }

  a.active {
    font-weight: bold;
  }
`
export default function SiteLayout(props) {
  let route = ''
  if (typeof window !== 'undefined') {
    route = useMemo(() => {
      const url = new URL(window.location.href)
      return url.pathname
    }, [window.location.href])
  }
  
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
        <Aside>
          <Flex direction='row' justifyContent='flex-end' w='100%'>  
            <Button variant='ghost' _hover={noBg} _active={noBg} _focus={noOutline}>
              <Icon as={CgPushChevronLeft} w='1.5rem' h='1.5rem' color='gray' mr='-10px'/>
            </Button>
          </Flex>
          {/* <Table size="sm" ml='0.5vw' w='calc(100% - 0.5vw)'>
            <Thead>
              <Tr>
                <Th>Training</Th>
              </Tr>
            </Thead>
            <Tbody>
              <Tr>
                <Td><a href='/training/intro'>Introduction</a></Td>
              </Tr>
              <Tr>
                <Td><a href='/training/chapter-1'>Chapter 1<br/><i>Redefine Software</i></a></Td>
              </Tr>
              <Tr>
                <Td><a href='/training/chapter-2'>Chapter 2<br/><i>Our Unique Inight</i></a></Td>
              </Tr>
              <Tr>
                <Td><a href='/training/chapter-3'>Chapter 3<br/><i>Defining Business Value</i></a></Td>
              </Tr>
              <Tr>
                <Td><a href='/training/chapter-4'>Chapter 4<br/><i>Business & Development</i></a></Td>
              </Tr>
              <Tr>
                <Td><a href='/training/chapter-5'>Chapter 5<br/><i>Influencing Business Value</i></a></Td>
              </Tr>
              <Tr>
                <Td><a href='/training/chapter-6'>Chapter 6<br/><i>Defining User Value</i></a></Td>
              </Tr>
              <Tr>
                <Td><a href='/training/chapter-7'>Chapter 7<br/><i>Users & Development</i></a></Td>
              </Tr>
              <Tr>
                <Td><a href='/training/chapter-8'>Chapter 8<br/><i>Influencing User Value</i></a></Td>
              </Tr>
              <Tr>
                <Td><a href='/training/chapter-9'>Chapter 9<br/><i>Defining Organization Value</i></a></Td>
              </Tr>
              <Tr>
                <Td><a href='/training/chapter-10'>Chapter 10<br/><i>Organization & Development</i></a></Td>
              </Tr>
              <Tr>
                <Td><a href='/training/chapter-11'>Chapter 11<br/><i>Influencing Organization Value</i></a></Td>
              </Tr>
              <Tr>
                <Td><a href='/training/chapter-12'>Chapter 12<br/><i>Tech Evaluation</i></a></Td>
              </Tr>
              <Tr>
                <Td><a href='/training/chapter-13'>Chapter 13<br/><i>Work Methodology</i></a></Td>
              </Tr>
            </Tbody>
            <Tfoot>
              <Tr>
                <Th>Extras</Th>
              </Tr>
              <Tr>
                <Td>Guide 1</Td>
              </Tr>
              <Tr>
                <Td>Guide 2</Td>
              </Tr>
              <Tr>
                <Td>Guide 3</Td>
              </Tr>
              <Tr>
                <Td>Guide 4</Td>
              </Tr>
            </Tfoot>
          </Table> */}
          <NavTable route={route}/>
        </Aside>
        {props.children}
      </Flex>
    </>
  )
}