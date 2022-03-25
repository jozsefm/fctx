import { useContext, useMemo, useState } from 'react'
import { Flex, Text, Image } from '@chakra-ui/react'
import styled from '@emotion/styled'
import { Fade } from 'react-awesome-reveal'
import { secondaryHeaderFs } from 'constants/styles/indexStyles'
import { darkTextColor } from 'constants/styles/commonStyles'
import Atropos from 'atropos/react'
import 'atropos/css/min'
import { MobileContext } from 'contexts/MobileProvider'

const featuresMaxW = { base: '100%', lg: '1200px' }
const FeaturesMb = { base: '50px', md: '260px' }

const FeaturesWrapper = styled(Flex)`
  -webkit-box-pack: justify;
  -webkit-font-smoothing: antialiased;

  .animation-content {
    width: 100%;
    margin: 15px 0px 30px;

    @media screen and (min-width: 48em) {
      width: calc(33.3333% - 15px);
    }

    @media screen and (min-width: 62em) {
      width: calc(33.3333% - 27px);
    }
  }
`

const atroposContainer: any = {
  '.atropos-inner': {
    borderRadius: '20px',
    display: 'flex',
    justifyContent: 'center'
  },
  '.atropos': {
    position: 'relative',
  }
}

const getImageTransform = (current, active, isMobile) => {
  if (current === 0) {
    if (active === 0) {
      return `scale(${isMobile ? 1: 1.8}) translate(${isMobile ? '0px, 0px': '120px, 0px'})`
    }
    if (active === 1) {
      return `scale(${isMobile ? 0.6: 1})${isMobile ? 'translate(0px, 0px)': ''}`
    }
    if (active === 2) {
      return `scale(${isMobile ? 0.6: 1}) translate(${isMobile ? '0px, 0px': '-40px, 0px'})`
    }
  }
  if (current === 1) {
    if (active === 0) {
      return `scale(${isMobile ? 0.6: 1}) translate(${isMobile ? '0px, 0px': '60px, 0px'})`
    }
    if (active === 1) {
      return `scale(${isMobile ? 1: 1.8})`
    }
    if (active === 2) {
      return `scale(${isMobile ? 0.6: 1}) translate(${isMobile ? '0px, 0px': '-60px, 0px'})`
    }
  }
  if (current === 2) {
    if (active === 0) {
      return `scale(${isMobile ? 0.6: 1}) translate(${isMobile ? '0px, -0px': '40px, 0px'})`
    }
    if (active === 1) {
      return `scale(${isMobile ? 0.6: 1})${isMobile ? 'translate(0px, 0px)': ''}`
    }
    if (active === 2) {
      return `scale(${isMobile ? 1: 1.8}) translate(${isMobile ? '0px, 0px': '-120px, 0px'})`
    }
  }
}

const subHeadText = `It used to be hard for software egnineers to go beyond code. Well, not anymore!`

export default function HelpToImages() {
  const { isMobile } = useContext(MobileContext)
  const [ activeImage, setActiveImage ] = useState(1)

  const clickHandler = useMemo(() => {
    return [0,1,2].map(i => () => setActiveImage(i))
  }, [])

  return (
    <>
      <Flex w='100%' align='center' justify='center' direction='column'>
        <Fade direction='left' delay={800} triggerOnce>
          <Text
            fontSize={secondaryHeaderFs}
            fontWeight='500'
            lineHeight='30px'
            mb='150px'
            color={darkTextColor}
            textAlign='center'
            maxW='750px'
            px='18px'
            as='h2'
            letterSpacing='-0.5px'
          >
            {subHeadText}
          </Text>
        </Fade>
      </Flex>
      <Flex w='100%' align='center' justify='center' direction='column'>
        <Text
          fontSize='60px'
          fontWeight='700'
          lineHeight='68px'
          mb='200px'
          color={darkTextColor}
          textAlign='center'
          maxW='920px'
          px='18px'
          as='h2'
          letterSpacing='-0.5px'
        >
          The Full Context Development System will help you to
        </Text>
      </Flex>
      <Flex direction='column' w='100%' mb={FeaturesMb} align='center'>
        <FeaturesWrapper
          wrap='wrap'
          justify='space-between'
          maxW={featuresMaxW}
          w='100%'
          margin='0 auto'
          fontFamily='Roboto, sans-serif'
        >
          <Flex as='button' className='animation-content' zIndex={activeImage === 0 ? 2 : 0} onClick={clickHandler[0]} onMouseOver={clickHandler[0]}>
            <Flex sx={atroposContainer} transition='transform 0.4s ease-out' transform={getImageTransform(0, activeImage, isMobile)} filter={activeImage === 0 ? 'none' : 'grayscale(0.2)'}>
              <Atropos className="atropos">
                <Image w='100%' h='auto' src='/img/marketing/break-sm.jpg' borderRadius='3xl' boxShadow='2xl' objectFit='cover' minH='265px' data-atropos-offset="-5" />
                <Text textAlign='center' w='100%' pos='absolute' top={activeImage === 0 ? '10%' : '40%'} transition='top 0.2s ease-out' zIndex='1' color='white' fontWeight='bold' fontSize='1.5rem' data-atropos-offset="0" textShadow='0 0 8px #000'>Break through the career wall</Text>
                {activeImage === 0
                  ? <>
                    <Flex mb='20px' pos='absolute' bottom='-4%' w='83%' h='42%' bg='#06060663' borderRadius='4px' backdropFilter='blur(3px)' data-atropos-offset="0"/>
                    <Text mb='20px' pos='absolute' bottom='0' w='83%' h='38%' pt='12px' pl='12px' pr='8px' color='white' data-atropos-offset="0" fontSize='0.65rem' textAlign='start' textShadow='0 0 3px #5686ff'>
                      Handling the business side of software development often seems to be a daunting and boring task, yet to advance beyond a certain level
                      we need to get a handle on these things. I created an easy-to-follow <b>system</b> that can guide you through this area. Learning it will give you the necessary tools
                      to progress into the top-tier IT positions.
                    </Text>
                  </>
                  : null}
              </Atropos>
            </Flex>
          </Flex>
          
          <Flex as='button' className='animation-content' zIndex={activeImage === 1 ? 2 : 0} onClick={clickHandler[1]} onMouseOver={clickHandler[1]}>
            <Flex sx={atroposContainer} transition='transform 0.4s ease-out' transform={getImageTransform(1, activeImage, isMobile)} filter={activeImage === 1 ? 'none' : 'grayscale(0.2)'}>
              <Atropos className="atropos">
                <Image w='100%' h='auto' src='/img/marketing/decide-sm.jpg' borderRadius='3xl' boxShadow='2xl' objectFit='cover' minH='265px' data-atropos-offset="-5" maxH='265px' minW='320px'/>
                <Text pos='absolute' top={activeImage === 1 ? '8%' : '40%'} transition='top 0.2s ease-out' zIndex='1' color='white' fontWeight='bold' fontSize='1.5rem' data-atropos-offset="0" textShadow='0 0 8px #000'>Master the highest-level of technical decision making</Text>
                {activeImage === 1
                  ? <>
                    <Flex mb='20px' pos='absolute' bottom='-4%' w='83%' h='42%' bg='#06060663' borderRadius='4px' backdropFilter='blur(3px)' data-atropos-offset="0"/>
                    <Text mb='20px' pos='absolute' bottom='0' w='83%' h='38%' pt='12px' pl='12px' pr='8px' color='white' data-atropos-offset="0" fontSize='0.65rem' textAlign='start' textShadow='0 0 3px #5686ff'>
                      After learning how to design scalable and maintable code the next step is to make sure
                      that our decisions are in-line with the <b>real</b> needs of our projects. You will learn to identify those needs and to choose
                      tech stacks and software architecture that <b>satisfy</b> both the customers and the stakeholders.
                    </Text>
                  </>
                  : null}
              </Atropos>
            </Flex>
          </Flex>
          
          <Flex as='button' className='animation-content' zIndex={activeImage === 2 ? 2 : 0} onClick={clickHandler[2]} onMouseOver={clickHandler[2]}>
            <Flex sx={atroposContainer} transition='transform 0.4s ease-out' transform={getImageTransform(2, activeImage, isMobile)} filter={activeImage === 2 ? 'none' : 'grayscale(0.2)'}>
              <Atropos className="atropos">
                <Image w='100%' h='auto' src='/img/marketing/worlds-sm.jpg' borderRadius='3xl' boxShadow='2xl' objectFit='cover' minH='265px' data-atropos-offset="-5" />
                <Text textAlign='center' w='100%' pos='absolute' top={activeImage === 2 ? '10%' : '40%'} transition='top 0.2s ease-out' zIndex='1' color='white' fontWeight='bold' fontSize='1.5rem' data-atropos-offset="0" textShadow='0 0 8px #000'>Make worlds collide</Text>
                {activeImage === 2
                  ? <>
                    <Flex mb='20px' pos='absolute' bottom='-4%' w='83%' h='42%' bg='#06060663' borderRadius='4px' backdropFilter='blur(3px)' data-atropos-offset="0"/>
                    <Text mb='20px' pos='absolute' bottom='0' w='83%' h='38%' pt='12px' pl='12px' pr='8px' color='white' data-atropos-offset="0" fontSize='0.65rem' textAlign='start' textShadow='0 0 3px #5686ff'>
                      As you gradually learn, topic by topic, how code translates to money you can become the person
                      to bridge the chasm between business and development. Learn to speak the language of <s>gods</s> management and
                      pave the way for the ideal technical changes. Never struggle to sell your ideas to the higher-ups again.
                    </Text>
                  </>
                  : null}
              </Atropos>
            </Flex>
          </Flex>
                  
        </FeaturesWrapper>
      </Flex>
    </>
  )
}
