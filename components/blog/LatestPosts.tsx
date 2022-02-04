import {
  Link,
  Flex,
  Text,
  Icon
} from '@chakra-ui/react'
import NextLink from 'next/link'
import { BiMessage, BiMessageAltDots } from 'react-icons/bi'
import { BsChatText, BsFileRichtext, BsFileText, BsPencilSquare } from 'react-icons/bs'
import { HiDocumentText } from 'react-icons/hi'
import { RiMessage3Line } from 'react-icons/ri'

const posts = [
  { title: 'Solo Launching An Online Product', link: '/blog/solo-launching-online-product' },
  { title: 'What is Full Context Development and why do you need it?', link: '/blog/what-is-full-context-development' }
]

export const LatestPosts = ({ ...props }) => {
  return (
    <Flex
      direction='column'
      {...props}
    >
      <Text
        fontWeight='bold'
        mb='20px'
        ml='-10px'
        mr='-10px'
        fontSize='1rem'
        borderBottom='1px solid'
        borderBottomColor='#565e6c'
        pb='15px'
        textAlign='center'
        color='#565e6c'
      >
        Check out the latest posts
      </Text>
      {posts.map(({ title, link }) => (
        <Flex mb='12px' key={link}>
          <Link href={link} as={NextLink} passHref>
            <Text as='a' lineHeight='1.1rem' fontSize='0.9rem'><Flex align='flex-start'><Icon as={BsPencilSquare} fontSize='1.1rem' mr='5px' />{title}</Flex></Text>
          </Link>
        </Flex>
      ))}
    </Flex>
  )
}