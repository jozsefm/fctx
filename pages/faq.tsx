import { Flex, Text, Icon } from '@chakra-ui/react'
import { CustomLink } from 'components/CustomLink'
import Head from 'components/Head'
import { RiQuestionAnswerLine } from 'react-icons/ri'

const titleM = { base: '40px auto 25px auto', md: '60px auto 40px auto' }
const sloganFontSize = { base: '1.2rem', md: '1.5rem' }
const textW80 = {base: '80%', md: '100%'}
const textW90 = {base: '90%', md: '100%'}
const contactP = {base: '0 20px', md: '0 20px 0 0'}
const introIconFs = {base: '2rem', md: '3rem'}
const introHeaderFs = {base: '1.5rem', md: '1.8rem'}
const introTextFs = { base: '1.1rem', md: '16px' }

const marginTops = ['74px !important', '74px !important', '100px !important', '91px !important']

export default function Features() {
  return (
    <>
      <Head title='Support • Full Context Development'/>
      <Flex
        h='auto'
        w='100%'
        direction='column'
        align='center'
        fontFamily='Inter,"Trebuchet MS",Oxygen,Ubuntu,Cantarell,Fira Sans,Droid Sans,Helvetica Neue,sans-serif'
        mb='100px'
        mt={marginTops}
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
          This is the F.A.Q
        </Text>

        <Flex maxW='620px' direction='column' align='center' mb='50px'>
          <Text textAlign='center' fontSize={introIconFs} color='black' mb='15px'>
            <Icon as={RiQuestionAnswerLine} />
          </Text>
          <Text textAlign='center' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' >
            Wow, it's so empty here!
          </Text>
          <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' w={textW90} p={contactP} >
            The site has just launched (or I didn't have the time to to update this page 😓, anyways) and I'm yet to frequently receive
            any questions. This page is here to encourage you to ask me about anything. Go to the <CustomLink to='/support'>Support</CustomLink> page and
            reach out through any of the channels!
          </Text>
        </Flex>

      </Flex>
    </>
  )
}