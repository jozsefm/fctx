import { Flex, Text, Icon, Table, TableCaption, Thead, Tr, Td, Th, Tbody, Link } from '@chakra-ui/react'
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
const sidenoterFs = {base: '0.9rem', md: '1rem'}
const introTextFs = {base: '1.1rem', md: '16px'}

export default function Features() {
  return (
    <>
      <Head title='Features • Full Context Development'/>
      <Flex
        h='auto'
        w='100%'
        direction='column'
        align='center'
        fontFamily='Inter,"Trebuchet MS",Oxygen,Ubuntu,Cantarell,Fira Sans,Droid Sans,Helvetica Neue,sans-serif'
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
        >
          Features
        </Text>

        <Flex maxW='620px' direction='column' align='center' mb='50px' id='list'>
          <Text textAlign='center' fontSize={introIconFs} color='black' mb='15px'>
            <Icon as={BsCardChecklist} />
          </Text>
          <Text textAlign='center' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' >
            Overview of the account types
          </Text>
          <Text textAlign='center' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' w={textW90} p={textP20} >
            You can read the detailed description of each function below the table. The feature names act as links to their details.
          </Text>
        </Flex>

        <Flex overflowX={tableOverflowX} w='100%' maxW='1200px'>
          <Table variant='simple' minW='100%' py='20px' mb='70px'>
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
                <Td><Link href='#access'>Lifetime access</Link></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='green.500' as={IoIosCheckmark} /></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='green.500' as={IoIosCheckmark} /></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='green.500' as={IoIosCheckmark} /></Td>
              </Tr>
              <Tr>
                <Td><Link href='#read'>Read the book</Link></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='green.500' as={IoIosCheckmark} /></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='green.500' as={IoIosCheckmark} /></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='red.200' as={IoIosClose} /></Td>
              </Tr>
              <Tr>
                <Td><Link href='#discount'>Discounted price</Link></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='red.200' as={IoIosClose} /></Td>
                <Td fontSize='0.9rem' textAlign='center' color='gray.500'><Text>N/A</Text></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='green.500' as={IoIosCheckmark} /></Td>
              </Tr>
              <Tr>
                <Td><Link href='#management'>Organization management</Link></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='red.200' as={IoIosClose} /></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='red.200' as={IoIosClose} /></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='green.500' as={IoIosCheckmark} /></Td>
              </Tr>
              <Tr>
                <Td><Link href='#invite'>Inviting team members</Link></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='red.200' as={IoIosClose} /></Td>
                <Td fontSize='1.4rem' textAlign='center'><Icon color='gray.500' as={BiQuestionMark} /></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='green.500' as={IoIosCheckmark} /></Td>
              </Tr>
              <Tr>
                <Td><Link href='#community'>Community membership</Link></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='green.500' as={IoIosCheckmark} /></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='green.500' as={IoIosCheckmark} /></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='red.200' as={IoIosClose} /></Td>
              </Tr>
              <Tr>
                <Td><Link href='#contribution'>Contribution right</Link></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='green.500' as={IoIosCheckmark} /></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='red.200' as={IoIosClose} /></Td>
                <Td fontSize='2rem' textAlign='center'><Icon color='red.200' as={IoIosClose} /></Td>
              </Tr>
            </Tbody>
          </Table>
        </Flex>

        <Flex maxW='620px' direction='column' align='center' mb='50px' id='pricing'>
          <Text textAlign='center' fontSize={introIconFs} color='black' mb='15px'>
            <Icon as={FaDollarSign} />
          </Text>
          <Text textAlign='center' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' >
            Detailed pricing information
          </Text>
          <Text textAlign='center' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' w={textW80} p={textP20} >
            The early access sale is only applicable till November 2021.
            In the unbelivable circumstance that you want to purchase more than 100 accounts get in touch through the support email address for custom pricing.
          </Text>
        </Flex>

        <Table variant='simple' maxW='1200px' minW={priceTableMinW} w='auto' py='20px' mb='100px'>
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
                <Flex justify='center'>
                  <Text fontSize='1rem'>$</Text><Text mr='10px'>33</Text>
                  <Text fontSize='.9rem' color='gray.500' decoration='line-through'>$</Text><Text fontSize='1.5rem'color='gray.500' decoration='line-through'>65</Text>
                </Flex>
              </Td>
            </Tr>
            <Tr>
              <Td>Team: 3 - 10</Td>
              <Td fontSize='2rem' textAlign='center'>
                <Flex justify='center'>
                  <Text fontSize='1rem'>$</Text><Text mr='10px'>28</Text>
                  <Text fontSize='.9rem' color='gray.500' decoration='line-through'>$</Text><Text fontSize='1.5rem'color='gray.500' decoration='line-through'>55</Text>
                </Flex>
              </Td>
            </Tr>
            <Tr>
              <Td>Team: 11 - 50</Td>
              <Td fontSize='2rem' textAlign='center'>
                <Flex justify='center'>
                  <Text fontSize='1rem'>$</Text><Text mr='10px'>25</Text>
                  <Text fontSize='.9rem' color='gray.500' decoration='line-through'>$</Text><Text fontSize='1.5rem'color='gray.500' decoration='line-through'>50</Text>
                </Flex>
              </Td>
            </Tr>
            <Tr>
              <Td>Team: 50+</Td>
              <Td fontSize='2rem' textAlign='center'>
                <Flex justify='center'>
                  <Text fontSize='1rem'>$</Text><Text mr='10px'>23</Text>
                  <Text fontSize='.9rem' color='gray.500' decoration='line-through'>$</Text><Text fontSize='1.5rem'color='gray.500' decoration='line-through'>45</Text>
                </Flex>
              </Td>
            </Tr>
          </Tbody>
        </Table>

        <Flex maxW='620px' direction='column' align='center' mb='100px'>
          <Text textAlign='start' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' pos='relative'>
            <Flex id='access' pos='absolute' top='-80px'/>
            Lifetime access
          </Text>
          <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='35px' w={textW90} p={textP20} >
            After the purchase you will have perpetual access to all the services offered for your user type.
            See Terms of Service for all the nitty-gritty details.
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
            <Text
              as='span'
              fontWeight='400'
              fontStyle='italic'
              fontFamily='"Trebuchet MS", Tahoma, Verdana, Geneva, sans-serif;'
              fontSize={sidenoterFs}
              position='relative'
              top='-2px'
            > (under development)</Text>
          </Text>
          <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='35px' w={textW90} p={textP20} >
            Contribution in short works like giving suggestions.
            Ideas submitted through the designated Discord channels wont't be used by the author without acknowleding the contributor.
            However the author can decide on his sole discretion if he wants to include them or not and in what form.
            This can benefit you because you will get a contributor profile on the site, publicly displayed and referenced in the material.
            We hope this will encourage some of you to join us in our effort to further improve the material.
            <br />
            <br />
            The profile consists of your full name, a short bio and up to 5 links of your choosing. You will be able to create and update it through the app.
            The author will add a description and reference to each of your contributions.
            <br />
            <br />
            This feature will be rolled out when enough contributions are made.
            I want to be transparent about my work on this project, currently I'm overwhelmed with tasks and I try to focus on
            what's essential right now and what's most impactful for the long term. I'm committed to get this done as soon as it's meaningful and I can manage because
            creating a community of people who's willing to improve the ideas and approach of the book through collaboration is one of my main goals.
            <br />
            <br />
            More conditions apply, detailed in the Terms of Service to prevent abuse or fraud. In essence: don't do harm with the profile data.
          </Text>
        </Flex>

      </Flex>
    </>
  )
}