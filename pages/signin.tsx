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

export default function SignIn() {
  return (
    <>
      <Head title='Logging In • Full Context Development'/>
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
          Logging in ...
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
      </Flex>
    </>
  )
}