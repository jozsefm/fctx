import { Flex, Text, Icon, Table, TableCaption, Thead, Tr, Td, Th, Tbody, Link, Heading } from '@chakra-ui/react'
import Head from 'components/Head'
import { BsCardChecklist } from 'react-icons/bs'
import { FaDollarSign } from 'react-icons/fa'
import { BiQuestionMark } from 'react-icons/bi'
import { IoIosCheckmark, IoIosClose } from 'react-icons/io'

const titleM = { base: '60px auto 25px auto' }
const priceTableMinW = { base: '85%', md: '450px' }
const tableOverflowX: any = { base: 'scroll', md: 'hidden' }
const sloganFontSize = { base: '1.2rem', md: '1.5rem' }
const textW80 = {base: '80%', md: '100%'}
const textW90 = {base: '90%', md: '100%'}
const textP20 = {base: '0 20px', md: '0'}
const introIconFs = {base: '2rem', md: '3rem'}
const introHeaderFs = {base: '1.5rem', md: '1.8rem'}
const introTextFs = {base: '1.1rem', md: '16px'}

export default function Features() {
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
        <Flex
          w='100%'
          h='500px'
          direction='column'
          align='center'
          justify='flex-start'
          bg='linear-gradient(180deg, rgba(0,0,0,1) 20%, #212020 100%)'
          color='white'
          pt='91px'
          pos='relative'
          top='-91px'
        >
          <Heading maxW='1200px' as='h1' size='4xl' mt='40px' textAlign='center'>Launching The Book</Heading>
        </Flex>

        <Flex maxW='720px' direction='column' align='center' fontFamily='Inter, georgia, serif' mb='100px'>
          <Text textAlign='start' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' pos='relative'>
            <Flex id='access' pos='absolute' top='-80px'/>
            Lifetime access
          </Text>
          <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='35px' w={textW90} p={textP20} >
            After purchase you will have perpetual access to all the services offered for your user type.
            See Terms & Conditions for all the nitty-gritty details.
          </Text>
          <Text textAlign='start' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' pos='relative'>
            <Flex id='read' pos='absolute' top='-80px'/>
            Read the book
          </Text>
          <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='35px' w={textW90} p={textP20} >
            You will be given online access through this site to the book.
            The organization admin user type is a special case. That's a 'technical' account.
            It doesn't take up space from the team size you initially purchase and can't be used for anything other than managing
            the teams. See the Organization management section for details.
          </Text>
          <Text textAlign='start' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' pos='relative'>
            <Flex id='discount' pos='absolute' top='-80px'/>
            Discounted price
          </Text>
          <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='35px' w={textW90} p={textP20} >
            We offer a varying discount between 15% and 30% to teams base on the number of accounts. Check the pricing table above for details.
          </Text>
          <Text textAlign='start' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' pos='relative'>
            <Flex id='management' pos='absolute' top='-80px'/>
            Organization management
          </Text>
          <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='35px' w={textW90} p={textP20} >
            When you register with an organization account you create two entities: the organization and a team. The organization is a way
            to group together multiple teams. It can only be managed by a single organization administrator. They can create, modify and delete
            teams. The first team is automatically created at registration with the bought capacity.
          </Text>
          <Text textAlign='start' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' pos='relative'>
            <Flex id='invite' pos='absolute' top='-80px'/>
            Inviting team members
          </Text>
          <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='35px' w={textW90} p={textP20} >
            The organization admin can invite users into it their managed teams by sending them emails with the invite function of the app.
            They can invite themselves as team members using the same email address.
            They can give or revoke the team administrator right to team members.
            The team admins will be able to send invitations for that team, remove existing members or rename the team.
          </Text>
          <Text textAlign='start' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' pos='relative'>
            <Flex id='community' pos='absolute' top='-80px'/>
            Community membership
          </Text>
          <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='35px' w={textW90} p={textP20} >
            You will be invited to join our closed Discord community. Your invitation link will be available under your personal profile.
            We hope to build a place any person can learn the full context mindset and development practices
            and where we work together to improve this system.
          </Text>
          <Text textAlign='start' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' pos='relative'>
            <Flex id='contribution' pos='absolute' top='-80px'/>
            Contribution right
          </Text>
          <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='35px' w={textW90} p={textP20} >
            Contribution in short works like giving suggestions.
            Ideas submitted through the designated Discord channels wont't be used by the author without acknowleding the contributor.
            However the author can decide on his sole discretion if he wants to include them or not and in what form.
            This can benefit you because you will get a contributor profile on the site, publicly displayed and referenced in the material.
            We hope this will encourage some of you to join us in our effort to further improve the material.
            <br />
            <br />
            The profile consists of a picture, a short bio and up to 5 links of your choosing. The author will add a description and reference to each of your
            contributions.
            <br />
            <br />
            More conditions apply, detailed in the Terms of Service to prevent abuse or fraud. In essence: don't do harm with the profile data.
          </Text>
        </Flex>

      </Flex>
    </>
  )
}