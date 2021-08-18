import {
  Link,
  Flex,
  Text,
  Icon
} from '@chakra-ui/react'
import NextLink from 'next/link'
import { ExternalLinkIcon } from '@chakra-ui/icons'
import { BsFileRichtext } from 'react-icons/bs'

const posts = [
  { title: 'Solo Launching An Online Product', link: '/blog/solo-launching-online-product' },
  { title: 'Why Do We Need Full Context Development', link: '/blog/why-full-context-development' }
]

export const LatestPosts = ({ color = 'blue.500', ...props }) => {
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
        <Icon as={BsFileRichtext} fontSize='1.5rem' mr='5px' />Check out the latest posts
      </Text>
      {posts.map(({ title, link }) => (
        <Flex mb='12px' key={link}>
          <Link href={link} as={NextLink} passHref>
            <Text as='a' color={color} lineHeight='1.1rem' fontSize='0.9rem'>{title} <ExternalLinkIcon fontSize='0.8rem' pos='relative' top='-1px'/></Text>
          </Link>
        </Flex>
      ))}
    </Flex>
  )
}