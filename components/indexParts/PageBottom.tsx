import { Ref, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { Flex, List, ListIcon, ListItem, Text, Icon, useColorModeValue, Box, Center, Stack, Divider, Link } from '@chakra-ui/react'
import { CheckIcon } from '@chakra-ui/icons'
import styled from '@emotion/styled'
import { motion, useMotionValue } from 'framer-motion'
import Image from 'next/image'
import NextLink from 'next/link'
import { RevealBox } from 'components/RevealBox'
import { IntersectionObserver as IO } from 'contexts/IntersectionProvider'
import { VscCalendar } from 'react-icons/vsc'
import { MobileContext } from 'contexts/MobileProvider'
import { FlexGrid } from 'components/FlexGrid'
import { LinkButton } from 'elements/Button'
import { GiTechnoHeart } from 'react-icons/gi'
import { NewsletterCard } from 'components/NewsletterCard'

const introTextFs = {base: '1rem', md: '16px'}
const featuresW = ['100%', '100%', '370px']
const dividerW = ['86%', '86%', '370px']

const personalFeatures = ['Lifetime Online Access', 'Community Membership', 'Interactive Visalizations', 'All Future Updates']
const organizationFeatures = ['Everything in Personal', 'Better Price Per Account', 'Hassle Free Management', 'Easy Invitation']

export default function BelowFold4() {
  const { isMobile } = useContext(MobileContext)

  return (
    <>
      <FlexGrid maxW='1100px' gap='15'>
        <IO
          direction='column'
          w={featuresW}
          justify='flex-start'
          align='center'
          m='0 15px 15px 0'
          pos='relative'
          right='-15px'
        >
          <RevealBox>
            <Flex
              justify='flex-start'
              align='center'
              direction='column'
              p='30px 0 0 0'
              bg={isMobile ? null : '#f5f5f5'}
              border={isMobile ? null : '1px solid #e0e0e0'}
              borderRadius='6px'
              minH='352px'
            >
              <Text textAlign='center' fontSize='1.5rem' lineHeight='1.1' mb='10px' >
                💳 + <Text as='span' fontSize='1.3rem' >👨‍💻</Text>
              </Text>
              <Text textAlign='center' fontSize='1.75rem' color='black' fontWeight='700' lineHeight='1.1' mb='25px' w='90%' maxW='330px'>
                What business value is for a software engineer
              </Text>
              <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='15px' w='70%' minW='310px' >
                How to define it for your project and what are the specific things only you can do to deliver it.
              </Text>
              <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='30px' w='70%' minW='310px' >
                To help you improve the bottom line with your work and gain you recognition.
              </Text>
            </Flex>
          </RevealBox>
        </IO>
        {isMobile && <Divider orientation='horizontal' borderColor='#c7c7c7' w={dividerW} />}
        <IO
          direction='column'
          w={featuresW}
          justify='flex-start'
          align='center'
          m='0 15px 15px 0'
          pos='relative'
          right='-15px'
        >
          <RevealBox>
            <Flex
              justify='flex-start'
              align='center'
              direction='column'
              p='30px 0 0 0'
              bg={isMobile ? null : '#f5f5f5'}
              border={isMobile ? null : '1px solid #e0e0e0'}
              borderRadius='6px'
              minH='352px'
            >
              <Text textAlign='center' fontSize='1.3rem' lineHeight='1.1' mb='10px' >
                🖥️ + 👨‍⚖️
              </Text>
              <Text textAlign='center' fontSize='1.75rem' color='black' fontWeight='700' lineHeight='1.1' mb='25px' w='85%'>
                To become a technical decision maker
              </Text>
              <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='15px' w='70%' minW='310px' >
                How to evaluate any programming related decisions like a PRO, keeping business goals and stakeholder values in mind.
              </Text>
              <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='30px' w='70%' minW='310px' >
                So you can pursue the next steps in your career with confidence.
              </Text>
            </Flex>
          </RevealBox>
        </IO>
        {isMobile && <Divider orientation='horizontal' borderColor='#c7c7c7' w={dividerW}/>}
        <IO
          direction='column'
          w={featuresW}
          justify='flex-start'
          align='center'
          m='0 15px 15px 0'
          pos='relative'
          right='-15px'
        >
          <RevealBox>
            <Flex
              justify='flex-start'
              align='center'
              direction='column'
              p='30px 0 0 0'
              bg={isMobile ? null : '#f5f5f5'}
              border={isMobile ? null : '1px solid #e0e0e0'}
              borderRadius='6px'
              minH='354px'
            >
              <Text textAlign='center' fontSize='1.3rem' lineHeight='1.1' mb='10px' >
                ⛩️ + 📊
              </Text>
              <Text textAlign='center' fontSize='1.75rem' color='black' fontWeight='700' lineHeight='1.1' mb='25px' w='85%'>
                The 5 APIs to the business environment
              </Text>
              <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='15px' w='70%' minW='310px' >
                Our gateways to influence the: Financial, User, Product, Organization and Developer aspects of the work.
              </Text>
              <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='30px' w='70%' minW='310px' >
                So you will knowing all relevant factors in making tech decisions of any size.
              </Text>
            </Flex>
          </RevealBox>
        </IO>
        {isMobile && <Divider orientation='horizontal' borderColor='#c7c7c7' w={dividerW}/>}
        <IO
          direction='column'
          w={featuresW}
          justify='flex-start'
          align='center'
          m='0 15px 15px 0'
          pos='relative'
          right='-15px'
        >
          <RevealBox>
            <Flex
              justify='flex-start'
              align='center'
              direction='column'
              p='30px 0 0 0'
              bg={isMobile ? null : '#f5f5f5'}
              border={isMobile ? null : '1px solid #e0e0e0'}
              borderRadius='6px'
              minH='354px'
            >
              <Text textAlign='center' fontSize='1.3rem' lineHeight='1.1' mb='10px' >
                ⌛ + 🛠️
              </Text>
              <Text textAlign='center' fontSize='1.75rem' color='black' fontWeight='700' lineHeight='1.1' mb='25px' w='95%'>
                The timeless & technology independent
              </Text>
              <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='15px' w='70%' minW='310px' >
                properties of any codebase, software product, system architecture and IT platform, plus their effects on the likelyhood of project success.
              </Text>
              <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='30px' w='70%' minW='310px' >
                So you can become more productive regardless the tools you use now or in the future.
              </Text>
            </Flex>
          </RevealBox>
        </IO>
        {isMobile && <Divider orientation='horizontal' borderColor='#c7c7c7' w={dividerW} />}
        <IO
          direction='column'
          w={featuresW}
          justify='flex-start'
          align='center'
          m='0 15px 15px 0'
          pos='relative'
          right='-15px'
        >
          <RevealBox>
            <Flex
              justify='flex-start'
              align='center'
              direction='column'
              p='30px 0 0 0'
              bg={isMobile ? null : '#f5f5f5'}
              border={isMobile ? null : '1px solid #e0e0e0'}
              borderRadius='6px'
              minH='348px'
            >
              <Text textAlign='center' fontSize='1.3rem' lineHeight='1.1' mb='10px' >
                🗺️ + 👨‍🔧
              </Text>
              <Text textAlign='center' fontSize='1.75rem' ccolor='black' fontWeight='700' lineHeight='1.1' mb='25px' w='85%'>
                Practical ways to apply this knowledge
              </Text>
              <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='15px' w='70%' minW='310px' >
                In the everyday programming work, high level decision making or when you need to convince a manager.
              </Text>
              <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='30px' w='70%' minW='310px' >
                To ensure that whole projects can be executed while keeping a laser focus on the real value of our work.
              </Text>
            </Flex>
          </RevealBox>
        </IO>
        {isMobile && <Divider orientation='horizontal' borderColor='#c7c7c7' w={dividerW}/>}
        <IO
          direction='column'
          w={featuresW}
          justify='flex-start'
          align='center'
          m='0 15px 15px 0'
          pos='relative'
          right='-15px'
        >
          <RevealBox>
            <Flex
              justify='flex-start'
              align='center'
              direction='column'
              p='30px 0 0 0'
              bg={isMobile ? null : '#f5f5f5'}
              border={isMobile ? null : '1px solid #e0e0e0'}
              borderRadius='6px'
              minH='348px'
            >
              <Text textAlign='center' fontSize='1.8rem' lineHeight='1.1' mb='10px' >
                📖
              </Text>
              <Text textAlign='center' fontSize='1.75rem' color='black' fontWeight='700' lineHeight='1.1' mb='25px' w='85%'>
                In 150+ pages <br/> and 18 chapters
              </Text>
              <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='30px' w='70%' minW='310px' >
                Exploring these topics <Text as='span' fontStyle='italic'>(and more)</Text> in detail using a developer focused approach. Building up the Full Context Development system as we go,
                laying down axioms and inventing new terms while teaching you how to master development itself.
              </Text>
            </Flex>
          </RevealBox>
        </IO>
      </FlexGrid>
      
      <Flex direction='column' w='100%' overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#212020' pos='relative' mt='50px'>
        <Flex pos='absolute' top='0' w='0' h='0' borderLeft='12px solid transparent' borderRight='12px solid transparent' borderTop='12px solid white' />
        <Flex justify='center' align='center' m='50px 0 40px 0' direction='column'>
          <Text textAlign='center' fontSize='1rem' color='#fff' fontWeight='700' lineHeight='1.1' mb='15px'>
            Get the book
          </Text>
          <Text textAlign='center' fontSize='2rem' color='#fff' fontWeight='700' lineHeight='1.1' mb='15px'>
            Pricing
          </Text>
          <Text textAlign='center' fontSize='1.5rem' color='blue.500' fontWeight='700' lineHeight='1.1' mb='25px' w='82%' fontStyle='italic' >
            ~50% Early Access Discount until everything is ready
          </Text>
          <DragSlider>
            <Card
              key='personal'
              title='Personal'
              features={personalFeatures}
              first
            />
            <Card
              key='team'
              title='Team'
              features={organizationFeatures}
            />
          </DragSlider>
        </Flex>
      </Flex>
      <Flex direction='column' w='100%' overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#fff' maxW='670px'>
        <Flex justify='center' align='center' mb='40px' direction='column'>
          <Text textAlign='center' fontSize='1.75rem' color='rgb(55, 65, 81)' fontWeight='700' lineHeight='1.1' mb='30px' w='90%' minW='260px' mt='30px'>
            About the author
          </Text>
          <Box mb='30px'>
            <Image width='190px' height='180px' priority src='/joe.jpg' alt='A Picture of Joe the author - he looks handsome and radiates of development expertiese, xD - nope'/>
          </Box>
          <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w='90%' minW='292px' p='0 20px' >
            Hi! I'm Joe, full name József Miskolczy, Lead Frontend Developer turned author.
          </Text>
          <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w='90%' minW='292px' p='0 20px' >
            Since 2014, I have been delivering web based projects with various technolgies, in different roles. I loved frontend because
            of all the exciting technologies you can choose from for any given task. It was <Text as='span' fontFamily='Roboto' fontStyle='italic'>(and still is)</Text> my passion to find the best tools for the job.
          </Text>
          <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w='90%' minW='292px' p='0 20px' >
            When I first started to prepare for applying to a lead position,
            I realized there's a huge lack of available guidance for new technical leaders on how to choose the right technologies for
            given business expectations, so I decided to fill that gap.
            While on the task I also realized there's no established system in our industry to match the technical properties to their full
            range of effects on a project's success.
          </Text>
          <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w='90%' minW='292px' p='0 20px' >
            This book is the result of my work on solving these problems. I'm convinced that every developer, regardless of their level, has a lot to gain
            from it.
          </Text>
          <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w='90%' minW='292px' p='0 20px' >
            I despise dishonest marketing. So I decided to be upfront and tell you that, yes I'm not an industry veteran with decades of
            leadership experience and tons of successful projects behind my back where I used the Full Context Development approach. Everything here
            is fresh, a result of my work experience, previous exposure to this topic and more than 2 years of full time research (and work on the material).
            I read countless academic papers on the included subjects, some of the best literature of the related domains and pretty much everything else DuckDuckGo
            threw at me. I distilled all the knowledge through my lense of a developer for developers.
          </Text>
          <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w='90%' minW='292px' p='0 20px' >
            So you should know these ideas are not battle-tested yet.
            However I'm confident enough about their relevance, value and practicality to put my name on it and bear the consequences. I created an online book
            with the express goal to be able to refine, correct or even rethink the material rapidly. I'm committed to improve it until I reach the best
            possible version of the book. Your feedback and experience could be invaluable in achieving that goal so please let me know what you think!
            I believe this approach can bring real, impactful benefits on every project
            so I hope to see you join this effort and become part of improving the sofware development industry together!
          </Text>
        </Flex>
      </Flex>
      <Flex direction='column' w='100%' overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#212020' pos='relative' color='#fff'>
        <Icon as={VscCalendar} fontSize='2.5rem' mt='60px'/>
        <Text textAlign='center' fontSize='1.75rem' fontWeight='700' mt='10px' lineHeight='1.1' w='90%' minW='260px' >
          What's coming next?
        </Text>
      </Flex>
      <Flex w='100%' bg='#212020' justify='center'>
        <Flex direction='column' justify='center' align='center' p='30px 0 15px 0' mt='10px' mb='100px' pos='relative' color='#fff' maxW='696px'>
          <Text textAlign='start' fontSize={introTextFs} lineHeight='28px' mb='30px' w='80%' minW='292px' >
            This site with all its content is released in early access right now. It means the things are just heading towards the first stage of my plan.
            There might be some rough edges here and there, despite my best efforts. Please let me know if you encounter problems.
          </Text>
          <Text
            textAlign='center'
            fontSize={introTextFs}
            lineHeight='28px'
            w='80%'
            minW='292px'
            
            fontWeight='bold'
          >
            Once the current situation is stable I will work on features like
          </Text>
          <List
            spacing={2.5}
            textAlign='start'
            m='30px 0'
            fontSize={introTextFs}
            w='auto'
          >
            <ListItem><ListIcon as={GiTechnoHeart} color='red.500' />New chapters with related topics</ListItem>
            <ListItem><ListIcon as={GiTechnoHeart} color='red.500' />More charts and diagrams</ListItem>
            <ListItem><ListIcon as={GiTechnoHeart} color='red.500' />More practical examples</ListItem>
            <ListItem><ListIcon as={GiTechnoHeart} color='red.500' />A more interactive learning experience</ListItem>
          </List>
          <Text textAlign='start' fontSize={introTextFs} lineHeight='28px' w='80%' minW='292px' >
            I would love to tune this list based on the needs of the community.
            Feel free to give suggestions, constructive criticism or simply tell me your opinion. I'm listening!
            Most of the currenty planned updates will be released free of charge for the existing users.
            There's a lot more going on behind the scenes, so stay in the loop though the communities, the site and the newsletter.
          </Text>
        </Flex>
      </Flex>
      <Flex direction='column' w='100%' overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#fff' id='newsletter'>
        <NewsletterCard />
      </Flex>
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

          <LinkButton
            lh='40px'
            mt={10}
            w='full'
            bg='blue.400'
            color='white'
            rounded='xl'
            boxShadow='0 5px 20px 0px rgb(72 129 187 / 43%)'
            _hover={AlternateStyle}
            _focus={AlternateStyle}>
            <Link href={first ? '/signup?at=p' : '/signup?at=t'} as={NextLink}>{first ? 'Start Learning' : 'Create Your Team'}</Link>
          </LinkButton>
          <Text fontSize='sm' textAlign='center' color='#696969' mt='20px'>see <Text as='span' decoration='underline'><Link href='/features' as={NextLink}>Features</Link></Text> for details</Text>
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
