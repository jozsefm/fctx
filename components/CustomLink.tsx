import {
  Box,
  Link,
  Text,
  Flex
} from '@chakra-ui/react'
import NextLink from 'next/link'
import { useCallback, useState } from 'react'

export const CustomLink = ({ children, to, target = null, b = null, h = null }) => {
  const [hovering, setHovering] = useState(false)
  const onEnter = useCallback(() => setHovering(true), [])
  const onLeave = useCallback(() => setHovering(false), [])

  return (
    <Link href={to} as={NextLink} passHref>
      <Flex target={target} as='a' cursor='pointer' pos='relative' display='inline-flex' onMouseEnter={onEnter} onMouseLeave={onLeave}>
        <Box
          pos='absolute'
          display='inline-block'
          bottom={`${b ? b : '15'}%`}
          left='0'
          width='100%'
          height={hovering ? '70%' : `${h ? h : '15'}%`}
          backgroundColor='blue.500'
          opacity='0.4'
          transition='height 150ms ease-in-out'
        />
        <Text>{children}</Text>
      </Flex>
    </Link>
  )
}