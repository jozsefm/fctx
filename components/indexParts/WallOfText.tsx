import { Flex, Text, Icon } from '@chakra-ui/react'
import { GrWorkshop } from 'react-icons/gr'
import { FaRegGrimace } from 'react-icons/fa'
import { RiUserStarLine } from 'react-icons/ri'
import { IoMdRocket } from 'react-icons/io'
import { HiOutlineUserGroup } from 'react-icons/hi'

const textW80 = {base: '80%', md: '100%'}
const textW90 = {base: '90%', md: '100%'}
const textP20 = {base: '0 20px', md: '0'}

const introIconFs = {base: '2rem', md: '3rem'}
const introIconLgFs = {base: '2.4rem', md: '3.2rem'}
const introHeaderFs = {base: '1.5rem', md: '1.8rem'}
const introTextFs = {base: '1rem', md: '16px'}

export default function BelowFold2() {
  return (
    <>
      <Flex maxW='620px' direction='column' align='center'>
        <Text textAlign='center' fontSize={introIconLgFs} color='black' mb='15px'>
          <Icon as={HiOutlineUserGroup} />
        </Text>
        <Text textAlign='center' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' >
          It doesn't only apply to the people in lead positions.
        </Text>
        <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='22px' mb='15px' w={textW90} p={textP20} >
          From every command we type, through choosing the appropriate file name, design pattern or algorithm,
          up to the level of enterprise architecture or tech stack decisions all of our actions are choices about what to use and how to use it.
          Every developer is making tech decisions all the time.
        </Text>
        <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='22px' mb='15px' w={textW90} p={textP20} >
          The scale is different, the level of responsibility is different,
          the impact might be different, what stays the same are the principles that should drive our decisions.
          We can all improve the results of our work by using them.
        </Text>
        <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='22px' mb='15px' w={textW90} p={textP20} >
          If you have worked in the industry for a while you have surely seen or been on projects pulled back by
          an unfit technology or bad architectural decision and hopefully you also experienced how a maintainable codebase
          and the right tools for the task enable us to work productively and happily.
        </Text>
        <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='22px' mb='15px' w={textW90} p={textP20} >
          We learn the importance of tech decisions firsthand and it's the same with the organizations!
          Rewrites, migrations and changing work methodologies cost companies mind staggering ammounts of money each year.
        </Text>
        <Text textAlign='center' fontSize={introIconLgFs} color='black' mb='15px'>
          <Icon as={GrWorkshop} />
        </Text>
        <Text textAlign='start' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' >
          Then surely we are all well trained in the art of making tech decisions. Aren't we?
        </Text>
        <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='22px' mb='15px' w={textW90} p={textP20} >
          I don't have to say the answer because we all know it. Have you ever even heard about
          such a training for software engineers? I bet you didn't. This is astounding.
          In the big picture, creating software is primarily a business activity. An exploration of ways
          to create value for the company and the users. How do you make technical decisions with that in mind?
          Do you have an established system to follow? Can you find the factors that determine the fit of a given tool for that purpose?
        </Text>
        <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='22px' mb='35px' w={textW90} p={textP20} >
          Most importantly how do you align your choices with the expected business outcomes?
          What about the user needs, or the organizational structure?
          Do you have a way to follow up with these values over the full lifetime of a project?
        </Text>
        <Text textAlign='center' fontSize={introIconFs} color='black' mb='15px'>
          <Icon as={FaRegGrimace} />
        </Text>
        <Text textAlign='start' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' >
          Many developers feel lost when facing such questions.
        </Text>
        <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='22px' mb='15px' w={textW90} p={textP20} >
          It was the same with me even after I became a lead developer and it's no wonder why.
          There's no commonly accepted guideline to follow. No rules like DRY or SOLID but for tech decisions.
          All we have is the shared experience and wisdom of the developer community in the form of blog posts, conference talks, videos and mentorship.
          There's no easy to undestand but also comprehensive source when we are in need of help.
        </Text>
        <Text textAlign='center' fontSize={introIconLgFs} color='black' mb='5px'>
          <Icon as={IoMdRocket} />
        </Text>
        <Text textAlign='center' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' >
          We can do better!
        </Text>
        <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='22px' mb='15px' w={textW90} p={textP20} >
          I wanted to do better. That's why I decided to get to the bottom of this topic and I invite you to come along.
          To make the best decisions possible we need to understand the context of our projects.
          What are the factors that influence its financial success? What are the exact problems of our users we are trying to solve?
          What makes them satisfied? What affects the productivity of the developers?
          And most importantly how do we translate these to technical requirements and software products that deliver them?
        </Text>
        <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='22px' mb='15px' w={textW90} p={textP20} >
          Through this book you will learn how to systematically analyze the needs of a project and how to identify
          the necessary technical attributes to meet them. It works in the opposite direction as well, you will learn to
          examine any software technology, define its properties and tell what kind of effects it might have on a project's performance.
        </Text>
        <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='22px' mb='15px' w={textW90} p={textP20} >
          The material is built from the ground up. You will learn all the basics, necessary to understand what the book discusses.
        </Text>
        <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='22px' mb='35px' w={textW90} p={textP20} >
          What makes this different from all the other wisdom out there is its scope and depth.
          The approach of the book encapsulates the full context of software. It ventures beyond programming, crossing many professional boundaries
          to enable you to make decisions that take all significant effects into account.
        </Text>
        <Text textAlign='center' fontSize={introIconFs} color='black' mb='10px'>
          <Icon as={RiUserStarLine} />
        </Text>
        <Text textAlign='center' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' >
          Better Tech Decisions = Better World
        </Text>
        <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='22px' mb='70px' w={textW90} p={textP20} >
          OK, this one is probably a little over-the-top marketing, but still, improving how you make tech decisions
          will immensely pay off for your career progress or IT business and benefit your users at the same time.
          It's an essential skill for every developer and a basic need for all software companies. Make sure you
          are at the top of the game!
        </Text>
      </Flex>
    </>
  )
}