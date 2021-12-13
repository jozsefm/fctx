import { cloneElement, useContext, useEffect, useMemo, useState } from 'react'
import { Flex } from '@chakra-ui/react'
import Header from './Header'
import { useRouter } from 'next/router'
import { SiteFooter } from './SiteFooter'
import { UserContext } from 'contexts/UserProvider'
import styled from '@emotion/styled'

const StyledFlex = styled(Flex)`
  min-height: 1080px;
  min-height: 100vh;
`

const mb = { base: 'none', md: '250px', lg: '200px' }
const boxShdw = { base: 'none', md: '0 0 30px #2b2b2bb9' }
const pageMaxWidth = { xl: '100%' }

export default function SiteLayout(props) {
  const router = useRouter()
  const [ atTop, setAtTop] = useState(true)
  const { user } = useContext(UserContext)

  const onBookView = useMemo(() => {
    return router.pathname === '/continue'
  }, [router.pathname, user])

  useEffect(() => {
    const onScroll = function () {
      const deltaY = window.pageYOffset
      if (deltaY < 5) {
        setAtTop(true)
      } else {
        setAtTop(false)
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const propsChildren = useMemo(() => {
    return cloneElement(props.children, { atTop: atTop })
  }, [props.children, atTop])

  return (<>
    <StyledFlex
      id='root'
      direction='column'
      align='center'
      w='100%'
      h='100%'
      mb={mb}
      background={router.pathname === '/home' && user.loggedIn ? 'black' : 'white'}
      pos='relative'
      zIndex='var(--root-z)'
      boxShadow={boxShdw}
    >
      <Header atTop={atTop} bookView={onBookView} background={onBookView ? 'rgb(36, 41, 46)' : 'black'} padding={onBookView ? '14px' : null}/>
      <Flex
        direction='column'
        align='center'
        maxW={pageMaxWidth}
        w='100%'
        m='0 auto'
        h='100%'
        {...props}
      >
        {propsChildren}
      </Flex>
    </StyledFlex>
    <SiteFooter />
  </>
  )
}