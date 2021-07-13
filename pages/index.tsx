import { Ref, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { Flex, Heading, List, ListIcon, ListItem, Text, Button, Icon, useColorModeValue, Box, Center, Stack, Divider, Link } from '@chakra-ui/react'
import { CheckIcon } from '@chakra-ui/icons'
import styled from '@emotion/styled'
import { motion, useMotionValue } from 'framer-motion'
import Image from 'next/image'
import NextLink from 'next/link'
import Head from 'components/Head'
import { UserContext } from 'contexts/UserProvider'
import { RevealBox } from 'components/RevealBox'
import { IntersectionObserver } from 'contexts/IntersectionProvider'
import { BackgroundContext } from 'contexts/BackgroundProvider'
import { CgPlayButtonO } from 'react-icons/cg'
import { VscCalendar } from 'react-icons/vsc'

const fontSizes = ['2.7rem', '2.9rem', '65px', '80px']
const headingLh = ['2.8rem', '3.1rem', '68px', '83px']
const headingTextStyles = {
  ['-webkit-background-clip']: 'text',
  ['background-clip']: 'text',
  ['-webkit-box-decoration-break']: 'clone',
  ['box-decoration-break']: 'clone',
  ['-webkit-text-fill-color']: 'transparent',
}
const headingMts = {base: null, lg: '25px'}
const spacerHeights = ['100px', '200px', '200px']
const spacerMts = ['0', '30px', '30px']
const featuresW = ['100%']

const personalFeatures = ['Lifetime Online Access', 'Membership in the Community', 'The Right to Contribute', 'All Future Updates']
const organizationFeatures = ['Flexible Team Sizing', 'Management Capabilities', 'Lifetime Online Access', 'All Future Updates']

export default function Index() {
  const { user } = useContext(UserContext)
  const { setBgView } = useContext(BackgroundContext)

  useEffect(() => {
    setBgView('index')
  }, [])

  return (
    <>
      <Head />
      {!user.loggedIn && (
        <Flex
          h='auto'
          w='100%'
          bg='transparent'
          direction='column'
          align='center'
          fontFamily='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Oxygen,Ubuntu,Cantarell,Fira Sans,Droid Sans,Helvetica Neue,sans-serif'
        >
          <Heading
            maxW='1200px'
            as='h1'
            mt={headingMts}
            color='transparent'
            textAlign='center'
            letterSpacing='1px'
            lineHeight={headingLh}
            fontFamily='Inter, sans-serif'
            fontSize={fontSizes}
            fontWeight='700'
            textDecoration='none'
            bg='linear-gradient(-70deg,#a2facf,#64acff)'
            bgClip='text'
            {...(headingTextStyles)}
          >
            Full Context Software Development
          </Heading>
          <Flex h={spacerHeights} mt={spacerMts} justify='center' align='center' zIndex='1'></Flex>
          <Text textAlign='start' fontSize='1.9rem' color='#000' fontWeight='700' lineHeight='1.1' m='0 auto 35px auto' w='65%' minW='270px' pos='relative' left='10px'>
            The programmer's <br /> guide to <Text as='span' color='#1779ea'>optimal</Text> tech decisions
          </Text>

          <Button pointerEvents='auto' variant='outline' colorScheme='blue' textAlign='center' color='#fff' fontWeight='500' fontSize='1rem' mb='15px' boxShadow='0px 5px 15px 0px #c1c1c1' bg='#1779ea' border='none' minW='200px'>
            START RIGHT NOW
          </Button>
          <Button pointerEvents='auto' variant='outline' colorScheme='blue' textAlign='center' color='#000' fontWeight='500' fontSize='1rem' mb='20px' boxShadow='0px 5px 15px 0px #c1c1c1' minW='199px'>
            <Link href='/book' as={NextLink}>READ FREE CHAPTERS</Link>
          </Button>
          <Text textAlign='center' fontSize='1.1rem' color='#000' lineHeight='1.6rem' w='80%'  mb='5px'>
            or
          </Text>
          <Icon as={CgPlayButtonO} fontSize='4rem' color='#2b6cb094' mb='15px'/>
          <Text textAlign='center' fontSize='1.3rem' color='#000' lineHeight='1.6rem' w='80%' mb='30px'>
            Watch the intro
          </Text>

          <Text textAlign='center' fontSize='1.4rem' color='#000' fontWeight='700' lineHeight='1.1' mb='35px' w='80%' minW='265px' >
            Who on Earth needs help with making tech decisions? 
          </Text>

          <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='30px' w='90%' p='0 20px' fontFamily='Roboto, georgia, serif'>
            The default obesession of most developers is to find the <Text as='span' fontStyle='italic'>best</Text> programming tools and techniques, that make life easy for everyone involved.
          </Text>
          <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='30px' w='90%' p='0 20px' fontFamily='Roboto, georgia, serif'>
            The problem is that <Text as='span' fontStyle='italic'>our definition</Text> of best, is <Text as='span' textDecor='underline'>not always aligned</Text> with what's best for the product or the users or the organization.
          </Text>

          <Text textAlign='start' fontSize='1.6rem' color='#000' fontWeight='700' lineHeight='1.1' mb='30px' w='90%' minW='260px' padding='0 0 0 20px' >
            That's why we need to have a <Text as='span' color='#1779ea'>Full Context</Text> view of our work to do even better <Text as='span' fontSize='1.4rem'>💪</Text>
          </Text>

          <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='30px' w='90%' p='0 20px' fontFamily='Roboto, georgia, serif'>
            We provide technical solutions to humans problems, yet <Text as='span' textDecor='underline'>nobody taught us</Text> how
            software design influences human factors like the market perception of the product, user satisfaction or organizational effectiveness.
          </Text>

          <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='30px' w='90%' p='0 20px' fontFamily='Roboto, georgia, serif'>
            Consequently we were unaware of the full set of tools we have to <Text as='span' fontStyle='italic'>optimize business results</Text>.
          </Text>

          <Text textAlign='center' fontSize='1.75rem' color='#000' fontWeight='700' lineHeight='1.1' w='90%' mb='40px' decoration='underline'>
            Until now
          </Text>

          <Flex direction='column' w={featuresW} overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#212020'>
            <IntersectionObserver>
              <RevealBox delayOrder={0}>
                <Flex justify='center' align='center' m='50px 0 40px 0' direction='column'>
                  <Text textAlign='start' fontSize='1.75rem' color='white' fontWeight='700' lineHeight='1.1' mb='40px' w='80%' minW='260px' padding='0 0 0 20px'>
                    From the Full Context Sofware Development <Text as='span' color='blue.500'>online book</Text> you can learn exactly that and much more ...
                  </Text>
                  
                  <Button pointerEvents='auto' variant='outline' colorScheme='blue' textAlign='center' color='#fff' fontWeight='500' fontSize='0.9rem' mb='40px' boxShadow='0px 5px 15px 0px #000' minW='199px'>
                    CHECK THE TABLE OF CONTENTS
                  </Button>

                  <Text textAlign='start' fontSize='16px' color='#fff' lineHeight='1.3' mb='30px' w='72%' minW='285px' p='0 20px' fontFamily='Roboto, georgia, serif'>
                    The material will equip you with an invaluable mindset and practical tools to handle technical questions of any scale by teaching you:
                  </Text>
                </Flex>
              </RevealBox>
            </IntersectionObserver>
          </Flex>
          <Flex direction='column' w={featuresW} overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#fff'>
            <IntersectionObserver>
              <RevealBox delayOrder={0}>
                <Flex justify='center' align='center' mt='30px' direction='column'>
                  <Text textAlign='center' fontSize='1.5rem' lineHeight='1.1' mb='10px' >
                    💳 + <Text as='span' fontSize='1.3rem' >👨‍💻</Text>
                  </Text>
                  <Text textAlign='start' fontSize='1.75rem' color='#000' fontWeight='700' lineHeight='1.1' mb='25px' w='90%' maxW='330px' pl='20px'>
                    What is business value for a software engineer
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='25px' w='70%' minW='292px' fontFamily='Roboto, georgia, serif'>
                    and what are the specific things only you can do to deliver it.
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='30px' w='70%' minW='292px' fontFamily='Roboto, georgia, serif'>
                    To help you create results that will improve the bottom line and gain you recognition.
                  </Text>
                </Flex>
              </RevealBox>
            </IntersectionObserver>
          </Flex>
          <Divider orientation='horizontal' borderColor='#c7c7c7' w='86%'/>
          <Flex direction='column' w={featuresW} overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#fff'>
            <IntersectionObserver>
              <RevealBox delayOrder={0}>
                <Flex justify='center' align='center' mt='20px' direction='column'>
                  <Text textAlign='center' fontSize='1.3rem' lineHeight='1.1' mb='10px' >
                    ⛩️ + 📊
                  </Text>
                  <Text textAlign='center' fontSize='1.75rem' color='#000' fontWeight='700' lineHeight='1.1' mb='25px' w='85%'>
                    The 5 APIs to the business environment
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='25px' w='70%' minW='292px' fontFamily='Roboto, georgia, serif'>
                    Our gateways to influence the: Financial, User, Product, Organization and Developer aspects of the work.
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='30px' w='70%' minW='292px' fontFamily='Roboto, georgia, serif'>
                    To give you the confidence that comes with knowing all relevant factors for making tech decisions of any size.
                  </Text>
                </Flex>
              </RevealBox>
            </IntersectionObserver>
          </Flex>
          <Divider orientation='horizontal' borderColor='#c7c7c7' w='86%'/>
          <Flex direction='column' w={featuresW} overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#fff'>
            <IntersectionObserver>
              <RevealBox delayOrder={0}>
                <Flex justify='center' align='center' mt='20px' direction='column'>
                  <Text textAlign='center' fontSize='1.3rem' lineHeight='1.1' mb='10px' >
                    ⌛ + 🛠️
                  </Text>
                  <Text textAlign='center' fontSize='1.75rem' color='#000' fontWeight='700' lineHeight='1.1' mb='25px' w='85%'>
                    The timeless and technology independent properties
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='25px' w='70%' minW='292px' fontFamily='Roboto, georgia, serif'>
                    of any codebase, software product, system architecture and IT platform, plus their effects on the likelyhood of project success.
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='30px' w='70%' minW='292px' fontFamily='Roboto, georgia, serif'>
                    So you can become more productive regardless the tools you use now or in the future.
                  </Text>
                </Flex>
              </RevealBox>
            </IntersectionObserver>
          </Flex>
          <Divider orientation='horizontal' borderColor='#c7c7c7' w='86%'/>
          <Flex direction='column' w={featuresW} overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#fff'>
            <IntersectionObserver>
              <RevealBox delayOrder={0}>
                <Flex justify='center' align='center' mt='20px' direction='column'>
                  <Text textAlign='center' fontSize='1.3rem' lineHeight='1.1' mb='10px' >
                    🗺️ + 👨‍🔧
                  </Text>
                  <Text textAlign='center' fontSize='1.75rem' color='#000' fontWeight='700' lineHeight='1.1' mb='25px' w='85%'>
                    Practical ways to apply this knowledge
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='30px' w='70%' minW='292px' fontFamily='Roboto, georgia, serif'>
                    in the everyday programming work, high level decision making or when you need to convince a manager.
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='30px' w='70%' minW='292px' fontFamily='Roboto, georgia, serif'>
                    To ensure that whole projects can be executed while keeping a laser focus on the real value of our work.
                  </Text>
                </Flex>
              </RevealBox>
            </IntersectionObserver>
          </Flex>
          <Divider orientation='horizontal' borderColor='#c7c7c7' w='86%'/>
          <Flex direction='column' w={featuresW} overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#fff'>
            <IntersectionObserver>
              <RevealBox delayOrder={0}>
                <Flex justify='center' align='center' mt='20px' direction='column'>
                  <Text textAlign='center' fontSize='1.8rem' lineHeight='1.1' mb='10px' >
                    📖
                  </Text>
                  <Text textAlign='center' fontSize='1.75rem' color='#000' fontWeight='700' lineHeight='1.1' mb='25px' w='85%'>
                    In 250+ pages <br/> and 14 chapters
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='30px' w='70%' minW='292px' fontFamily='Roboto, georgia, serif'>
                    Exploring these topics <Text as='span' fontStyle='italic'>(and more)</Text> in detail using a developer focused approach. Building up the Full Context Development system as we go,
                    laying down axioms and inventing new terms while teaching you how to master development itself.
                  </Text>
                </Flex>
              </RevealBox>
            </IntersectionObserver>
          </Flex>
          <Flex direction='column' w={featuresW} overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#212020' pos='relative'>
            <Flex pos='absolute' top='0' w='0' h='0' borderLeft='12px solid transparent' borderRight='12px solid transparent' borderTop='12px solid white' />
            <Flex justify='center' align='center' m='50px 0 40px 0' direction='column'>
              <Text textAlign='center' fontSize='1rem' color='#fff' fontWeight='700' lineHeight='1.1' mb='15px'>
                Get the book
              </Text>
              <Text textAlign='center' fontSize='2rem' color='#fff' fontWeight='700' lineHeight='1.1' mb='15px'>
                Pricing
              </Text>
              <Text textAlign='center' fontSize='1.5rem' color='blue.500' fontWeight='700' lineHeight='1.1' mb='25px' w='80%' fontStyle='italic' >
                50% Early Access Discount until November 2021
              </Text>
              <DragSlider>
                <Card
                  key='personal'
                  title='Personal'
                  features={personalFeatures}
                  first />
                <Card
                  key='team'
                  title='Organization'
                  features={organizationFeatures}
                />
              </DragSlider>
            </Flex>
          </Flex>
          <Flex direction='column' w={featuresW} overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#fff'>
            <Flex justify='center' align='center' mb='40px' direction='column'>
              <Text textAlign='center' fontSize='1.75rem' color='#000' fontWeight='700' lineHeight='1.1' mb='30px' w='90%' minW='260px' mt='30px'>
                About the author
              </Text>
              <Box mb='30px'>
                <Image width='180px' height='180px' priority src='/joe4.jpg' alt='A Picture of Joe the author - he looks handsome and radiates of development expertiese xD'/>
              </Box>
              <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='10px' w='90%' minW='292px' p='0 20px' fontFamily='Roboto, georgia, serif'>
                Hi! I'm Joe, a former Lead Frontend Developer.
              </Text>
              <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='10px' w='90%' minW='292px' p='0 20px' fontFamily='Roboto, georgia, serif'>
                I have been delivering web based projects since 2014 in various roles.
              </Text>
              <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='10px' w='90%' minW='292px' p='0 20px' fontFamily='Roboto, georgia, serif'>
                When I first started to prepare for applying to a lead position,
                I realized there's a burning lack of material that helps a newcomer getting into technical leadership, so I decided to fill that gap.
              </Text>
              <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='20px' w='90%' minW='292px' p='0 20px' fontFamily='Roboto, georgia, serif'>
                While on the task I also realized there's no established system that practicing leaders use in our industry to align tech decisions with
                expected business outcomes.
              </Text>
              <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='20px' w='90%' minW='292px' p='0 20px' fontFamily='Roboto, georgia, serif'>
                This book is the result of my work on solving these problems. I'm convinced that every developer, regardless their level, has a lot to gain
                from it.
              </Text>
              <Text textAlign='start' fontSize='16px' color='#000' lineHeight='1.3' mb='20px' w='90%' minW='292px' p='0 20px' fontFamily='Roboto, georgia, serif'>
                My second goal is to create a community of like-minded people to further develop and refine the material together.
                I hope to see you join this effort and become part of improving how the sofware development industry works today!
              </Text>
            </Flex>
          </Flex>
          <Flex direction='column' w={featuresW} overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#1779ea' pos='relative' color='white'>
            <Icon as={VscCalendar} fontSize='2.5rem' mt='10px'/>
            <Text textAlign='center' fontSize='1.75rem' fontWeight='700' lineHeight='1.1' mt='10px' mb='20px' w='90%' minW='260px' >
              What's comming next?
            </Text>
          </Flex>
          <Flex direction='column' w={featuresW} overflow='hidden' justify='center' align='center' p='30px 0 15px 0'  pos='relative' color='#000'>
            <Text textAlign='start' fontSize='16px' lineHeight='1.3' mb='10px' w='80%' minW='292px' p='0 20px' fontFamily='Roboto, georgia, serif'>
              This site with all it's content is released in early access right now. It means the things are just heading towards the first stage of my plan.
            </Text>
            <Text textAlign='start' fontSize='16px' lineHeight='1.3' mb='10px' w='80%' minW='292px' p='0 20px' fontFamily='Roboto, georgia, serif'>
              Down the road are major features like the audio version of the book and additional video content to give more help in applying this knowledge.
              All of these will be released free of charge for the existing users. I also have a lot of other ideas and works in progress I plan to reveal in the future.
            </Text>
          </Flex>
        </Flex>
      )}
      {user.loggedIn && (
        <Flex
          h='calc(100vh - 146px)'
          w='100%'
          bg='transparent'
          justify='center'
        >
          <Heading
            as='h1'
            color='transparent'
            textAlign='center'
            letterSpacing='1px'
            fontFamily='Inter,sans-serif'
            fontSize={fontSizes}
            fontWeight='bold'
            textDecoration='none'
            bg='linear-gradient(-70deg,#a2facf,#64acff)'
            bgClip='text'
            {...(headingTextStyles)}
          >Welcome Inside Developer</Heading>
        </Flex>
      )}
    </>
  )
}

const AlternateStyle = {
  bg: 'blue.500',
}

const Card = ({ first = false, title, features }) => {
  return (
    <Center py={6} pl={first ? '30px' : null} pr='30px'>
      <Box
        minW='290px'
        w='full'
        bg={useColorModeValue('white', 'gray.800')}
        boxShadow='2xl'
        rounded='md'
        overflow='hidden'>
        <Stack
          textAlign={'center'}
          p={6}
          color={useColorModeValue('gray.800', 'white')}
          align='center'>
          <Text
            fontSize='md'
            fontWeight={500}
            bg={useColorModeValue('blue.50', 'blue.900')}
            p={2}
            px={3}
            color='blue.500'
            rounded='full'>
            {title}
          </Text>
          {first
            ? <Stack direction='row' align='center' justify='center'>
                <Text fontSize='3xl'>$</Text>
                <Text fontSize='6xl' fontWeight='800'>
                  33
                </Text>
                <Text color='gray.500' decoration='line-through'>$65</Text>
              </Stack>
            : <Flex direction='column' align='center' justify='center'>
                <Text fontSize='4xl' fontWeight='bold' mt='5px'>15% - 30%</Text>
                <Text fontSize='lg' mb='5px'>off of the personal plan</Text>
              </Flex>
          }
        </Stack>

        <Box bg={useColorModeValue('gray.100', 'gray.900')} px={5} py={10}>
          <List spacing={3} pl={first ? null : 6}>
            {features.map((feature, i) => {
              return (
                <ListItem key={i}>
                  <ListIcon as={CheckIcon} color="blue.400" />
                  {feature}
                </ListItem>
              )
            })}
          </List>

          <Button
            pointerEvents='auto'
            mt={10}
            w='full'
            bg='blue.400'
            color='white'
            rounded='xl'
            boxShadow='0 5px 20px 0px rgb(72 129 187 / 43%)'
            _hover={AlternateStyle}
            _focus={AlternateStyle}>
            {first ? 'Start Learning' : 'Create Your Team'}
          </Button>
          <Text fontSize='sm' textAlign='center' color='#696969' mt='20px'>see <Text as='span' decoration='underline'>Features</Text> for details</Text>
        </Box>
      </Box>
    </Center>
  )
}

const Slider = styled(motion.div)`
  cursor: grab;
  display: flex;
`

const SliderWrapper = styled.div`
  overflow-x: hidden;
  pointer-events: auto;
  max-width: 100vw;
`

const DragSlider = ({
  children
}) => {
  const ref: Ref<HTMLDivElement> = useRef(null)
  const x = useMotionValue(0)

  const [sliderWidth, setSliderWidth] = useState(0)
  const [sliderChildrenWidth, setSliderChildrenWidth] = useState(0)
  const [sliderConstraints, setSliderConstraints] = useState(0)

  useEffect(() => {
    const calcSliderChildrenWidth = () => {
      setSliderChildrenWidth(
        Array.from(ref.current.childNodes).reduce(
          (acc: number, node: HTMLElement) => acc + node.clientWidth,
          0
        )
      )
    }

    const calcSliderWidth = () => {
      setSliderWidth(ref.current.clientWidth)
    }
    
    const calcSliderConstraints = () => {
      setSliderConstraints(sliderChildrenWidth - sliderWidth)
    }

    calcSliderChildrenWidth()
    calcSliderWidth()
    calcSliderConstraints()

    window.addEventListener('resize', calcSliderChildrenWidth)
    window.addEventListener('resize', calcSliderWidth)
    window.addEventListener('resize', calcSliderConstraints)

    return () => {
      window.removeEventListener('resize', calcSliderChildrenWidth)
      window.removeEventListener('resize', calcSliderWidth)
      window.removeEventListener('resize', calcSliderConstraints)
    }
  }, [ref, sliderChildrenWidth, sliderWidth])

  const SliderWrap = useCallback(({ children }) => {
    return (
      <SliderWrapper>
        <Slider
          ref={ref}
          drag='x'
          initial={{ x: 0 }}
          style={{ x }}
          dragConstraints={{
            left: -sliderConstraints,
            right: 0
          }}
          dragTransition={{ bounceStiffness: 200, bounceDamping: 20, power: 1 }}
        >
          {children}
        </Slider>
      </SliderWrapper>
    )
  }, [children, sliderConstraints])

  return <SliderWrap>{children}</SliderWrap>
}