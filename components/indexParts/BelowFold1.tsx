import { useContext  } from 'react'
import { Flex, Text, Box } from '@chakra-ui/react'
import styled from '@emotion/styled'
import { MobileContext } from 'contexts/MobileProvider'
import { Fade } from 'react-awesome-reveal'

const Quote = styled.div`
  .blockquote-wrapper {
    display: flex;
    padding: 0 20px;
  }

  /* Blockquote main style */
  .blockquote {
    position: relative;
    max-width: 620px;
    align-self: center;
  }

  /* Blockquote header */
  .blockquote h1 {
    position: relative; /* for pseudos */
    color: #2850e0;
    font-size: 32px;
    font-weight: bold;
    line-height: 1;
    margin: 0;
    border: 2px solid #fff;
    border: solid 2px;
    border-radius:20px;
    padding: 25px;
    line-height: 1.2;
    letter-spacing: -1px;
  }

  /* Blockquote right double quotes */
  .blockquote h1:after {
      content:"";
      position: absolute;
      border: 2px solid #2850e0;
      border-radius: 0 50px 0 0;
      width: 60px;
      height: 60px;
      bottom: -60px;
      left: 50px;
      border-bottom: none;
      border-left: none;
      z-index: 3; 
  }

  .blockquote h1:before {
      content:"";
      position: absolute;
      width: 80px;
      border: 6px solid #ffffff;
      bottom: -3px;
      left: 50px;
      z-index: 2;
  }

  /* increase header size after 600px */
  @media all and (min-width: 600px) {
    .blockquote h1 {
      font-size: 32px;
      line-height: 1.2;
    }

  }

  /* Blockquote subheader */
  .blockquote h4 {
    position: relative;
    color: #000;
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.2;
    margin: 0;
    padding-top: 15px;
    z-index: 1;
    margin-left:150px;
    padding-left:12px;
  }
  
  .blockquote h4:first-letter {
    margin-left:-12px;
  }
`

export default function BelowFold1() {
  const { isMobile } = useContext(MobileContext)

  return (
    <>
      <Box
        m='0 auto 75px auto'
        w='80%'
        minW='270px'
        maxW='630px'
      >
        <Fade direction={isMobile ? 'up' : 'left'} triggerOnce delay={500}>
          <Text textAlign='center' fontFamily='Roboto, sans-serif' fontSize='22px' color='#737a86'>
            Mastering technical deicision making becomes essential as we progress in our careers because from the perspective of the businesses and the users ...
          </Text>
        </Fade>
      </Box>
      <Flex maxW='1120px' direction='column' mb='75px'>
        <Fade direction={isMobile? 'left': 'up'} triggerOnce delay={900}>
          <Flex my='10' direction='column'>
            <Quote>
              <div className="blockquote-wrapper">
                <div className="blockquote">
                  <h1>
                    <span style={{ color: 'rgb(15, 33, 55)' }}></span>Choosing the tools<span style={{ color: 'rgb(15, 33, 55)' }}> to
                      use and the way to use them are </span> the most impactful decisions <span style={{color:'rgb(15, 33, 55)' }}>software developers can make.</span>
                  </h1>
                  <h4>&mdash; Joe<br />The Author <Text as='em' fontFamily='Roboto, sans-serif' fontStyle='italic'>(is it even a quote if I said it myself?)</Text></h4>
                </div>
              </div>
            </Quote>
          </Flex>
        </Fade>
      </Flex>
    </>
  )
}