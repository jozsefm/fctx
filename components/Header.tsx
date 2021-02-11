import { useState, useCallback } from 'react'
import NextLink from 'next/link'
import { Box, Flex, Text, Button, Link, Icon } from '@chakra-ui/react'
import { CloseIcon, HamburgerIcon } from '@chakra-ui/icons'
import styled from '@emotion/styled'
import Logo from './Logo'
import { BsPeopleCircle } from 'react-icons/bs'

const menuItem = (props) => {
  const { children, isLast, to = '/', icon, ...rest } = props
  return (
      <Text
        mb={{ base: isLast ? 0 : 8, sm: 0 }}
        mr={{ base: 0, sm: isLast ? 0 : 8 }}
        display='block'
        {...rest}
      >
      <Link href={to} as={NextLink}>{children}</Link>
      </Text>
  )
}

const MenuItem = styled(menuItem)`
  a:focus {
    outline: none;
  }
  a:after {
    display:block;
    content: '';
    border-bottom: solid 4px #64acff;  
    transform: scaleX(0);  
    transition: transform 250ms ease-in-out;
    // transform-origin:  0% 50%;
  }
  a:hover:after, a:focus:after { transform: scaleX(1); }
`
 
const Header = (props) => {
  const [show, setShow] = useState(false)
  const toggleMenu = useCallback(() => setShow(!show), [show])
 
  return (
    <Flex
      as='nav'
      align='center'
      justify='space-between'
      wrap='wrap'
      w='100%'
      p={8}
      bg='transparent'
      color='white'
      zIndex='2'
      {...props}
    >
      <Flex align='center'>
        <Logo
          color={'white'}
        />
      </Flex>
 
      <Box display={{ base: 'block', md: 'none' }} onClick={toggleMenu}>
        {show ? <CloseIcon w={6} h={6} /> : <HamburgerIcon w={6} h={6} />}
      </Box>
 
      <Box
        display={{ base: show ? 'block' : 'none', md: 'block' }}
        flexBasis={{ base: '100%', md: 'auto' }}
      >
        <Flex
          align={['center', 'center', 'center', 'center']}
          justify={['center', 'space-between', 'flex-end', 'flex-end']}
          direction={['column', 'row', 'row', 'row']}
          pt={[4, 4, 0, 0]}
        >
          <MenuItem to='/'>Home</MenuItem>
          <MenuItem to='/features'>Features </MenuItem>
          <MenuItem to='/pricing'>Pricing </MenuItem>
          <MenuItem to='/contributors'>Contributors </MenuItem>
          <MenuItem to='/blog'>Blog </MenuItem>
          <MenuItem to='/signin'>
            <Button
              size='sm'
              variant='outline'
                rounded='md'
                color={['white', 'white', 'white', 'white']}
                
                _hover={{
                  bg: [
                    'blue.100',
                    'blue.100',
                    'blue.600',
                    'blue.600',
                  ],
                  borderColor: 'transparent'
                }}
              >
              Sign In <Icon as={BsPeopleCircle} w='1.2rem' h='1.2rem' ml='5px'  />
            </Button>
          </MenuItem>
          <MenuItem to='/signup' isLast>
            <Button
              size='sm'
              rounded='md'
              color={['white', 'white', 'white', 'white']}
              bg='#64acff'
              _hover={{
                bg: [
                  'blue.100',
                  'blue.100',
                  'blue.600',
                  'blue.600',
                ],
              }}
            >
              Create Account
            </Button>
          </MenuItem>
        </Flex>
      </Box>
    </Flex>
  )
}
 
export default Header