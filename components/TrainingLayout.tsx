import { useRef } from 'react'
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

const Aside = styled.aside`
  position: sticky;
  top: 0;
  width: 15vw;
  height: 100vh;
  background-color: #efefef;
  align-self: flex-start;
  box-shadow: 0 2px 3px rgb(0 0 0 / 6%);
  border-right: 1px solid rgba(150,150,150,0.3);
  z-index: 1;

  &.closed {
    width: 30px;
    height: auto;
    background-color: transparent;
  }
`
export default function SiteLayout(props) {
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
          <Table size="sm" ml='0.5vw' w='calc(100% - 0.5vw)'>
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
                <Td><a href='/training/chapter-1'>Chapter 1</a></Td>
              </Tr>
              <Tr>
                <Td><a href='/training/chapter-2'>Chapter 2</a></Td>
              </Tr>
              <Tr>
                <Td><a href='/training/chapter-3'>Chapter 3</a></Td>
              </Tr>
              <Tr>
                <Td>Chapter 4</Td>
              </Tr>
              <Tr>
                <Td>Chapter 5</Td>
              </Tr>
              <Tr>
                <Td>Chapter 6</Td>
              </Tr>
              <Tr>
                <Td>Chapter 7</Td>
              </Tr>
              <Tr>
                <Td>Chapter 8</Td>
              </Tr>
              <Tr>
                <Td>Chapter 9</Td>
              </Tr>
              <Tr>
                <Td>Chapter 10</Td>
              </Tr>
              <Tr>
                <Td>Chapter 11</Td>
              </Tr>
              <Tr>
                <Td>Chapter 12</Td>
              </Tr>
              <Tr>
                <Td>Chapter 13</Td>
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
          </Table>
        </Aside>
        {props.children}
      </Flex>
    </>
  )
}