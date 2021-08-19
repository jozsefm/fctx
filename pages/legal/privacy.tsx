import { chakra, Flex, Text, Icon, Divider, OrderedList, ListItem, UnorderedList } from '@chakra-ui/react'
import Head from 'components/Head'
import { CustomLink } from 'components/CustomLink'
import { MdVerifiedUser } from 'react-icons/md'

const secondaryHeaderFs = { base: '1.1rem', md: '18px' }
const titleM = { base: '30px auto 25px auto', md: '60px auto 25px auto' }
const sloganFontSize = { base: '1.2rem', md: '1.5rem' }
const textW80 = { base: '80%', md: '100%' }
const textW90 = { base: '90%', md: '100%' }
const textP20 = { base: '0 20px', md: '0' }
const introIconFs = { base: '2rem', md: '3rem' }
const introHeaderFs = { base: '1.5rem', md: '1.8rem' }
const introTextFs = { base: '1rem', md: '16px' }
const listFs = { base: '0.95rem', md: '16px' }

const ChackraText = chakra(Text)

export default function PrivacyPolicy() {
  return (
    <>
      <Head />
      <Flex
        h='auto'
        w='100%'
        direction='column'
        align='center'
        fontFamily='Inter,Trebuchet,Oxygen,Ubuntu,Cantarell,Fira Sans,Droid Sans,Helvetica Neue,sans-serif'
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
          Full Context Development Privacy Policy
        </Text>

        <Flex maxW='680px' direction='column' align='center' mb='50px'>
          <Text textAlign='center' fontSize={introIconFs} color='black' mb='30px'>
            <Icon as={MdVerifiedUser} />
          </Text>
          <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='26px' w={textW90} p={textP20} mb='10px'>
            Thanks for entrusting Miskolczy József Personal Enterprise. (“Full Context Development”, “we”) with your personal information.
            Holding on to your private information is a serious responsibility, and we want you to know how we're handling it.
          </Text>
          <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='26px' w={textW90} p={textP20}>
            All capitalized terms have their definition in Full Context Development's <CustomLink to='/legal/tos'>Terms of Service</CustomLink>, unless otherwise noted here.
          </Text>
          <ChackraText
            textAlign='start'
            fontSize={introTextFs}
            color='rgb(55, 65, 81)'
            lineHeight='26px'
            w={textW90}
            p={textP20}
            mt='15px'
            fontStyle='italic'
            fontFamily='Trebuchet,Oxygen,Ubuntu,Cantarell,Fira Sans,Droid Sans,Helvetica Neue,sans-serif'
          >
            Effective date: September 1, 2021
          </ChackraText>
        </Flex>

        <Flex maxW='680px' direction='column' align='center' mb='100px'>
          <Text textAlign='start' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' pos='relative'>
            <Flex id='definitions' pos='absolute' top='-80px'/>
            What information Full Context Development collects
          </Text>
          <Divider mb='30px' borderColor='gray'/>
          <Text textAlign='start' fontSize={listFs} color='rgb(55, 65, 81)' lineHeight='26px' w={textW90} p={textP20} mb='10px'>
            <b>"User Personal Information"</b> is any information about one of our Users which could,
            alone or together with other information, personally identify them or otherwise be reasonably linked or connected with them.
            Information such as a username and password, an email address, a real name, an Internet protocol (IP) address, and a photograph
            are examples of “User Personal Information.”
          </Text>
          <Text textAlign='start' fontSize={listFs} color='rgb(55, 65, 81)' lineHeight='26px' w={textW90} p={textP20} mb='50px'>
            User Personal Information does not include aggregated, non-personally identifying information
            that does not identify a User or cannot otherwise be reasonably linked or connected with them.
            We may use such aggregated, non-personally identifying information for research purposes
            and to operate, analyze, improve, and optimize our Website and Service.
          </Text>

          <Text textAlign='start' fontSize={secondaryHeaderFs} color='rgb(55, 65, 81)' lineHeight='26px' w={textW90} p={textP20} mb='20px' fontWeight='bold'>
            Information users provide directly to Full Context Development
          </Text>

          <OrderedList m='0' mb='50px' p='0 10px 0 20px' w={textW90}>
            <ListItem>
              <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='26px' mb='10px' fontWeight='bold'>
                Registration information
              </Text>
              <Text textAlign='start' fontSize={listFs} color='rgb(55, 65, 81)' lineHeight='26px' mb='10px'>
                We require some basic information at the time of account creation.
                When you create your own username and password, we ask you for a valid email address.
              </Text>
              <Text textAlign='start' fontSize={listFs} color='rgb(55, 65, 81)' lineHeight='26px' mb='10px'>
                In case of Organization accounts we also ask for an organization name and a team name, but we don't
                require them to be 'real' names.
              </Text>
            </ListItem>
            <ListItem>
              <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='26px' mb='10px' fontWeight='bold'>
                Payment information
              </Text>
              <Text textAlign='start' fontSize={listFs} color='rgb(55, 65, 81)' lineHeight='26px' mb='20px'>
                If you sign up for the Service our Merchant of Record <CustomLink to='https://paddle.com' target='_blank'>Paddle</CustomLink> will
                collect your full name, address, and credit card information or PayPal information and process them according
                to their <CustomLink to='https://paddle.com/legal/' target='_blank'>Terms of Service</CustomLink> and <CustomLink to='https://paddle.com/privacy/' target='_blank'>Privacy Policy</CustomLink>. If
                you sign up as a legal entity they might ask for more information. Please note, Full Context Development does not process
                or store your credit card information or PayPal information, but our third-party payment processor does.
              </Text>
            </ListItem>
            <ListItem>
              <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='26px' mb='10px' fontWeight='bold'>
                Profile information
              </Text>
              <Text textAlign='start' fontSize={listFs} color='rgb(55, 65, 81)' lineHeight='26px'>
                Once the necessary features as available in the Service you may choose to give us more information for your Account profile,
                such as your full name, an avatar which may include a photograph, your biography, your company, and URLs to third-party websites.
                This information may include User Personal Information. Please note that your profile information may be visible to other Users of our Service.
              </Text>
            </ListItem>
          </OrderedList>

          <Text textAlign='start' fontSize={secondaryHeaderFs} color='rgb(55, 65, 81)' lineHeight='26px' w={textW90} p={textP20} mb='20px' fontWeight='bold'>
            Information Full Context Development automatically collects from your use of the Service
          </Text>

          <OrderedList m='0' mb='50px' p='0 10px 0 20px' w={textW90}>
            <ListItem>
              <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='26px' mb='10px' fontWeight='bold'>
                Transactional information
              </Text>
              <Text textAlign='start' fontSize={listFs} color='rgb(55, 65, 81)' lineHeight='26px' mb='10px'>
                If you have signed up with us, we automatically collect certain information about your transactions on the Service,
                such as the date, time, and amount charged.
              </Text>
            </ListItem>
            <ListItem>
              <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='26px' mb='10px' fontWeight='bold'>
                Usage information
              </Text>
              <Text textAlign='start' fontSize={listFs} color='rgb(55, 65, 81)' lineHeight='26px' mb='20px'>
                If you're accessing our Service or Website, we automatically collect the same basic information that most services collect,
                subject, where necessary, to your consent. This includes information about how you use the Service, such as the pages you view,
                the referring site, your IP address and session information, and the date and time of each request.
                This is information we collect from every visitor to the Website, whether they have an Account or not.
                This information may include User Personal information.
              </Text>
            </ListItem>
            <ListItem>
              <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='26px' mb='10px' fontWeight='bold'>
                Cookies
              </Text>
              <Text textAlign='start' fontSize={listFs} color='rgb(55, 65, 81)' lineHeight='26px' mb='20px'>
                As further described below, we automatically collect information from cookies (such as cookie ID and settings) to keep you logged in,
                to remember your preferences, to identify you and your device and to analyze your use of our service.
              </Text>
            </ListItem>
            <ListItem>
              <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='26px' mb='10px' fontWeight='bold'>
                Device information
              </Text>
              <Text textAlign='start' fontSize={listFs} color='rgb(55, 65, 81)' lineHeight='26px' mb='20px'>
                We may collect certain information about your device, such as its IP address, browser or client application information,
                language preference, operating system and application version, device type and ID, and device model and manufacturer.
                This information may include User Personal information.
              </Text>
            </ListItem>
          </OrderedList>

          <Text textAlign='start' fontSize={secondaryHeaderFs} color='rgb(55, 65, 81)' lineHeight='26px' w={textW90} p={textP20} mb='20px' fontWeight='bold'>
            What information Full Context Development does not collect
          </Text>

          <Text textAlign='start' fontSize={listFs} color='rgb(55, 65, 81)' lineHeight='26px' w={textW90} p={textP20} mb='10px'>
            We do not intentionally collect <CustomLink to='https://gdpr-info.eu/art-9-gdpr/' target='_blank'>“Sensitive Personal Information”</CustomLink>, such as personal data revealing
            racial or ethnic origin, political opinions, religious or philosophical beliefs, or trade union membership, and the processing of genetic data,
            biometric data for the purpose of uniquely identifying a natural person, data concerning health or data concerning a natural person’s sex life or sexual orientation.
            If you choose to store any Sensitive Personal Information on our servers, you are responsible for complying with any regulatory controls regarding that data.
          </Text>
          <Text textAlign='start' fontSize={listFs} color='rgb(55, 65, 81)' lineHeight='26px' w={textW90} p={textP20} mb='50px'>
            User Personal Information does not include aggregated, non-personally identifying information
            that does not identify a User or cannot otherwise be reasonably linked or connected with them.
            We may use such aggregated, non-personally identifying information for research purposes
            and to operate, analyze, improve, and optimize our Website and Service.
          </Text>
        </Flex>

      </Flex>
    </>
  )
}
