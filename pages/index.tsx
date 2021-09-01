import { Ref, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { Flex, Heading, List, ListIcon, ListItem, Text, Icon, useColorModeValue, Box, Center, Stack, Divider, Link } from '@chakra-ui/react'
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
import { VscCalendar } from 'react-icons/vsc'
import { MobileContext } from 'contexts/MobileProvider'
import { GrWorkshop } from 'react-icons/gr'
import { FaLaptopCode, FaRegGrimace } from 'react-icons/fa'
import { FlexGrid } from 'components/FlexGrid'
import { RiUserStarLine } from 'react-icons/ri'
import { BiPulse } from 'react-icons/bi'
import { IoMdRocket } from 'react-icons/io'
import { LinkButton } from 'elements/Button'
import { GiTechnoHeart } from 'react-icons/gi'
import { MdTimeline } from 'react-icons/md'
import { NewsletterCard } from 'components/NewsletterCard'
import { GoTools } from 'react-icons/go'
import { HiBookOpen } from 'react-icons/hi'
import { News } from 'components/News'

const fontSizes = ['2.7rem', '2.9rem', '65px', '80px']
const insideFontSizes = ['2.7rem', '2.9rem', '60px', '70px']
const headingLh = ['2.8rem', '3.1rem', '68px', '83px']
const headingTextStyles = {
  ['-webkit-background-clip']: 'text',
  ['background-clip']: 'text',
  ['-webkit-box-decoration-break']: 'clone',
  ['box-decoration-break']: 'clone',
  ['-webkit-text-fill-color']: 'transparent',
}
const headingMts = {base: null, lg: '25px'}
const sloganFontSize = { base: '1.7rem', md: '2rem' }
const textW80 = {base: '80%', md: '100%'}
const textW90 = {base: '90%', md: '100%'}
const textP20 = {base: '0 20px', md: '0'}
const onlineBookFs = {base: '1.6rem', md: '2.7rem'}
const onlineBookP = {base: '0 0 0 15px', md: '0'}
const onlineBookDescFs = {base: '1.2rem', md: '1.4rem'}
const onlineBookDescP = {base: '0 15px', md: '0 55px'}
const onlineBookMb = {base: '40px', md: '80px'}
const checkToCMb = {base: '40px', md: '80px'}
const checkToCFs = {base: '0.9rem', md: '1rem'}
const introIconFs = {base: '2rem', md: '3rem'}
const introIconLgFs = {base: '2.4rem', md: '3.2rem'}
const introHeaderFs = {base: '1.5rem', md: '1.8rem'}
const introTextFs = {base: '1.1rem', md: '16px'}
const startButtonsDir: any = {base: 'column', md: 'row'}
const spacerHeights = ['100px', '200px', '160px']
const spacerMts = ['0', '30px', '0']
const featuresW = ['100%', '100%', '370px']
const dividerW = ['86%', '86%', '370px']

const personalFeatures = ['Lifetime Online Access', 'Community Membership', 'The Right to Contribute', 'All Future Updates']
const organizationFeatures = ['Flexible Team Sizing', 'Management Capabilities', 'Lifetime Online Access', 'All Future Updates']
const AlternateStartStyle = {
  bg: 'blue.600',
}
const AlternateCheckStyle = {
  bg: '#404040',
}

export default function Index() {
  const { user } = useContext(UserContext)
  const { setBgView } = useContext(BackgroundContext)
  const { isMobile } = useContext(MobileContext)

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
          fontFamily='Inter,"Trebuchet MS",Oxygen,Ubuntu,Cantarell,Fira Sans,Droid Sans,Helvetica Neue,sans-serif'
          
        >
          <Heading
            maxW='1200px'
            as='h1'
            mt={headingMts}
            color='transparent'
            textAlign='center'
            letterSpacing='1px'
            lineHeight={headingLh}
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
          <Text 
            textAlign='center'
            fontSize={sloganFontSize}
            color='#47505f'
            lineHeight='1.2'
            m='0 auto 40px auto'
            w='80%'
            minW='270px'
            letterSpacing='0.08rem'
            fontFamily='Roboto'
          >
            Learn the <Text as='span' color='#2850e0'>art</Text> of tech decisions
          </Text>

          <Flex maxW='620px' direction='column' align='center' >
            <Text textAlign='center' fontSize={introIconFs} color='black' mb='15px'>
              <Icon as={GoTools} />
            </Text>
            <Text textAlign='start' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' >
              Choosing the tools to use and the way to use them are the most impactful decisions software developers can make. 
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w={textW90} p={textP20} >
              If you have worked in the industry for a while you can surely agree with this. We have all seen or been on projects pulled back by
              an unfit technology or bad architectural decision.
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w={textW90} p={textP20} >
              These are the sources of endless frustration across all professions at the company.
              Delivery speed slows down. Deadlines are missed. People are trying to convince management to finally let
              them fix the situation, but they won't approve because the required effort is too big. The features need to be shipped.
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w={textW90} p={textP20} >
              Then the developers turn to stealth tactics.
              They overestimate every task to do a little refactoring here and there, but the situation is not improving at all. People start to leave the project.
              Company politics kick in, power stuggles goes on behind the scene and tech decisions are suddenly all about gaining personal advantages.
              There's rarely a happy ending to these stories.
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='35px' w={textW90} p={textP20} >
              Even seemingly small technical choices can build up a huge impact over time, not to mention the by default big ones.
              Migrations, rewrites and changing work methodologies cost companies mind staggering ammounts of money each year. 
            </Text>
            <Text textAlign='center' fontSize={introIconLgFs} color='black' mb='15px'>
              <Icon as={GrWorkshop} />
            </Text>
            <Text textAlign='start' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' >
              Then surely we are all well trained in the art of making tech decisions. Aren't we?
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w={textW90} p={textP20} >
              Do you have an established system to follow? Can you find the factors that determine the fit of tools for the task?
              Are you familiar with the important properties of code and software? How do you identify what's relevant and what's not for a project?
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='35px' w={textW90} p={textP20} >
              Most importantly how do you align your choices with the expected business outcomes?
              What about the user needs, or the organizational structure? Do you have a way to follow up with these values over the full lifetime of a project?
            </Text>
            <Text textAlign='center' fontSize={introIconFs} color='black' mb='15px'>
              <Icon as={FaRegGrimace} />
            </Text>
            <Text textAlign='start' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' >
              Many developers feel lost when facing such questions.
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w={textW90} p={textP20} >
              It was the same with me even after I became a lead developer and it's no wonder why.
              There's no established guidline to follow. No industry wide standard.
              All we have is the shared experience and wisdom of the developer community in the form of blog posts, conference talks, videos and mentorship.
              There's no comprehensive, definitive source to turn to when in need of help.
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='35px' w={textW90} p={textP20} >
              It's especially painful for new leaders, or anyone who tries to prepare for such a position by themselves.
            </Text>
            <Text textAlign='center' fontSize={introIconLgFs} color='black' mb='5px' pos='relative' right='-6px'>
              <Icon as={BiPulse} />
            </Text>
            <Text textAlign='center' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' >
              But we are doing just fine where I work...
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w={textW90} p={textP20} >
              I also could make the decisions good enough, like most of us. The common wisdom is quite all right, there are managers, business analysts and UX designers
              to handle what we can't and if they fail, we are agile. Through the fast feedback loop we can experiment and eventually come up with the right solutions.
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w={textW90} p={textP20} >
              Except when not. Organizations get buried under technical debt, developers are running away from the projects taking all the domain knowledge with themselves.
              Politics, personal connections and business incentives can lead to catastrophic decisions while masquerading as the savior of the company.
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='35px' w={textW90} p={textP20} >
              Or you might be a freelancer who's unknowingly missing out on opportunities to deliver extra value for the client because you lack
              some of the complex insight into the relationship of tech and business value. The same might go if you are building your own product.
            </Text>
            <Text textAlign='center' fontSize={introIconLgFs} color='black' mb='5px'>
              <Icon as={IoMdRocket} />
            </Text>
            <Text textAlign='center' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' >
              We should do better!
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w={textW90} p={textP20} >
              I wanted to do better. That's why I decided to get to the bottom of this topic and I invite you to come along.
              To make the best decisions possible we need to understand the context of our projects.
              What are the factors that influence its financial success? What are the exact problems of our users we are trying to solve?
              What makes them satisfied? What affects the productivity of the developers?
              And most importantly how do we translate these to technical requirements?
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w={textW90} p={textP20} >
              Through this book you will learn how to systematically analyze the needs of a project and how to identify
              the necessary technical attributes to meet them. It works in the opposite direction as well, you will learn to
              examine any software technology, define its properties and tell what kind of effects it might have on a project's performance.
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w={textW90} p={textP20} >
              The material is built from the ground up. You will learn all the basics necessary to understand what the book discusses.
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='35px' w={textW90} p={textP20} >
              What makes this different from all the other tidbits of wisdom out there is the scope and depth of the tracked impact.
              The approach of the book encapsulates the full context of software. It ventures beyond programming, crossing many professional boundaries
              to enable you to make decisions that take all possible effects into account.
            </Text>
            <Text textAlign='center' fontSize={introIconFs} color='black' mb='10px'>
              <Icon as={FaLaptopCode} />
            </Text>
            <Text textAlign='center' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' >
              This book is written for all software engineers.
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='35px' w={textW90} p={textP20} >
              It started out as a guide to technical leaders, but I soon realized that <Text as='span' decoration='underline'>every developer is making tech decisions all the time</Text>.
              The scale is different, the level of responsibility is different, the impact might be different, what stays the same are the principles that should drive our decisions.
              We can all improve the results of our work by using them. 
            </Text>
            <Text textAlign='center' fontSize={introIconFs} color='black' mb='10px'>
              <Icon as={MdTimeline} />
            </Text>
            <Text textAlign='center' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' >
              It's a continious process
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='35px' w={textW90} p={textP20} >
              The book is called Full Context Software <Text as='span' fontWeight='bold'>Development </Text> because
              we can't stop tracking the changing business context if we want to ensure high quality results.
              We need a way of working that helps software engineering teams to keep up with the changes during the whole product lifecycle.
              You will learn how to do that.
            </Text>
            <Text textAlign='center' fontSize={introIconFs} color='black' mb='10px'>
              <Icon as={RiUserStarLine} />
            </Text>
            <Text textAlign='start' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' >
              Making better tech decisions will immensely pay off for your career progress or IT business.
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='55px' w={textW90} p={textP20} >
              It's an essential skill for every developer and a basic need for all software companies we as an industry neglected so far. It's time to change that!
            </Text>
          </Flex>

          <Flex direction='column' w='100%' overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#212020' mb='60px'>
            <IntersectionObserver>
              <RevealBox>
                <Flex justify='center' align='center' m='50px 0 40px 0' direction='column' maxW='880px'>
                  <Text textAlign={isMobile ? 'start' : 'center'} fontSize={onlineBookFs} color='white' fontWeight='700' lineHeight='1.2' mb={onlineBookMb} w='80%' minW='260px' maxW='670px' padding={onlineBookP}>
                    With the Full Context Sofware Development <Text as='span' color='blue.500'>online book</Text> you can level up your
                    technical decision making skills and much more
                  </Text>
                  <Flex mb={checkToCMb} direction={startButtonsDir} maxW='466px' w='100%' justify='space-around' align='center'>
                    <LinkButton
                      lh='40px'
                      variant='outline'
                      colorScheme='blue'
                      textAlign='center'
                      color='#fff'
                      fontWeight='500'
                      fontSize='1rem'
                      boxShadow='0px 5px 15px 0px #000'
                      bg='#3182cee0'
                      border='none'
                      w='200px'
                      minW='200px'
                      _hover={AlternateStartStyle}
                      _focus={AlternateStartStyle}
                    >
                      <Link href='/signup' as={NextLink}>START RIGHT NOW</Link>
                    </LinkButton>
                    <Text textAlign='center' fontSize='1.1rem' color='#fff' lineHeight='40px' w='100%'>
                      or
                    </Text>
                    <LinkButton
                      lh='40px'
                      variant='outline'
                      colorScheme='blue'
                      textAlign='center'
                      color='#fff'
                      fontWeight='500'
                      fontSize={checkToCFs}
                      boxShadow='0px 5px 15px 0px #000'
                      w='200px'
                      minW='200px'
                      _hover={AlternateCheckStyle}
                      _focus={AlternateCheckStyle}
                    >
                      <Link href='/book' as={NextLink}>CHECK THE CONTENTS</Link>
                    </LinkButton>
                  </Flex>
                  <Text textAlign='start' fontSize={onlineBookDescFs} color='#fff' lineHeight='28px' mb='30px' w='80%' minW='285px' p={onlineBookDescP} >
                    The material will equip you with an invaluable mindset and practical tools to handle technical questions of any scale by teaching you:
                  </Text>
                </Flex>
              </RevealBox>
            </IntersectionObserver>
          </Flex>
          
          <FlexGrid maxW='1100px' gap='15'>
            <IntersectionObserver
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
                    What is business value for a software engineer
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='15px' w='70%' minW='292px' >
                    How to define it for your project and what are the specific things only you can do to deliver it.
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='30px' w='70%' minW='292px' >
                    To help you improve the bottom line with your work and gain you recognition.
                  </Text>
                </Flex>
              </RevealBox>
            </IntersectionObserver>
            {isMobile && <Divider orientation='horizontal' borderColor='#c7c7c7' w={dividerW} />}
            <IntersectionObserver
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
                    💭 + 🌐
                  </Text>
                  <Text textAlign='center' fontSize='1.75rem' color='black' fontWeight='700' lineHeight='1.1' mb='25px' w='85%'>
                    Deep understanding of the full context
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='15px' w='70%' minW='292px' >
                    All the essential knowledge about the effects of related fields on development and our influence over them.
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='30px' w='70%' minW='292px' >
                    So you can represent the engineering point of view throughout the whole organization.
                  </Text>
                </Flex>
              </RevealBox>
            </IntersectionObserver>
            {isMobile && <Divider orientation='horizontal' borderColor='#c7c7c7' w={dividerW}/>}
            <IntersectionObserver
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
                  minH='334px'
                >
                  <Text textAlign='center' fontSize='1.3rem' lineHeight='1.1' mb='10px' >
                    ⛩️ + 📊
                  </Text>
                  <Text textAlign='center' fontSize='1.75rem' color='black' fontWeight='700' lineHeight='1.1' mb='25px' w='85%'>
                    The 5 APIs to the business environment
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='15px' w='70%' minW='292px' >
                    Our gateways to influence the: Financial, User, Product, Organization and Developer aspects of the work.
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='30px' w='70%' minW='292px' >
                    To give you the confidence that comes with knowing all relevant factors for making tech decisions of any size.
                  </Text>
                </Flex>
              </RevealBox>
            </IntersectionObserver>
            {isMobile && <Divider orientation='horizontal' borderColor='#c7c7c7' w={dividerW}/>}
            <IntersectionObserver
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
                  minH='314px'
                >
                  <Text textAlign='center' fontSize='1.3rem' lineHeight='1.1' mb='10px' >
                    ⌛ + 🛠️
                  </Text>
                  <Text textAlign='center' fontSize='1.75rem' color='black' fontWeight='700' lineHeight='1.1' mb='25px' w='90%'>
                    Timeless & technology independent properties
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='15px' w='70%' minW='292px' >
                    Of any codebase, software product, system architecture and IT platform, plus their effects on the likelyhood of project success.
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='30px' w='70%' minW='292px' >
                    So you can become more productive regardless the tools you use now or in the future.
                  </Text>
                </Flex>
              </RevealBox>
            </IntersectionObserver>
            {isMobile && <Divider orientation='horizontal' borderColor='#c7c7c7' w={dividerW} />}
            <IntersectionObserver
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
                  <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='15px' w='70%' minW='292px' >
                    In the everyday programming work, high level decision making or when you need to convince a manager.
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='30px' w='70%' minW='292px' >
                    To ensure that whole projects can be executed while keeping a laser focus on the real value of our work.
                  </Text>
                </Flex>
              </RevealBox>
            </IntersectionObserver>
            {isMobile && <Divider orientation='horizontal' borderColor='#c7c7c7' w={dividerW}/>}
            <IntersectionObserver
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
                    In 250+ pages <br/> and 14 chapters
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='30px' w='70%' minW='292px' >
                    Exploring these topics <Text as='span' fontStyle='italic'>(and more)</Text> in detail using a developer focused approach. Building up the Full Context Development system as we go,
                    laying down axioms and inventing new terms while teaching you how to master development itself.
                  </Text>
                </Flex>
              </RevealBox>
            </IntersectionObserver>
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
                ~50% Early Access Discount until November 2021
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
          <Flex direction='column' w='100%' overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#fff' maxW='670px'>
            <Flex justify='center' align='center' mb='40px' direction='column'>
              <Text textAlign='center' fontSize='1.75rem' color='rgb(55, 65, 81)' fontWeight='700' lineHeight='1.1' mb='30px' w='90%' minW='260px' mt='30px'>
                About the author
              </Text>
              <Box mb='30px'>
                <Image width='175px' height='180px' priority src='/joe4.jpg' alt='A Picture of Joe the author - he looks handsome and radiates of development expertiese xD'/>
              </Box>
              <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w='90%' minW='292px' p='0 20px' >
                Hi! I'm Joe, full name József Miskolczy, a former Lead Frontend Developer.
              </Text>
              <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w='90%' minW='292px' p='0 20px' >
                Since 2014, I have been delivering web based projects with various technolgies, in different roles. I loved frontend because
                of all the exciting technologies you can choose from for any given task. It was <Text as='span' fontFamily='Roboto' fontStyle='italic'>(and still is)</Text> my passion to find the best tools for the job.
              </Text>
              <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w='90%' minW='292px' p='0 20px' >
                Later, when I first started to prepare for applying to a lead position,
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
                I'd also love to create a community of like-minded people to further develop and refine the material together.
                I hope to see you join this effort and become part of improving the sofware development industry!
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
                This site with all it's content is released in early access right now. It means the things are just heading towards the first stage of our plan.
                There might be some rough edges here and there, despite our best effort. Please let us know if you encounter problems.
              </Text>
              <Text
                textAlign='center'
                fontSize={introTextFs}
                lineHeight='28px'
                w='80%'
                minW='292px'
                
                fontWeight='bold'
              >
                Once the current situation is stable we will work on features like
              </Text>
              <List
                spacing={2.5}
                textAlign='start'
                m='30px 0'
                fontSize={introTextFs}
                w='auto'
                pl='20px'
              >
                <ListItem><ListIcon as={GiTechnoHeart} color='red.500' />New chapters with related topics</ListItem>
                <ListItem><ListIcon as={GiTechnoHeart} color='red.500' />The audio version of the book</ListItem>
                <ListItem><ListIcon as={GiTechnoHeart} color='red.500' />Additional video content</ListItem>
                <ListItem><ListIcon as={GiTechnoHeart} color='red.500' />A more interactive learning enviornment</ListItem>
              </List>
              <Text textAlign='start' fontSize={introTextFs} lineHeight='28px' w='80%' minW='292px' >
                We would like to tune this list based on the needs of the community.
                Feel free to give suggestions, constructive criticism or simply tell your opinion. We are listening!
                Most of the currenty planned updates will be released free of charge for the existing users.
                There's a lot more going on behind the scenes, so stay in the loop though our communities and the site.
              </Text>
            </Flex>
          </Flex>
          <Flex direction='column' w='100%' overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#fff' id='newsletter'>
            <NewsletterCard />
          </Flex>
        </Flex>
      )}
      {user.loggedIn && (
        <Flex
          h='auto'
          w='100%'
          mb='100px'
          bg='transparent'
          direction='column'
          align='center'
          fontFamily='Inter,"Trebuchet MS",Oxygen,Ubuntu,Cantarell,Fira Sans,Droid Sans,Helvetica Neue,sans-serif'
        >
          <Heading
            as='h1'
            mt={headingMts}
            color='transparent'
            textAlign='center'
            letterSpacing='1px'
            lineHeight={headingLh}
            fontSize={insideFontSizes}
            fontWeight='700'
            textDecoration='none'
            bg='linear-gradient(-70deg,#a2facf,#64acff)'
            bgClip='text'
            {...(headingTextStyles)}
          >
            Welcome inside
          </Heading>
          <Flex direction='column' w='100%' mt='50px' color='#64acff'>
            <Flex direction='row' w='100%' justify='center'>
              <Flex as='a' href='/book' justify='center' align='center' color='#64acff' border='3px solid #64acff' py='1' px='2' borderRadius='8' h='50px'>
                <Icon fontSize='2.5rem' as={HiBookOpen} mr='10px'/>
                <Text textAlign='center' fontSize='1.2rem'>
                  Go to the book ➞
                </Text>
              </Flex>
            </Flex>
            <Flex direction='row' w='100%' mt='30px' color='#7eb1ea' justify='center'>
              <Flex justify='center'><Text mt='25px'>CHECK THE LATEST FULL CONTEXT NEWS</Text></Flex>
            </Flex>
            <Flex direction='row' w='100%' mt='30px' color='#7eb1ea' justify='center'>
              <News />
            </Flex>
          </Flex>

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
            <Link href={first ? '/signup?at=p' : '/signup?at=o'} as={NextLink}>{first ? 'Start Learning' : 'Create Your Team'}</Link>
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