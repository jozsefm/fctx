import { Flex, Text, List, ListItem, ListIcon, Image } from '@chakra-ui/react'
import { CustomLink } from 'components/CustomLink'
import { sloganFontSize } from 'constants/styleObjects/indexStyleObject'
import { motion, animate, AnimationOptions, MotionStyle, MotionValue, useMotionValue } from 'framer-motion'
import { FunctionComponent, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import styled from '@emotion/styled'
import { MdCheckCircle } from 'react-icons/md'
import { IoMdArrowDropleft, IoMdArrowDropright } from 'react-icons/io'
import { IntersectionObserver as IO } from 'contexts/IntersectionProvider'
import { RevealPath } from 'components/RevealPath'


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

const exploreMaxW = { base: '400px', md: '630px' }
const exploreFs = { base: '16px', md: '20px' }
const devLevelFs = { base: '4rem' }
const devDescFs = { base: '1.5rem' }
const devTextFs = { base: '1.15rem' }

const maxCarousel = 3
const carouselMinH = ['80vh']

export default function BelowFold2() {
  const [ activeCarousel, setActiveCarousel ] = useState(0)

  const nextCarousel = useCallback(() => {
    setActiveCarousel(activeCarousel === maxCarousel ? 0 : activeCarousel + 1 )
  }, [activeCarousel])
  
  const prevCarousel = useCallback(() => {
    setActiveCarousel(activeCarousel === 0 ? maxCarousel : activeCarousel - 1 )
  }, [activeCarousel])

  useEffect(() => {
    setActiveCarousel(0)
  }, [])

  const CarouselOne = useMemo(() => {
    return () =>
      <Flex direction={{ base: 'column', md: 'row' }} maxW='100%' minH='80vh' w='100%' justify='space-between' align='center' pos='relative' key='c1'>
        <Flex width='60%' backgroundImage='url(dev-level/beginner.jpg)' backgroundPosition='70% 80%' backgroundRepeat='no-repeat' minH='inherit' align='flex-start' justify='center'>
          <Text
            mt='150px'
            as='h3'
            textAlign='center'
            fontSize={devLevelFs}
            fontWeight='700'
            color='white'
            lineHeight='1.2'
            letterSpacing='-1px'
            zIndex='1'
          >
            Beginner Developers
          </Text>
        </Flex>
        <Flex pos='absolute' w='100%' h='100%' bg='linear-gradient(90deg, transparent 0%, #212020 60%, #212020 100%)' justify='flex-end'>
          <Flex width='40%' justify='flex-start' px='4%' direction='column' aligb='flex-end'>
            <Text
              mt='160px'
              as='h3'
              textAlign='end'
              fontSize={devDescFs}
              fontWeight='700'
              color='white'
              lineHeight='1.5'
              letterSpacing='-1px'
            >
              Your time is precious. Nobody can learn every mainstream programming language a the same time
            </Text>
            <Text
              mt='50px'
              as='h3'
              textAlign='end'
              fontSize={devTextFs}
              fontWeight='400'
              color='white'
              lineHeight='1.5'
              letterSpacing='-1px'
              ml='30px'
              maxW='86%'
            >
              What you choose will determine the course of your career, the type of jobs you can get and the industry you will work in.
              At least for a while. Also on the job you will learn to think of programming as a tool to get our real tasks done, which is to solve human problems.
              I want to help you get a competitive edge and prepare for that reality early by teaching you how to:
            </Text>
            <Flex w='100%' justify='flex-end' mt='50px'>
              <List color='white' lineHeight='1.4' maxW='78%'>
                <ListItem display='flex'>
                  <ListIcon as={MdCheckCircle} color='#59d543' pos='relative' top='2px' fontSize='1.2rem'/>
                  <Text fontWeight='700'>
                    Choose the technical path that leads to the future you really want 
                  </Text>
                </ListItem>
                <ListItem display='flex' mt='15px'>
                  <ListIcon as={MdCheckCircle} color='#59d543' pos='relative' top='2px' fontSize='1.2rem'/>
                  <Text fontWeight='700'>
                  Write code that helps the final product to sell
                  </Text>
                </ListItem>
                <ListItem display='flex' mt='15px'>
                  <ListIcon as={MdCheckCircle} color='#59d543' pos='relative' top='2px' fontSize='1.2rem'/>
                  <Text fontWeight='700'>
                    Tell if a programming tool is a good fit for a task
                  </Text>
                </ListItem>
                <ListItem display='flex' mt='15px'>
                  <ListIcon as={MdCheckCircle} color='#59d543' pos='relative' top='2px' fontSize='1.2rem'/>
                  <Text fontWeight='700'>
                    Boost your chances of leveling up as a developer  
                  </Text>
                </ListItem>
              </List>
            </Flex>
          </Flex>
        </Flex>
      </Flex>
  }, [])

  const CarouselTwo = useMemo(() => {
    return () =>
    <Flex direction={{ base: 'column', md: 'row' }} maxW='100%' minH='80vh' w='100%' justify='flex-end' align='center' pos='relative' key='c2'>
      <Flex pos='absolute' w='100%' h='100%' bg='linear-gradient(90deg, #212020 0%, #212020 40%, transparent 100%)'>
        <Flex width='40%' justify='flex-start' px='4%' direction='column' align='flex-start'>
          <Text
            mt='160px'
            as='h3'
            textAlign='start'
            fontSize={devDescFs}
            fontWeight='700'
            color='white'
            lineHeight='1.5'
            letterSpacing='-1px'
          >
            You know the basics, it's time to train for mastery
          </Text>
          <Text
            mt='50px'
            as='h3'
            textAlign='start'
            fontSize={devTextFs}
            fontWeight='400'
            color='white'
            lineHeight='1.5'
            letterSpacing='-1px'
          >
            Not much responsibility is handed down to junior developers. Usually you need to follow established guidelines,
            pass the code review of experienced colleagues and demonstrate growth in your skill. Your main focus is technical,
            however you can already start to fill up your resume with impactful contributions to a project's success that will
            help your career progress by leaps and bounds. Learn how to:
          </Text>
          <Flex w='100%' justify='flex-start' mt='50px'>
            <List color='white' lineHeight='1.4' maxW='100%'>
              <ListItem display='flex'>
                <ListIcon as={MdCheckCircle} color='#59d543' pos='relative' top='2px' fontSize='1.2rem'/>
                <Text  fontWeight='700'>
                  See where your code has business implications
                </Text>
              </ListItem>
              <ListItem display='flex' mt='15px'>
                <ListIcon as={MdCheckCircle} color='#59d543' pos='relative' top='2px' fontSize='1.2rem'/>
                <Text fontWeight='700'>
                  Improve the financial performance of the software
                </Text>
              </ListItem>
              <ListItem display='flex' mt='15px'>
                <ListIcon as={MdCheckCircle} color='#59d543' pos='relative' top='2px' fontSize='1.2rem'/>
                <Text  fontWeight='700'>
                  Measure the impact of you work so you can show numbers that impress
                </Text>
              </ListItem>
              <ListItem display='flex' mt='15px'>
                <ListIcon as={MdCheckCircle} color='#59d543' pos='relative' top='2px' fontSize='1.2rem'/>
                <Text  fontWeight='700'>
                  Get prepared to take on the responsibility of a medior/senior developer 
                </Text>
              </ListItem>
            </List>
          </Flex>
        </Flex>
      </Flex>
      <Flex width='60%' backgroundImage='url(dev-level/junior.jpg)' backgroundPosition='50% 70%' backgroundRepeat='no-repeat' minH='inherit' align='flex-start' justify='center'>
        <Text
          mt='150px'
          as='h3'
          textAlign='center'
          fontSize={devLevelFs}
          fontWeight='700'
          color='white'
          lineHeight='1.2'
          letterSpacing='-1px'
          zIndex='1'
        >
          Junior Developers
        </Text>
      </Flex>
    </Flex>
  }, [])

  const CarouselThree = useMemo(() => {
    return () => 
    <Flex direction={{ base: 'column', md: 'row' }} maxW='100%' minH='80vh' w='100%' justify='space-between' align='center' pos='relative' key='c3'>
      <Flex width='60%' backgroundImage='url(dev-level/senior.jpg)' backgroundPosition='50% 80%' backgroundRepeat='no-repeat' minH='inherit' align='flex-start' justify='center'>
        <Text
          mt='150px'
          as='h3'
          textAlign='center'
          fontSize={devLevelFs}
          fontWeight='700'
          color='white'
          lineHeight='1.2'
          letterSpacing='-1px'
          zIndex='1'
        >
          Senior Developers
        </Text>
      </Flex>
      <Flex pos='absolute' w='100%' h='100%' bg='linear-gradient(90deg, transparent 0%, #212020 60%, #212020 100%)' justify='flex-end'>
        <Flex width='40%' justify='flex-start' px='4%' direction='column' align='flex-end'>
          <Text
            mt='160px'
            as='h3'
            textAlign='end'
            fontSize={devDescFs}
            fontWeight='700'
            color='white'
            lineHeight='1.5'
            letterSpacing='-1px'
            maxW='80%'
          >
            Your are a master of writing maintainable, high quality code that scales
          </Text>
          <Text
            mt='50px'
            as='h3'
            textAlign='end'
            fontSize={devTextFs}
            fontWeight='400'
            color='white'
            lineHeight='1.5'
            letterSpacing='-1px'
            maxW='93%'
          >
            You most likely also know that software is essentially a means to an end. In the broadest sense,
            it's an exploration of ways to create value for the business and the customers.
            Our role is to deliver that value unimpeded by
            the implementation on a cost efficient and productive way.
            I will teach you everything you need to know to do that, like:
          </Text>
          <Flex w='100%' justify='flex-end' mt='50px'>
            <List color='white' lineHeight='1.4' maxW='80%'>
              <ListItem display='flex'>
                <ListIcon as={MdCheckCircle} color='#59d543' pos='relative' top='2px' fontSize='1.2rem'/>
                <Text fontWeight='700'>
                  What's the role of software architecture in influencing user satisfaction
                </Text>
              </ListItem>
              <ListItem display='flex' mt='15px'>
                <ListIcon as={MdCheckCircle} color='#59d543' pos='relative' top='2px' fontSize='1.2rem'/>
                <Text fontWeight='700'>
                  The exact ways how the important characteristics of a codebase affect financial results 
                </Text>
              </ListItem>
              <ListItem display='flex' mt='15px'>
                <ListIcon as={MdCheckCircle} color='#59d543' pos='relative' top='2px' fontSize='1.2rem'/>
                <Text fontWeight='700'>
                  Every technical tool you have as a developer to increase the revenue of the company
                </Text>
              </ListItem>
              <ListItem display='flex' mt='15px'>
                <ListIcon as={MdCheckCircle} color='#59d543' pos='relative' top='2px' fontSize='1.2rem'/>
                <Text fontWeight='700'>
                  And consequently preparing you for the next level  
                </Text>
              </ListItem>
            </List>
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  }, [])

  const CarouselFour = useMemo(() => {
    return () => 
    <Flex direction={{ base: 'column', md: 'row' }} maxW='100%' minH='80vh' w='100%' justify='flex-end' align='center' pos='relative' key='c4'>
      <Flex pos='absolute' w='100%' h='100%' bg='linear-gradient(90deg, #212020 0%, #212020 40%, transparent 100%)'>
        <Flex width='40%' justify='flex-start' px='4%' direction='column' align='flex-start'>
          <Text
            mt='160px'
            as='h3'
            textAlign='start'
            fontSize={devDescFs}
            fontWeight='700'
            color='white'
            lineHeight='1.5'
            letterSpacing='-1px'
            maxW='90%'
          >
            Your task is to ensure delivering solutions that meet the real project needs
          </Text>
          <Text
            mt='50px'
            as='h3'
            textAlign='start'
            fontSize={devTextFs}
            fontWeight='400'
            color='white'
            lineHeight='1.5'
            letterSpacing='-1px'
          >
            It's not trivial to find the real needs of a project to begin with,
            nor to translate them to system properties
            but to keep your technical solution aligned with the changing requirements is even harder.
            Communicating our concerns to the rest of the organization can become equally challenging.
            I want to help you tackle these problems by:
          </Text>
          <Flex w='100%' justify='flex-start' mt='50px'>
            <List color='white' lineHeight='1.4' maxW='95%'>
              <ListItem display='flex'>
                <ListIcon as={MdCheckCircle} color='#59d543' pos='relative' top='2px' fontSize='1.2rem'/>
                <Text  fontWeight='700'>
                  Providing 4 guidelines that show how to discover ever technically relevant aspect of the project's environment
                </Text>
              </ListItem>
              <ListItem display='flex' mt='15px'>
                <ListIcon as={MdCheckCircle} color='#59d543' pos='relative' top='2px' fontSize='1.2rem'/>
                <Text fontWeight='700'>
                  Teaching you a simple system to identify the business influence of your solution 
                </Text>
              </ListItem>
              <ListItem display='flex' mt='15px'>
                <ListIcon as={MdCheckCircle} color='#59d543' pos='relative' top='2px' fontSize='1.2rem'/>
                <Text  fontWeight='700'>
                  Introducing a way of working that keeps your decisions aligned with the project needs
                </Text>
              </ListItem>
              <ListItem display='flex' mt='15px'>
                <ListIcon as={MdCheckCircle} color='#59d543' pos='relative' top='2px' fontSize='1.2rem'/>
                <Text  fontWeight='700'>
                  Every connection of our work with the concerns of other professions so you all can speak the same language 
                </Text>
              </ListItem>
            </List>
          </Flex>
        </Flex>
      </Flex>
      <Flex width='60%' backgroundImage='url(dev-level/lead.jpg)' backgroundPosition='80% 60%' backgroundRepeat='no-repeat' minH='inherit' align='flex-start' justify='center'>
        <Text
          mt='150px'
          as='h3'
          textAlign='center'
          fontSize={devLevelFs}
          fontWeight='700'
          color='white'
          lineHeight='1.2'
          letterSpacing='-1px'
          zIndex='1'
        >
          Lead Developers
        </Text>
      </Flex>
    </Flex>
  }, [])

  return (
    <>
      <Flex direction='column' align='center' minH='1000px' w='100%' maxW='1920px'>
        <Text
          as='h3'
          mt='20px'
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
        <Flex direction='column'>
          <Text
            fontSize={exploreFs}
            fontWeight='500'
            lineHeight='28px'
            letterSpacing='-0.5px'
            mb='120px'
            maxW={exploreMaxW}
            color='rgb(15, 33, 55)'
            textAlign='center'
            px='15px'
          >
            And there are many stages only you as a developer can prepare the product to pass successfully. Yes, even beyond the CI/CD pipeline. Let's explore it together!
            <br /><br /> Here's why <CustomLink color='blue.500' to='#beginner'>beginner</CustomLink>, <CustomLink color='blue.500' to='#junior'>junior</CustomLink>, <CustomLink color='blue.500' to='#senior'>senior</CustomLink> and <CustomLink color='blue.500' to='#lead'>lead</CustomLink> developers
            or <CustomLink color='blue.500' to='#owner'>business owners</CustomLink> might want to do that.
          </Text>
        </Flex>
        <Flex direction={{ base: 'column', md: 'row' }} w='100%' pos='absolute' zIndex='-1' justify='space-between' px={{ base: '20px', md: '150px' }} maxW='1920px'>
          <Image src='/code.svg' maxW='120px' />
          <IO w='100%' position='relative' align='flex-end'>
            <RevealPath>
              <Flex w='100%' h='300px' bg='white' zIndex='1' />
            </RevealPath>
            <Image src='/path8.svg' w='100%' pos='absolute' top='-125%' zIndex='-1' />
          </IO>
           <Image src='/money.svg' maxW='120px' />
        </Flex>

        <CarouselSection
          direction='column'
          mb='150px'
          position='relative'
          minH='700px'
          maxH='810px'
          w='100%'
          pointerEvents='auto'
        >
          <Flex
            as='button'
            onClick={prevCarousel}
            backgroundColor='#0000003d'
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
            top='calc(50% - 25px)'
            zIndex='1'
          >
            <IoMdArrowDropleft fontSize='1.2em'/>
          </Flex>
          <Flex
            as='button'
            onClick={nextCarousel}
            backgroundColor='#0000003d'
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
            top='calc(50% - 25px)'
            zIndex='1'
          >
            <IoMdArrowDropright fontSize='1.2em'/>
          </Flex>
          <Flex w='100%' minH={carouselMinH}>
            <VirtualizedPage index={activeCarousel}>
              {({ index }) => {
                if (index === 0) return <CarouselOne />
                if (index === 1) return <CarouselTwo />
                if (index === 2) return <CarouselThree />
                if (index === 3) return <CarouselFour />
              }}
            </VirtualizedPage>
          </Flex>
          <Flex w='100%' h='20px' align='center' justify='center' pos='absolute' bottom='20px'>
            <Flex as='button' w='25px' h='10px' borderRadius='5px' bg={activeCarousel === 0 ? '#ffffff89' : '#e6e6e622'} mr='10px'/>
            <Flex as='button' w='25px' h='10px' borderRadius='5px' bg={activeCarousel === 1 ? '#ffffff89' : '#e6e6e622'} mr='10px'/>
            <Flex as='button' w='25px' h='10px' borderRadius='5px' bg={activeCarousel === 2 ? '#ffffff89' : '#e6e6e622'} mr='10px'/>
            <Flex as='button' w='25px' h='10px' borderRadius='5px' bg={activeCarousel === 3 ? '#ffffff89' : '#e6e6e622'}/>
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