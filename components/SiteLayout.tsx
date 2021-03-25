import { useEffect, useMemo } from 'react'
import { Flex } from '@chakra-ui/react'
import styled from '@emotion/styled'
import Header from './Header'
import { useRouter } from 'next/router'

const wavyPaths = ['/', '/signup']

const WaveContainer = styled.div`
  pointer-events: none;

  .custom-shape-divider-bottom {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    overflow: hidden;
    line-height: 0;
    transform: rotate(180deg);
  }

  .custom-shape-divider-bottom svg {
    position: relative;
    display: block;
    width: calc(103% + 1.3px);
    height: 161px;
  }

  .custom-shape-divider-bottom .shape-fill {
    fill: #FFFFFF;
  }
`
const headerBackground = {
  background: 'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 40%, rgba(51,51,51,1) 100%)'
}

const defaultHeaderBackground = {
  background: 'black'
}

export default function SiteLayout(props) {
  const router = useRouter()
  const { isWavy, pageMaxWidth, width } = useMemo(() => {
    return {
      isWavy: wavyPaths.includes(router.pathname),
      pageMaxWidth: { xl: router.pathname === '/signup' ? '100%' : '1200px' },
      width: { xl: router.pathname === '/signup' ? '100%' : null }
    }
  }, [router.pathname])

  return (
    <Flex
      direction='column'
      align='center'
      w='100%'
      h={isWavy ? '42vh' : '99.5px'}
      m='0 auto'
      {...(isWavy ? headerBackground : defaultHeaderBackground)}
      
    >
      <Header />
      <Flex
        direction='column'
        align='center'
        maxW={pageMaxWidth}
        w={width}
        m='0 auto'
        {...props}
      >
        {props.children}
      </Flex>
      {isWavy && <WaveContainer>
        <div className="custom-shape-divider-bottom">
          <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="shape-fill"></path>
          </svg>
        </div>
      </WaveContainer>}
    </Flex>
  )
}