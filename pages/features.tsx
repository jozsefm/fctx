import { Ref, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { Flex, Heading, List, ListIcon, ListItem, Text, Icon, useColorModeValue, Box, Center, Stack, Divider, Link, Table, TableCaption, Thead, Tr, Td, Th, Tbody, Tfoot } from '@chakra-ui/react'
import { CheckIcon } from '@chakra-ui/icons'
import styled from '@emotion/styled'
import { motion, useMotionValue } from 'framer-motion'
import Image from 'next/image'
import NextLink from 'next/link'
import Head from 'components/Head'
import { UserContext } from 'contexts/UserProvider'
import { BackgroundContext } from 'contexts/BackgroundProvider'
import { MobileContext } from 'contexts/MobileProvider'
import { BsCardChecklist, BsTools } from 'react-icons/bs'
import { GrWorkshop } from 'react-icons/gr'
import { FaDollarSign, FaLaptopCode, FaRegGrimace } from 'react-icons/fa'
import { RiUserStarLine } from 'react-icons/ri'
import { BiPulse, BiQuestionMark } from 'react-icons/bi'
import { IoIosCheckmark, IoIosClose, IoMdRocket } from 'react-icons/io'

const titleM = { base: '60px auto 25px auto' }
const tableOverflowX: any = { base: 'scroll', md: 'hidden' }
const sloganFontSize = { base: '1.2rem', md: '1.5rem' }
const textW80 = {base: '80%', md: '100%'}
const textW90 = {base: '90%', md: '100%'}
const textP20 = {base: '0 20px', md: '0'}
const introIconFs = {base: '2rem', md: '3rem'}
const introIconLgFs = {base: '2.4rem', md: '3.2rem'}
const introHeaderFs = {base: '1.5rem', md: '1.8rem'}
const introTextFs = {base: '1.1rem', md: '16px'}

export default function Features() {
  const { user } = useContext(UserContext)
  const { setBgView } = useContext(BackgroundContext)
  const { isMobile } = useContext(MobileContext)

  useEffect(() => {
    setBgView('features')
  }, [])

  return (
    <>
      <Head />
      <Flex
        h='auto'
        w='100%'
        direction='column'
        align='center'
        fontFamily='Inter,Oxygen,Ubuntu,Cantarell,Fira Sans,Droid Sans,Helvetica Neue,sans-serif'
      >
        <Text
          textAlign='center'
          fontSize={sloganFontSize}
          color='black'
          lineHeight='1.2'
          m={titleM}
          w='80%'
          minW='270px'
          textTransform='uppercase'
          letterSpacing='0.08rem'
          textShadow='0px 0px 6px #00000038'
          fontFamily='Inter, georgia, serif'
        >
          Features
        </Text>

        <Flex maxW='620px' direction='column' align='center' fontFamily='Inter, georgia, serif' mb='50px' id='list'>
          <Text textAlign='center' fontSize={introIconFs} color='black' mb='15px'>
            <Icon as={BsCardChecklist} />
          </Text>
          <Text textAlign='center' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' >
            Feature overview of the online accounts
          </Text>
          <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w={textW90} p={textP20} >
            You can read the detailed description of each function below the table. The feature names act as links to their details.
          </Text>
        </Flex>

        <Flex overflowX={tableOverflowX} w='100%' maxW='1200px'>
          <Table variant='simple' minW='100%' py='20px' mb='100px'>
            <TableCaption>Full Context Development Feature List</TableCaption>
            <Thead>
              <Tr>
                <Th>Feature / Account Type</Th>
                <Th textAlign='center'>Personal</Th>
                <Th textAlign='center'>Team Member</Th>
                <Th textAlign='center'>Organization Admin</Th>
              </Tr>
            </Thead>
            <Tbody>
              <Tr>
                <Td>Lifetime access</Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='green.500' as={IoIosCheckmark} /></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='green.500' as={IoIosCheckmark} /></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='green.500' as={IoIosCheckmark} /></Td>
              </Tr>
              <Tr>
                <Td>Read the book</Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='green.500' as={IoIosCheckmark} /></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='green.500' as={IoIosCheckmark} /></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='red.200' as={IoIosClose} /></Td>
              </Tr>
              <Tr>
                <Td>Price discount</Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='red.200' as={IoIosClose} /></Td>
                <Td fontSize='1rem' textAlign='center' color='gray.500'><Text>N/A</Text></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='green.500' as={IoIosCheckmark} /></Td>
              </Tr>
              <Tr>
                <Td>Organization management</Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='red.200' as={IoIosClose} /></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='red.200' as={IoIosClose} /></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='green.500' as={IoIosCheckmark} /></Td>
              </Tr>
              <Tr>
                <Td>Inviting team members</Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='red.200' as={IoIosClose} /></Td>
                <Td fontSize='1.4rem' textAlign='center'><Icon color='gray.500' as={BiQuestionMark} /></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='green.500' as={IoIosCheckmark} /></Td>
              </Tr>
              <Tr>
                <Td>Community membership</Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='green.500' as={IoIosCheckmark} /></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='green.500' as={IoIosCheckmark} /></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='red.200' as={IoIosClose} /></Td>
              </Tr>
              <Tr>
                <Td>Contribution right</Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='green.500' as={IoIosCheckmark} /></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='red.200' as={IoIosClose} /></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='red.200' as={IoIosClose} /></Td>
              </Tr>
            </Tbody>
          </Table>
        </Flex>

        <Flex maxW='620px' direction='column' align='center' fontFamily='Inter, georgia, serif' mb='100px' id='pricing'>
          <Text textAlign='center' fontSize={introIconFs} color='black' mb='15px'>
            <Icon as={FaDollarSign} />
          </Text>
          <Text textAlign='center' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' >
            Detailed pricing information
          </Text>
          <Text textAlign='center' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w={textW80} p={textP20} >
            The early access sale is only applicable till November 2021.
            In the unbelivable circumstance that you want to purchase more than 100 accounts get in touch through the support email address for custom pricing.
          </Text>
        </Flex>

        <Table variant='simple' maxW='1200px' w='auto' py='20px' mb='50px'>
          <TableCaption>Full Context Development Pricing List</TableCaption>
          <Thead>
            <Tr>
              <Th>Account number</Th>
              <Th textAlign='center'>Price</Th>
            </Tr>
          </Thead>
          <Tbody>
            <Tr>
              <Td>Personal</Td>
              <Td fontSize='2rem' textAlign='center'>
                <Flex>
                  <Text fontSize='1rem'>$</Text><Text mr='10px'>33</Text>
                  <Text fontSize='.9rem' color='gray.500' decoration='line-through'>$</Text><Text fontSize='1.5rem'color='gray.500' decoration='line-through'>65</Text>
                </Flex>
              </Td>
            </Tr>
            <Tr>
              <Td>Team: 1 - 9</Td>
              <Td fontSize='2rem' textAlign='center'>
                <Flex>
                  <Text fontSize='1rem'>$</Text><Text mr='10px'>28</Text>
                  <Text fontSize='.9rem' color='gray.500' decoration='line-through'>$</Text><Text fontSize='1.5rem'color='gray.500' decoration='line-through'>55</Text>
                </Flex>
              </Td>
            </Tr>
            <Tr>
              <Td>Team: 10 - 49</Td>
              <Td fontSize='2rem' textAlign='center'>
                <Flex>
                  <Text fontSize='1rem'>$</Text><Text mr='10px'>25</Text>
                  <Text fontSize='.9rem' color='gray.500' decoration='line-through'>$</Text><Text fontSize='1.5rem'color='gray.500' decoration='line-through'>50</Text>
                </Flex>
              </Td>
            </Tr>
            <Tr>
              <Td>Team: 50+</Td>
              <Td fontSize='2rem' textAlign='center'>
                <Flex>
                  <Text fontSize='1rem'>$</Text><Text mr='10px'>23</Text>
                  <Text fontSize='.9rem' color='gray.500' decoration='line-through'>$</Text><Text fontSize='1.5rem'color='gray.500' decoration='line-through'>45</Text>
                </Flex>
              </Td>
            </Tr>
          </Tbody>
        </Table>

        <Flex maxW='620px' direction='column' align='center' fontFamily='Inter, georgia, serif'>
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
            What makes them satisfied? How does technology affect the productivity of the developers?
            And most importantly how do we translate these to technical requirements?
          </Text>
          <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w={textW90} p={textP20} >
            Through this book you will learn how to systemically analyze the needs of a project and how to identify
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
            <Icon as={RiUserStarLine} />
          </Text>
          <Text textAlign='start' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' >
            Making better tech decisions will immensely pay off for your career progress or business.
          </Text>
          <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='55px' w={textW90} p={textP20} >
            It's an essential skill for every developer, we as an indursty neglected so far. It's time to change that!
          </Text>
        </Flex>

      </Flex>
    </>
  )
}