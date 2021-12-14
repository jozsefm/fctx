import { Flex, Text, List, ListItem, ListIcon } from '@chakra-ui/react'
import { CustomLink } from 'components/CustomLink'
import { secondaryHeaderFs, sloganFontSize } from 'constants/styleObjects/indexStyleObject'
import { IntersectionObserver as IO } from 'contexts/IntersectionProvider'
import { motion, animate, AnimationOptions, MotionStyle, MotionValue, useMotionValue, useTransform, useViewportScroll } from 'framer-motion'
import { FunctionComponent, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import styled from '@emotion/styled'
import { RevealBox } from 'components/RevealBox'
import { MdCheckCircle } from 'react-icons/md'
import { IoMdArrowDropleft, IoMdArrowDropright } from 'react-icons/io'


const carouselControlHoverStyles = {
  backgroundColor: 'var(--chakra-colors-blackAlpha-500)',
  color: '#ffffff'
}

export const closeExplanationActiveStyles = {
  boxShadow: 'var(--chakra-shadows-outline)'
}

const CarouselSection = styled(Flex)`
  overflow: hidden;
`

const exploreMaxW = { base: '400px', md: '700px' }

const carouselSecondaryW = ['305px']

const carouselVariants = {
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      x: {
        type: 'tween',
        ease: 'easeIn',
        duration: 0.3,
        delay: 0.5,
      },
      default: {
        duration: 0.3,
        delay: 0.5,
      },
    }
  },
  hidden: {
    x: 400,
    opacity: 0,
    
  },
  leave: {
    x: -400,
    opacity: 0,
    transition: {
      x: {
        type: 'tween',
        ease: 'easeOut',
        duration: 0.2
      },
      default: {
        duration: 0.2
      },
    }
  }
}

const maxCarousel = 2
const featuresW = ['100%']
const carouselWrapMaxW = ['345px']
const carouselWrapPaddingL = ['20px']
const carouselMinH = ['600px']
const opacityRange: any = [0, 1]
const yOpacityRange = [200, 0]

export default function BelowFold2() {
  const [windowHeight, setWindowHeight] = useState(0)
  const [ activeCarousel, setActiveCarousel ] = useState(0)
  const { scrollY } = useViewportScroll()

  useEffect(() => {
    const setValues = () => {
      setWindowHeight(window.innerHeight)
    }

    setValues()
    document.addEventListener('load', setValues)
    window.addEventListener('resize', setValues)

    return () => {
      document.removeEventListener('load', setValues)
      window.removeEventListener('resize', setValues)
    }
  }, [])

  const opacity = useTransform(
    scrollY,
    yOpacityRange,
    opacityRange
  )
  
  const nextCarousel = useCallback(() => {
    setActiveCarousel(activeCarousel === maxCarousel ? 0 : activeCarousel + 1 )
  }, [activeCarousel])
  
  const prevCarousel = useCallback(() => {
    setActiveCarousel(activeCarousel === 0 ? maxCarousel : activeCarousel - 1 )
  }, [activeCarousel])

  const CarouselOne = useMemo(() => {
    return () => <IO key='c1'>
        <Flex direction='column' maxW={carouselWrapMaxW} pl={carouselWrapPaddingL} m='0 auto'>
          <Flex direction='column' align='flex-start'>
            <Text
              fontSize='2.4rem'
              fontWeight='700'
              fontFamily='Inter,sans-serif'
              letterSpacing='0.02rem'
              mt='55px'
              textAlign='start'
              color='#64acff'
            >
              Fully understand
            </Text>
            <Text
              fontSize='1.85rem'
              fontWeight='700'
              fontFamily='Inter,sans-serif'
              letterSpacing='0.02rem'
              color='rgba(52, 61, 72, 0.8);'
              textAlign='start'
              w={carouselSecondaryW}
            >
              how developer decisions affect
            </Text>
          </Flex>
          <List
            fontSize='1.2rem'
            fontWeight='400'
            fontFamily='Inter,sans-serif'
            color='rgba(52, 61, 72, 0.8);'
            mt='60px'
            w={carouselSecondaryW}
            spacing={2.5}
            textAlign='start'
            pl='40px'
          >
            <ListItem><ListIcon as={MdCheckCircle} color='#64acff' />User satisfaction</ListItem>
            <ListItem><ListIcon as={MdCheckCircle} color='#64acff' />Delivery performance</ListItem>
            <ListItem><ListIcon as={MdCheckCircle} color='#64acff' />Financial success</ListItem>
          </List>
          <Text
            fontSize='1.5rem'
            
            fontFamily='Inter,sans-serif'
            color='rgba(52, 61, 72, 0.8);'
            mt='60px'
            mb='60px'
            w={carouselSecondaryW}
            textAlign='start'
          >
            So you can make <Text
              as='span'
              color='rgba(52, 61, 72, 0.8);'
              textDecoration='underline'
            >rock solid</Text> technical choices big and small
          </Text>
        </Flex>
    </IO>
  }, [carouselSecondaryW, carouselWrapMaxW, carouselWrapPaddingL])

  const CarouselTwo = useMemo(() => {
    return () => <IO key='c2'>
        <Flex direction='column' maxW={carouselWrapMaxW} pl={carouselWrapPaddingL} m='0 auto'>
          <Flex direction='column' align='flex-start'>
            <Text
              fontSize='2.4rem'
              fontWeight='700'
              fontFamily='Inter,sans-serif'
              letterSpacing='0.02rem'
              mt='55px'
              textAlign='start'
              color='#8b6bff'
            >
              Gain a unique
            </Text>
            <Text
              fontSize='1.85rem'
              fontWeight='700'
              fontFamily='Inter,sans-serif'
              letterSpacing='0.02rem'
              color='rgba(52, 61, 72, 0.8);'
              textAlign='start'
              w={carouselSecondaryW}
            >
              perspective on development that's
            </Text>
          </Flex>
          <List
            fontSize='1.2rem'
            fontWeight='400'
            fontFamily='Inter,sans-serif'
            color='rgba(52, 61, 72, 0.8);'
            mt='60px'
            w={carouselSecondaryW}
            spacing={2.5}
            textAlign='start'
            pl='15px'
          >
            <ListItem><ListIcon as={MdCheckCircle} color='#8b6bff' />The own of the best seniors</ListItem>
            <ListItem><ListIcon as={MdCheckCircle} color='#8b6bff' />Never been formalized</ListItem>
            <ListItem><ListIcon as={MdCheckCircle} color='#8b6bff' />A key to career progress</ListItem>
          </List>
          <Text
            fontSize='1.5rem'
            fontWeight='400'
            fontFamily='Inter,sans-serif'
            color='rgba(52, 61, 72, 0.8);'
            mt='60px'
            mb='60px'
            w={carouselSecondaryW}
            textAlign='start'
          >
            So you can deliver <Text
              as='span'
              color='rgba(52, 61, 72, 0.8);'
              textDecoration='underline'
            >better solutions</Text> to the real business problems.
          </Text>
        </Flex>
    </IO>
  }, [carouselSecondaryW, carouselWrapMaxW, carouselWrapPaddingL])

  const CarouselThree = useMemo(() => {
    return () => <IO key='c3'>
        <Flex direction='column' maxW={carouselWrapMaxW} pl={carouselWrapPaddingL} m='0 auto'>
          <Flex direction='column' align='flex-start'>
            <Text
              fontSize='2.2rem'
              fontWeight='700'
              fontFamily='Inter,sans-serif'
              letterSpacing='0.02rem'
              mt='55px'
              textAlign='start'
              color='#45d940'
            >
              Learn the timeless
            </Text>
            <Text
              fontSize='1.85rem'
              fontWeight='700'
              fontFamily='Inter,sans-serif'
              letterSpacing='0.02rem'
              color='rgba(52, 61, 72, 0.8);'
              textAlign='start'
              w={carouselSecondaryW}
            >
              and technology independent aspects of the
            </Text>
          </Flex>
          <List
            fontSize='1.2rem'
            fontWeight='400'
            fontFamily='Inter,sans-serif'
            color='rgba(52, 61, 72, 0.8);'
            mt='60px'
            w={carouselSecondaryW}
            spacing={2.5}
            textAlign='start'
            pl='35px'
          >
            <ListItem><ListIcon as={MdCheckCircle} color='#45d940' />Development process</ListItem>
            <ListItem><ListIcon as={MdCheckCircle} color='#45d940' />Programming tools</ListItem>
            <ListItem><ListIcon as={MdCheckCircle} color='#45d940' />Business environment</ListItem>
          </List>
          <Text
            fontSize='1.5rem'
            fontWeight='400'
            fontFamily='Inter,sans-serif'
            color='rgba(52, 61, 72, 0.8);'
            mt='60px'
            mb='60px'
            w={carouselSecondaryW}
            textAlign='start'
          >
            So you can become <Text
              as='span'
              color='rgba(52, 61, 72, 0.8);'
              textDecoration='underline'
            >more productive</Text> regardless the tools you use
          </Text>
        </Flex>
    </IO>
  }, [carouselSecondaryW, carouselWrapMaxW, carouselWrapPaddingL])

  return (
    <>
      <Flex direction='column' align='center' minH='1000px'>
        <Text
          as='h3'
          mb='35px'
          textAlign='center'
          fontSize={sloganFontSize}
          fontWeight='700'
          color='rgb(15, 33, 55)'
          lineHeight='1.2'
          letterSpacing='-1px'
          maxW='700px' 
          >
          It's a long way that leads from source code to a bank account
        </Text>
        <Text
          fontSize={secondaryHeaderFs}
          fontWeight='700'
          lineHeight='24px'
          mb='30px'
          maxW={exploreMaxW}
          color='#000'
          textTransform='uppercase'
          textAlign='center'
          px='15px'
        >
          Here's how <CustomLink to='#beginner'>beginner</CustomLink>, <CustomLink to='#junior'>junior</CustomLink>, <CustomLink to='#senior'>senior</CustomLink> and <CustomLink to='#lead'>lead</CustomLink> developers
          or <CustomLink to='#owner'>business owners</CustomLink> can benefit from exploring it
        </Text>

        {/* <Flex direction='column' w={featuresW} overflow='hidden' justify='center' align='center' m='-1px 0 0 0' p='15px 0 15px 0' bg='#212020'>
          <CarouselOne />
        </Flex>
        <Flex direction='column' w={featuresW} overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#585858'>
          <CarouselTwo />
        </Flex>
        <Flex direction='column' w={featuresW} overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#212020'>
          <CarouselThree />
        </Flex> */}
        <CarouselSection
          direction='column'
          mb='150px'
          backgroundColor='#212020'
          position='relative'
          minH='90vh'
          w='100%'
          pointerEvents='auto'
        >
          <Flex
            as='button'
            onClick={nextCarousel}
            backgroundColor='#FFFFFF24'
            h='40px'
            w='40px'
            borderRadius='50%'
            justifyContent='center'
            alignItems='center'
            color='rgb(234, 234, 234)'
            _hover={carouselControlHoverStyles}
            _active={closeExplanationActiveStyles}
            _focus={closeExplanationActiveStyles}
            pos='absolute'
            right='10px'
            top='calc(50% + 50px)'
            zIndex='1'
          >
            <IoMdArrowDropright fontSize='1.2em'/>
          </Flex>
          <Flex
            as='button'
            onClick={prevCarousel}
            backgroundColor='#FFFFFF24'
            h='40px'
            w='40px'
            borderRadius='50%'
            justifyContent='center'
            alignItems='center'
            color='rgb(234, 234, 234)'
            _hover={carouselControlHoverStyles}
            _active={closeExplanationActiveStyles}
            _focus={closeExplanationActiveStyles}
            pos='absolute'
            left='10px'
            top='calc(50% + 50px)'
            zIndex='1'
          >
            <IoMdArrowDropleft fontSize='1.2em'/>
          </Flex>
          <Flex w='100%' minH={carouselMinH}>
            <VirtualizedPage index={activeCarousel}>
              {({ index }) => {
                if (index === 0) return <CarouselOne />
                if (index === 1) return <CarouselTwo />
                if (index === 2) return <CarouselThree />
              }}
            </VirtualizedPage>
          </Flex>
          <Flex w='100%' h='20px' align='center' justify='center' mb='40px'>
            <Flex as='button' w='25px' h='10px' borderRadius='5px' bg={activeCarousel === 0 ? '#000' : '#FFFFFF24'} mr='10px'/>
            <Flex as='button' w='25px' h='10px' borderRadius='5px' bg={activeCarousel === 1 ? '#000' : '#FFFFFF24'} mr='10px'/>
            <Flex as='button' w='25px' h='10px' borderRadius='5px' bg={activeCarousel === 2 ? '#000' : '#FFFFFF24'}/>
          </Flex>
        </CarouselSection>
      </Flex>
    </>
  )
}

const range = [-1, 0, 1];

const containerStyle: MotionStyle = {
  width: '100%',
  height: '100%',
  overflowX: 'hidden',
};

const transition: AnimationOptions<any> = {
  type: 'spring',
  bounce: 0,
};


interface PageProps {
  index: number
  renderPage: (props: { index: number }) => JSX.Element
  x: MotionValue
  clientWidth: any //it's only used here to have something to trigger a rerender when the clientWidth changes
}

const pageStyle: MotionStyle = {
  position: 'absolute',
  width: '100%',
  height: '100%',
};

export const Page: FunctionComponent<PageProps> = ({ index, renderPage, x, clientWidth }) => {
  const child = useMemo(() => renderPage({ index }), [index, renderPage]);

  return (
    <motion.div
      style={{
        ...pageStyle,
        maxWidth: clientWidth,
        x,
        left: `${index * 100}%`,
        right: `${index * 100}%`,
      }}
    >
      {child}
    </motion.div>
  );
};

const VirtualizedPage = ({ children, index }) => {
  const [ clientWidth, setClientWidth ] = useState(0)
  const x = useMotionValue(0)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const setValues = () => {
      setClientWidth(containerRef.current?.clientWidth)
    }

    setValues()
    document.addEventListener('load', setValues)
    window.addEventListener('resize', setValues)

    return () => {
      document.removeEventListener('load', setValues)
      window.removeEventListener('resize', setValues)
    }
  }, [containerRef])

  const calculateNewX = useCallback(() => -index * (clientWidth), [index, clientWidth])

  useEffect(() => {
    const controls = animate(x, calculateNewX(), transition)
    return controls.stop;
  }, [index])

  return (
    <motion.div ref={containerRef} style={containerStyle}>
      {range.map((rangeValue) => {
        return (
          <Page
            key={rangeValue + index}
            x={x}
            index={rangeValue + index}
            renderPage={children}
            clientWidth={clientWidth}
          />
        )
      })}
    </motion.div>
  );
};