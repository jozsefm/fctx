import { useCallback, useContext, useMemo, useState } from 'react'
import { Flex, Heading, Text, LinkBox, LinkOverlay, Tag, Icon } from '@chakra-ui/react'
import { TimeIcon, ExternalLinkIcon } from '@chakra-ui/icons'
import Head from 'components/Head'
import { MobileContext } from 'contexts/MobileProvider'
import useExternalColorModeValue from 'hooks/useExternalColorModeValue'
import { UserContext } from 'contexts/UserProvider'
import { FlexGrid } from 'components/FlexGrid'
import { VscUnlock } from 'react-icons/vsc'
import useDarkMode from 'use-dark-mode'

export default function BookOverview() {
  const darkMode = useDarkMode(false)
  const { isMobile } = useContext(MobileContext)
  const { user } = useContext(UserContext)
  const restricted = useMemo(() => {
    return !user.loggedIn || user.isOrgAdmin
  }, [user])
  const [showInstructions, setShowInstructions] = useState(false)

  const revealInstructions = useCallback(() => {
    setShowInstructions(!showInstructions)
  }, [showInstructions])
  
  return <>
    <Head title='Book Overview • Full Context Development'/>
    <Flex
      direction='column'
      justify='flex-start'
      align='center'
      h='100%'
      minH='100vh'
      mt='60px'
      mb='80px'
      bg={useExternalColorModeValue('#f9f9f9', '#2f3437')}
    >
      <Heading
        as='h1'
        size={isMobile ? 'xl' : '3xl'}
        color={useExternalColorModeValue('black', 'white')}
        textAlign='center'
        p={['10px 20px 10px 20px']}
        mb='15px'
        mt='15px'
      >
        Full Context Sofware Development Book
      </Heading>
      <Text
        textTransform='uppercase'
        fontSize={isMobile ? '1.2rem' : '1.5rem'}
        mb='30px'
        color={!user.isOrgAdmin ? useExternalColorModeValue('#666', '#afafaf') : '#bd6464'}
        fontWeight='bold'
        maxW='720px'
        textAlign={user.isOrgAdmin ? 'center' : 'start'}
      >
        {!user.isOrgAdmin ? 'content overview' : <Text p='0 20px'>You can't read the full book with the admin user, <Flex
            as='button'
            onClick={revealInstructions}
            display='inline-flex'
            textTransform='uppercase'
            textDecor='underline'
            fontWeight='bold'
          >
            click here
          </Flex> to find out how can you access it</Text>}
      </Text>
      {user.isOrgAdmin && showInstructions && <Text
        fontSize={isMobile ? '0.9rem' : '1rem'}
        mb='50px'
        color={darkMode.value ? '#d3d3d3' : '#666'}
        maxW='585px'
        p='0 30px'
        textAlign='start'
      >
        The only purpose of the organization admin user is to manage the team members' access to the site.
        For this reason it doesn't take any seat from the team capacity. In order to read the book,
        you can simply send a team member invitation to yourself. Because the login process is different
        for org admins than to team members, you can use the same address as you have signed up with, and
        get a team member account as well. Of course you can use any other email address.
      </Text>}
      <FlexGrid maxW='1400px' margin='0 auto' color={useExternalColorModeValue('black', 'white')}>
        <LinkBox
          as={Flex}
          direction='column'
          w='85%'
          maxW='405px'
          bg={useExternalColorModeValue('white', 'rgb(34, 40, 45)')}
          borderRadius='10px'
          boxShadow='xl'
          minH='150px'
          p='20px'
        >
          <Flex direction='column' w='100%'>
            <Flex direction='row' justify='space-between' mt='-8px'>
              <Flex>
                <Text fontSize='1.3rem'>📣</Text>
              </Flex>
              <Flex color='#888' mt='6px'>
                <Text fontSize='0.8rem' lineHeight='1.3rem' mr='10px'>Last updated:</Text> <Text fontSize='0.8rem' lineHeight='1.3rem'>09.07.2021</Text>
              </Flex>
            </Flex>
            <Flex direction='row' justify='space-between'>
              <Flex>
                <LinkOverlay href='/book/intro'>
                  <Text textTransform='uppercase' fontSize='0.85rem' ml='2px'>Words from the author</Text>
                </LinkOverlay>
              </Flex>
              <Flex color='#888' mt='4px'>
                <TimeIcon mr='5px' fontSize='0.85rem'/> <Text fontSize='0.8rem' lineHeight='0.8rem'>~ 4 min</Text>
              </Flex>
            </Flex>
            <Text textTransform='uppercase' fontWeight='bold' fontSize='1.15rem'>Introduction <ExternalLinkIcon fontSize='1rem' pos='relative' top='-2px'/></Text>
          </Flex>

          <Text mt='20px' as='span' fontSize='0.8rem' fontWeight='bold'>DESCRIPTION: <Text as='span' fontSize='0.9rem' lineHeight='1rem' fontWeight='400'>
            The introduction explains what are the industy wide problems the book aims to tackle, why are they worth solving
            and how can all this benefit You. Of course there's some personal introduction and you will read about how the author came up with this whole idea. 
            </Text>
          </Text>
          {restricted && <Tag pos='absolute' bottom='-14px' right='14px' colorScheme='green' boxShadow='md'><Icon as={VscUnlock} mr='5px'/> Free Access</Tag>}
        </LinkBox>
      
        <LinkBox
          as={Flex}
          direction='column'
          w='85%'
          maxW='405px'
          bg={useExternalColorModeValue('white', 'rgb(34, 40, 45)')}
          borderRadius='10px'
          boxShadow='xl'
          minH='150px'
          p='20px'
        >
          <Flex direction='column' w='100%'>
            <Flex direction='row' justify='space-between' mt='-8px'>
              <Flex>
                <Text fontSize='1.3rem'>💻</Text>
              </Flex>
              <Flex color='#888' mt='6px'>
                <Text fontSize='0.8rem' lineHeight='1.3rem' mr='10px'>Last updated:</Text> <Text fontSize='0.8rem' lineHeight='1.3rem'>09.07.2021</Text>
              </Flex>
            </Flex>
            <Flex direction='row' justify='space-between'>
              <Flex>
                <LinkOverlay href='/book/chapter-1'>
                  <Text textTransform='uppercase' fontSize='0.85rem' ml='2px'>Chapter 1.</Text>
                </LinkOverlay>
              </Flex>
              <Flex color='#888' mt='4px'>
                <TimeIcon mr='5px' fontSize='0.85rem'/> <Text fontSize='0.8rem' lineHeight='0.8rem'>~ 20 min</Text>
              </Flex>
            </Flex>
            <Text textTransform='uppercase' fontWeight='bold' fontSize='1.15rem'>Redefine Software <ExternalLinkIcon fontSize='1rem' pos='relative' top='-2px'/></Text>
          </Flex>

          <Text mt='20px' as='span' fontSize='0.8rem' fontWeight='bold'>DESCRIPTION: <Text as='span' fontSize='0.9rem' lineHeight='1rem' fontWeight='400'>
            The book starts off with asking then answering some of the most fundamental questions about our work. Questions we usually don't even think about,
            concerning the very nature of software and development itself. Why? Because these answers define the core philosophy of Full Context Development.</Text>
          </Text>
          {restricted && <Tag pos='absolute' bottom='-14px' right='14px' colorScheme='green' boxShadow='md'><Icon as={VscUnlock} mr='5px'/> Free Access</Tag>}
        </LinkBox>

        <LinkBox
          as={Flex}
          direction='column'
          w='85%'
          maxW='405px'
          bg={useExternalColorModeValue('white', 'rgb(34, 40, 45)')}
          borderRadius='10px'
          boxShadow='xl'
          minH='150px'
          p='20px'
        >
          <Flex direction='column' w='100%'>
            <Flex direction='row' justify='space-between' mt='-8px'>
              <Flex>
                <Text fontSize='1.3rem'>💵</Text>
              </Flex>
              <Flex color='#888' mt='6px'>
                <Text fontSize='0.8rem' lineHeight='1.3rem' mr='10px'>Last updated:</Text> <Text fontSize='0.8rem' lineHeight='1.3rem'>09.07.2021</Text>
              </Flex>
            </Flex>
            <Flex direction='row' justify='space-between'>
              <Flex>
                <LinkOverlay href='/book/chapter-2'>
                  <Text textTransform='uppercase' fontSize='0.85rem' ml='2px'>Chapter 2.</Text>
                </LinkOverlay>
              </Flex>
              <Flex color='#888' mt='4px'>
                <TimeIcon mr='5px' fontSize='0.85rem'/> <Text fontSize='0.8rem' lineHeight='0.8rem'>~ 17 min</Text>
              </Flex>
            </Flex>
            <Text textTransform='uppercase' fontWeight='bold' fontSize='1.15rem'>Defining Business Value <ExternalLinkIcon fontSize='1rem' pos='relative' top='-2px'/></Text>
          </Flex>

          <Text mt='20px' as='span' fontSize='0.8rem' fontWeight='bold'>DESCRIPTION: <Text as='span' fontSize='0.9rem' lineHeight='1rem' fontWeight='400'>
            Here we discuss the frequently mentioned but rarely understood term: business value. Examining what it really is,
            formulating our own definition that's actionable by software engineers and identifying all the ways, on a very high level,
            how software can deliver it.
            </Text>
          </Text>
          {restricted && <Tag pos='absolute' bottom='-14px' right='14px' colorScheme='green' boxShadow='md'><Icon as={VscUnlock} mr='5px'/> Free Access</Tag>}
        </LinkBox>

        <LinkBox
          as={Flex}
          direction='column'
          w='85%'
          maxW='405px'
          bg={useExternalColorModeValue('white', 'rgb(34, 40, 45)')}
          borderRadius='10px'
          boxShadow='xl'
          minH='150px'
          p='20px'
        >
          <Flex direction='column' w='100%'>
            <Flex direction='row' justify='space-between' mt='-8px'>
              <Flex>
                <Text fontSize='1.3rem'>🏦</Text>
              </Flex>
              <Flex color='#888' mt='6px'>
                <Text fontSize='0.8rem' lineHeight='1.3rem' mr='10px'>Last updated:</Text> <Text fontSize='0.8rem' lineHeight='1.3rem'>09.07.2021</Text>
              </Flex>
            </Flex>
            <Flex direction='row' justify='space-between'>
              <Flex>
                <LinkOverlay href='/book/chapter-3'>
                  <Text textTransform='uppercase' fontSize='0.85rem' ml='2px'>Chapter 3.</Text>
                </LinkOverlay>
              </Flex>
              <Flex color='#888' mt='4px'>
                <TimeIcon mr='5px' fontSize='0.85rem'/> <Text fontSize='0.8rem' lineHeight='0.8rem'>~ 14 min</Text>
              </Flex>
            </Flex>
            <Text textTransform='uppercase' fontWeight='bold' fontSize='1.15rem'>Business & Development <ExternalLinkIcon fontSize='1rem' pos='relative' top='-2px'/></Text>
          </Flex>

          <Text mt='20px' as='span' fontSize='0.8rem' fontWeight='bold'>DESCRIPTION: <Text as='span' fontSize='0.9rem' lineHeight='1rem' fontWeight='400'>
            We follow up with the other side of our work: technology. This chapter describes all the fundamental areas where
            technology changes can influence the business environment and the core effects it can make. This completes a high level framework
            that helps to see our actions as developers in their full context.
            </Text>
          </Text>
          {restricted && <Tag pos='absolute' bottom='-14px' right='14px' colorScheme='green' boxShadow='md'><Icon as={VscUnlock} mr='5px'/> Free Access</Tag>}
        </LinkBox>

        <LinkBox
          as={Flex}
          direction='column'
          w='85%'
          maxW='405px'
          bg={useExternalColorModeValue('white', 'rgb(34, 40, 45)')}
          borderRadius='10px'
          boxShadow='xl'
          minH='150px'
          p='20px'
        >
          <Flex direction='column' w='100%'>
            <Flex direction='row' justify='space-between' mt='-8px'>
              <Flex>
                <Text fontSize='1.3rem'>📈</Text>
              </Flex>
              <Flex color='#888' mt='6px'>
                <Text fontSize='0.8rem' lineHeight='1.3rem' mr='10px'>Last updated:</Text> <Text fontSize='0.8rem' lineHeight='1.3rem'>09.07.2021</Text>
              </Flex>
            </Flex>
            <Flex direction='row' justify='space-between'>
              <Flex>
                <LinkOverlay href='/book/chapter-4'>
                  <Text textTransform='uppercase' fontSize='0.85rem' ml='2px'>Chapter 4.</Text>
                </LinkOverlay>
              </Flex>
              <Flex color='#888' mt='4px'>
                <TimeIcon mr='5px' fontSize='0.85rem'/> <Text fontSize='0.8rem' lineHeight='0.8rem'>~ 21 min</Text>
              </Flex>
            </Flex>
            <Text textTransform='uppercase' fontWeight='bold' fontSize='1.15rem'>Influencing Business Value <ExternalLinkIcon fontSize='1rem' pos='relative' top='-2px'/></Text>
          </Flex>

          <Text mt='20px' as='span' fontSize='0.8rem' fontWeight='bold'>DESCRIPTION: <Text as='span' fontSize='0.9rem' lineHeight='1rem' fontWeight='400'>
            It's time to get concrete. Here we discuss the exact business mechanics how the User API delivers the 4 business value types.
            This ensures our system is grounded on real facts. Then we summarize the actions developers can take to influence each value category.
            </Text>
          </Text>
        </LinkBox>

        <LinkBox
          as={Flex}
          direction='column'
          w='85%'
          maxW='405px'
          bg={useExternalColorModeValue('white', 'rgb(34, 40, 45)')}
          borderRadius='10px'
          boxShadow='xl'
          minH='150px'
          p='20px'
        >
          <Flex direction='column' w='100%'>
            <Flex direction='row' justify='space-between' mt='-8px'>
              <Flex>
                <Text fontSize='1.3rem'>🙎‍♂️</Text>
              </Flex>
              <Flex color='#888' mt='6px'>
                <Text fontSize='0.8rem' lineHeight='1.3rem' mr='10px'>Last updated:</Text> <Text fontSize='0.8rem' lineHeight='1.3rem'>09.07.2021</Text>
              </Flex>
            </Flex>
            <Flex direction='row' justify='space-between'>
              <Flex>
                <LinkOverlay href='/book/chapter-5'>
                  <Text textTransform='uppercase' fontSize='0.85rem' ml='2px'>Chapter 5.</Text>
                </LinkOverlay>
              </Flex>
              <Flex color='#888' mt='4px'>
                <TimeIcon mr='5px' fontSize='0.85rem'/> <Text fontSize='0.8rem' lineHeight='0.8rem'>~ 23 min</Text>
              </Flex>
            </Flex>
            <Text textTransform='uppercase' fontWeight='bold' fontSize='1.15rem'>Defining User Value <ExternalLinkIcon fontSize='1rem' pos='relative' top='-2px'/></Text>
          </Flex>

          <Text mt='20px' as='span' fontSize='0.8rem' fontWeight='bold'>DESCRIPTION: <Text as='span' fontSize='0.9rem' lineHeight='1rem' fontWeight='400'>
            This chapter teaches what's relevant to a software engineer about the fundamentals of user experience 
            so we can later discuss our influence over this area and evaluate our technical decisions with all
            consequences in mind.
            </Text>
          </Text>
        </LinkBox>

        <LinkBox
          as={Flex}
          direction='column'
          w='85%'
          maxW='405px'
          bg={useExternalColorModeValue('white', 'rgb(34, 40, 45)')}
          borderRadius='10px'
          boxShadow='xl'
          minH='150px'
          p='20px'
        >
          <Flex direction='column' w='100%'>
            <Flex direction='row' justify='space-between' mt='-8px'>
              <Flex>
                <Text fontSize='1.3rem'>🖱️</Text>
              </Flex>
              <Flex color='#888' mt='6px'>
                <Text fontSize='0.8rem' lineHeight='1.3rem' mr='10px'>Last updated:</Text> <Text fontSize='0.8rem' lineHeight='1.3rem'>09.07.2021</Text>
              </Flex>
            </Flex>
            <Flex direction='row' justify='space-between'>
              <Flex>
                <LinkOverlay href='/book/chapter-6'>
                  <Text textTransform='uppercase' fontSize='0.85rem' ml='2px'>Chapter 6.</Text>
                </LinkOverlay>
              </Flex>
              <Flex color='#888' mt='4px'>
                <TimeIcon mr='5px' fontSize='0.85rem'/> <Text fontSize='0.8rem' lineHeight='0.8rem'>~ 28 min</Text>
              </Flex>
            </Flex>
            <Text textTransform='uppercase' fontWeight='bold' fontSize='1.15rem'>Users & Development <ExternalLinkIcon fontSize='1rem' pos='relative' top='-2px'/></Text>
          </Flex>

          <Text mt='20px' as='span' fontSize='0.8rem' fontWeight='bold'>DESCRIPTION: <Text as='span' fontSize='0.9rem' lineHeight='1rem' fontWeight='400'>
            Here you will learn not only about the ways we have to create positive experiences for the users
            but all the nitty-gritty technical details how to actually implement that with the everyday work wo do.
            Rest assured it's relevant even to all engineers regardless of specialization.
            </Text>
          </Text>
        </LinkBox>

        <LinkBox
          as={Flex}
          direction='column'
          w='85%'
          maxW='405px'
          bg={useExternalColorModeValue('white', 'rgb(34, 40, 45)')}
          borderRadius='10px'
          boxShadow='xl'
          minH='150px'
          p='20px'
        >
          <Flex direction='column' w='100%'>
            <Flex direction='row' justify='space-between' mt='-8px'>
              <Flex>
                <Text fontSize='1.3rem'>👌</Text>
              </Flex>
              <Flex color='#888' mt='6px'>
                <Text fontSize='0.8rem' lineHeight='1.3rem' mr='10px'>Last updated:</Text> <Text fontSize='0.8rem' lineHeight='1.3rem'>09.07.2021</Text>
              </Flex>
            </Flex>
            <Flex direction='row' justify='space-between'>
              <Flex>
                <LinkOverlay href='/book/chapter-7'>
                  <Text textTransform='uppercase' fontSize='0.85rem' ml='2px'>Chapter 7.</Text>
                </LinkOverlay>
              </Flex>
              <Flex color='#888' mt='4px'>
                <TimeIcon mr='5px' fontSize='0.85rem'/> <Text fontSize='0.8rem' lineHeight='0.8rem'>~ 5 min</Text>
              </Flex>
            </Flex>
            <Text textTransform='uppercase' fontWeight='bold' fontSize='1.15rem'>Influencing User Value <ExternalLinkIcon fontSize='1rem' pos='relative' top='-2px'/></Text>
          </Flex>

          <Text mt='20px' as='span' fontSize='0.8rem' fontWeight='bold'>DESCRIPTION: <Text as='span' fontSize='0.9rem' lineHeight='1rem' fontWeight='400'>
            This chapter offers a clean overview of the discussed practical actions we can take
            to improve a software product's appeal.
            It also draws insightful conclusions about the developers' unique role in delivering great UX.
            </Text>
          </Text>
        </LinkBox>

        <LinkBox
          as={Flex}
          direction='column'
          w='85%'
          maxW='405px'
          bg={useExternalColorModeValue('white', 'rgb(34, 40, 45)')}
          borderRadius='10px'
          boxShadow='xl'
          minH='150px'
          p='20px'
        >
          <Flex direction='column' w='100%'>
            <Flex direction='row' justify='space-between' mt='-8px'>
              <Flex>
                <Text fontSize='1.3rem'>👨‍💻</Text>
              </Flex>
              <Flex color='#888' mt='6px'>
                <Text fontSize='0.8rem' lineHeight='1.3rem' mr='10px'>Last updated:</Text> <Text fontSize='0.8rem' lineHeight='1.3rem'>09.07.2021</Text>
              </Flex>
            </Flex>
            <Flex direction='row' justify='space-between'>
              <Flex>
                <LinkOverlay href='/book/chapter-8'>
                  <Text textTransform='uppercase' fontSize='0.85rem' ml='2px'>Chapter 8.</Text>
                </LinkOverlay>
              </Flex>
              <Flex color='#888' mt='4px'>
                <TimeIcon mr='5px' fontSize='0.85rem'/> <Text fontSize='0.8rem' lineHeight='0.8rem'>~ 11 min</Text>
              </Flex>
            </Flex>
            <Text textTransform='uppercase' fontWeight='bold' fontSize='1.15rem'>Our Position In The Organization <ExternalLinkIcon fontSize='1rem' pos='relative' top='-2px'/></Text>
          </Flex>

          <Text mt='20px' as='span' fontSize='0.8rem' fontWeight='bold'>DESCRIPTION: <Text as='span' fontSize='0.9rem' lineHeight='1rem' fontWeight='400'>
            Here we set the stage for the next couple of chapters about the organizational aspect of our work.
            It explains how much of the full context reaches us in a typical software company
            and how can we uniquely utilize that knowledge. This clarifies the baseline the book teaches you to exceed. 
            </Text>
          </Text>
        </LinkBox>

        <LinkBox
          as={Flex}
          direction='column'
          w='85%'
          maxW='405px'
          bg={useExternalColorModeValue('white', 'rgb(34, 40, 45)')}
          borderRadius='10px'
          boxShadow='xl'
          minH='150px'
          p='20px'
        >
          <Flex direction='column' w='100%'>
            <Flex direction='row' justify='space-between' mt='-8px'>
              <Flex>
                <Text fontSize='1.3rem'>🏢</Text>
              </Flex>
              <Flex color='#888' mt='6px'>
                <Text fontSize='0.8rem' lineHeight='1.3rem' mr='10px'>Last updated:</Text> <Text fontSize='0.8rem' lineHeight='1.3rem'>09.07.2021</Text>
              </Flex>
            </Flex>
            <Flex direction='row' justify='space-between'>
              <Flex>
                <LinkOverlay href='/book/chapter-9'>
                  <Text textTransform='uppercase' fontSize='0.85rem' ml='2px'>Chapter 9.</Text>
                </LinkOverlay>
              </Flex>
              <Flex color='#888' mt='4px'>
                <TimeIcon mr='5px' fontSize='0.85rem'/> <Text fontSize='0.8rem' lineHeight='0.8rem'>~ 31 min</Text>
              </Flex>
            </Flex>
            <Text textTransform='uppercase' fontWeight='bold' fontSize='1.15rem'>Defining Organization Value <ExternalLinkIcon fontSize='1rem' pos='relative' top='-2px'/></Text>
          </Flex>

          <Text mt='20px' as='span' fontSize='0.8rem' fontWeight='bold'>DESCRIPTION: <Text as='span' fontSize='0.9rem' lineHeight='1rem' fontWeight='400'>
            Our technical choices can deeply affect the efficiency of organizations. Every semi-experienced developer knows this too well.
            This chapter explains the elementary knowledge about organizational structure and performance
            to help you understand all the relevant factors while discussing our influence over this area.
            </Text>
          </Text>
        </LinkBox>

        <LinkBox
          as={Flex}
          direction='column'
          w='85%'
          maxW='405px'
          bg={useExternalColorModeValue('white', 'rgb(34, 40, 45)')}
          borderRadius='10px'
          boxShadow='xl'
          minH='150px'
          p='20px'
        >
          <Flex direction='column' w='100%'>
            <Flex direction='row' justify='space-between' mt='-8px'>
              <Flex>
                <Text fontSize='1.3rem'>📊</Text>
              </Flex>
              <Flex color='#888' mt='6px'>
                <Text fontSize='0.8rem' lineHeight='1.3rem' mr='10px'>Last updated:</Text> <Text fontSize='0.8rem' lineHeight='1.3rem'>09.07.2021</Text>
              </Flex>
            </Flex>
            <Flex direction='row' justify='space-between'>
              <Flex>
                <LinkOverlay href='/book/chapter-10'>
                  <Text textTransform='uppercase' fontSize='0.85rem' ml='2px'>Chapter 10.</Text>
                </LinkOverlay>
              </Flex>
              <Flex color='#888' mt='4px'>
                <TimeIcon mr='5px' fontSize='0.85rem'/> <Text fontSize='0.8rem' lineHeight='0.8rem'>~ 29 min</Text>
              </Flex>
            </Flex>
            <Text textTransform='uppercase' fontWeight='bold' fontSize='1.15rem'>Organization & Development <ExternalLinkIcon fontSize='1rem' pos='relative' top='-2px'/></Text>
          </Flex>

          <Text mt='20px' as='span' fontSize='0.8rem' fontWeight='bold'>DESCRIPTION: <Text as='span' fontSize='0.9rem' lineHeight='1rem' fontWeight='400'>
            The main topics discussed here are the 2 major process optimization methodologies,
            specifically adopted by the author to the software development workflow. This is a hands down take
            on the subject that's easily applicable in technical decision making.
            </Text>
          </Text>
        </LinkBox>

        <LinkBox
          as={Flex}
          direction='column'
          w='85%'
          maxW='405px'
          bg={useExternalColorModeValue('white', 'rgb(34, 40, 45)')}
          borderRadius='10px'
          boxShadow='xl'
          minH='150px'
          p='20px'
        >
          <Flex direction='column' w='100%'>
            <Flex direction='row' justify='space-between' mt='-8px'>
              <Flex>
                <Text fontSize='1.3rem'>🌀</Text>
              </Flex>
              <Flex color='#888' mt='6px'>
                <Text fontSize='0.8rem' lineHeight='1.3rem' mr='10px'>Last updated:</Text> <Text fontSize='0.8rem' lineHeight='1.3rem'>09.07.2021</Text>
              </Flex>
            </Flex>
            <Flex direction='row' justify='space-between'>
              <Flex>
                <LinkOverlay href='/book/chapter-11'>
                  <Text textTransform='uppercase' fontSize='0.85rem' ml='2px'>Chapter 11.</Text>
                </LinkOverlay>
              </Flex>
              <Flex color='#888' mt='4px'>
                <TimeIcon mr='5px' fontSize='0.85rem'/> <Text fontSize='0.8rem' lineHeight='0.8rem'>~ 28 min</Text>
              </Flex>
            </Flex>
            <Text textTransform='uppercase' fontWeight='bold' fontSize='1.15rem'>Influencing Organization Value <ExternalLinkIcon fontSize='1rem' pos='relative' top='-2px'/></Text>
          </Flex>

          <Text mt='20px' as='span' fontSize='0.8rem' fontWeight='bold'>DESCRIPTION: <Text as='span' fontSize='0.9rem' lineHeight='1rem' fontWeight='400'>
            You will learn about the 2 final APIs set up by the book, the Organization and Developer APIs, which define our practical tools
            to affect the organization's performance and offer guidance in evaluating the effects of our choices on the life of other sofware engineers.
            </Text>
          </Text>
        </LinkBox>

        <LinkBox
          as={Flex}
          direction='column'
          w='85%'
          maxW='405px'
          bg={useExternalColorModeValue('white', 'rgb(34, 40, 45)')}
          borderRadius='10px'
          boxShadow='xl'
          minH='150px'
          p='20px'
        >
          <Flex direction='column' w='100%'>
            <Flex direction='row' justify='space-between' mt='-8px'>
              <Flex>
                <Text fontSize='1.3rem'>⚖️</Text>
              </Flex>
              <Flex color='#888' mt='6px'>
                <Text fontSize='0.8rem' lineHeight='1.3rem' mr='10px'>Last updated:</Text> <Text fontSize='0.8rem' lineHeight='1.3rem'>09.07.2021</Text>
              </Flex>
            </Flex>
            <Flex direction='row' justify='space-between'>
              <Flex>
                <LinkOverlay href='/book/chapter-12'>
                  <Text textTransform='uppercase' fontSize='0.85rem' ml='2px'>Chapter 12.</Text>
                </LinkOverlay>
              </Flex>
              <Flex color='#888' mt='4px'>
                <TimeIcon mr='5px' fontSize='0.85rem'/> <Text fontSize='0.8rem' lineHeight='0.8rem'>~ 41 min</Text>
              </Flex>
            </Flex>
            <Text textTransform='uppercase' fontWeight='bold' fontSize='1.15rem'>Tech Evaluation <ExternalLinkIcon fontSize='1rem' pos='relative' top='-2px'/></Text>
          </Flex>

          <Text mt='20px' as='span' fontSize='0.8rem' fontWeight='bold'>DESCRIPTION: <Text as='span' fontSize='0.9rem' lineHeight='1rem' fontWeight='400'>
            The wider context of our work is finally connected with specific technical attributes in this chapter.
            You will learn to identify the timeless properties of any software technology and to follow their effects along
            the full context of the product.
            </Text>
          </Text>
        </LinkBox>

        <LinkBox
          as={Flex}
          direction='column'
          w='85%'
          maxW='405px'
          bg={useExternalColorModeValue('white', 'rgb(34, 40, 45)')}
          borderRadius='10px'
          boxShadow='xl'
          minH='150px'
          p='20px'
        >
          <Flex direction='column' w='100%'>
            <Flex direction='row' justify='space-between' mt='-8px'>
              <Flex>
                <Text fontSize='1.3rem'>👨‍🏫</Text>
              </Flex>
              <Flex color='#888' mt='6px'>
                <Text fontSize='0.8rem' lineHeight='1.3rem' mr='10px'>Last updated:</Text> <Text fontSize='0.8rem' lineHeight='1.3rem'>09.07.2021</Text>
              </Flex>
            </Flex>
            <Flex direction='row' justify='space-between'>
              <Flex>
                <LinkOverlay href='/book/chapter-13'>
                  <Text textTransform='uppercase' fontSize='0.85rem' ml='2px'>Chapter 13.</Text>
                </LinkOverlay>
              </Flex>
              <Flex color='#888' mt='4px'>
                <TimeIcon mr='5px' fontSize='0.85rem'/> <Text fontSize='0.8rem' lineHeight='0.8rem'>~ 19 min</Text>
              </Flex>
            </Flex>
            <Text textTransform='uppercase' fontWeight='bold' fontSize='1.15rem'>Work Methodology <ExternalLinkIcon fontSize='1rem' pos='relative' top='-2px'/></Text>
          </Flex>

          <Text mt='20px' as='span' fontSize='0.8rem' fontWeight='bold'>DESCRIPTION: <Text as='span' fontSize='0.9rem' lineHeight='1rem' fontWeight='400'>
            In the final chapter we build up a system that helps to identify and track the real values of any software project
            and to constantly align our decisions with them. This calls for collaboration between the different professions and functions
            of a company but there's also advice what to do if there's no central buy-in.
            </Text>
          </Text>
        </LinkBox>

        <LinkBox
          as={Flex}
          direction='column'
          w='85%'
          maxW='405px'
          bg={useExternalColorModeValue('white', 'rgb(34, 40, 45)')}
          borderRadius='10px'
          boxShadow='xl'
          minH='150px'
          p='20px'
        >
          <Flex direction='column' w='100%'>
            <Flex direction='row' justify='space-between' mt='-8px'>
              <Flex>
                <Text fontSize='1.3rem'>🧭</Text>
              </Flex>
              <Flex color='#888' mt='6px'>
                <Text fontSize='0.8rem' lineHeight='1.3rem' mr='10px'>Last updated:</Text> <Text fontSize='0.8rem' lineHeight='1.3rem'>09.07.2021</Text>
              </Flex>
            </Flex>
            <Flex direction='row' justify='space-between'>
              <Flex>
                <LinkOverlay href='/book/guide-1'>
                  <Text textTransform='uppercase' fontSize='0.85rem' ml='2px'>Guide 1.</Text>
                </LinkOverlay>
              </Flex>
              <Flex color='#888' mt='4px'>
                <TimeIcon mr='5px' fontSize='0.85rem'/> <Text fontSize='0.8rem' lineHeight='0.8rem'>~ 23 min</Text>
              </Flex>
            </Flex>
            <Text textTransform='uppercase' fontWeight='bold' fontSize='1.15rem'>Busiess Context Definition <ExternalLinkIcon fontSize='1rem' pos='relative' top='-2px'/></Text>
          </Flex>

          <Text mt='20px' as='span' fontSize='0.8rem' fontWeight='bold'>DESCRIPTION: <Text as='span' fontSize='0.9rem' lineHeight='1rem' fontWeight='400'>
            These guides offer exact processes to follow when identifying the value-defining elements of the full context.
            Here you will learn how to analyze the purely business related factors that should influence your decision-making process.
            </Text>
          </Text>
        </LinkBox>

        <LinkBox
          as={Flex}
          direction='column'
          w='85%'
          maxW='405px'
          bg={useExternalColorModeValue('white', 'rgb(34, 40, 45)')}
          borderRadius='10px'
          boxShadow='xl'
          minH='150px'
          p='20px'
        >
          <Flex direction='column' w='100%'>
            <Flex direction='row' justify='space-between' mt='-8px'>
              <Flex>
                <Text fontSize='1.3rem'>🧭</Text>
              </Flex>
              <Flex color='#888' mt='6px'>
                <Text fontSize='0.8rem' lineHeight='1.3rem' mr='10px'>Last updated:</Text> <Text fontSize='0.8rem' lineHeight='1.3rem'>09.07.2021</Text>
              </Flex>
            </Flex>
            <Flex direction='row' justify='space-between'>
              <Flex>
                <LinkOverlay href='/book/guide-2'>
                  <Text textTransform='uppercase' fontSize='0.85rem' ml='2px'>Guide 2.</Text>
                </LinkOverlay>
              </Flex>
              <Flex color='#888' mt='4px'>
                <TimeIcon mr='5px' fontSize='0.85rem'/> <Text fontSize='0.8rem' lineHeight='0.8rem'>~ 12 min</Text>
              </Flex>
            </Flex>
            <Text textTransform='uppercase' fontWeight='bold' fontSize='1.15rem'>User Context Definition <ExternalLinkIcon fontSize='1rem' pos='relative' top='-2px'/></Text>
          </Flex>

          <Text mt='20px' as='span' fontSize='0.8rem' fontWeight='bold'>DESCRIPTION: <Text as='span' fontSize='0.9rem' lineHeight='1rem' fontWeight='400'>
            The user context includes the real problems the application is trying to solve and discusses the ways to find the desired software properties
            that can fulfill them.
            </Text>
          </Text>
        </LinkBox>

        <LinkBox
          as={Flex}
          direction='column'
          w='85%'
          maxW='405px'
          bg={useExternalColorModeValue('white', 'rgb(34, 40, 45)')}
          borderRadius='10px'
          boxShadow='xl'
          minH='150px'
          p='20px'
        >
          <Flex direction='column' w='100%'>
            <Flex direction='row' justify='space-between' mt='-8px'>
              <Flex>
                <Text fontSize='1.3rem'>🧭</Text>
              </Flex>
              <Flex color='#888' mt='6px'>
                <Text fontSize='0.8rem' lineHeight='1.3rem' mr='10px'>Last updated:</Text> <Text fontSize='0.8rem' lineHeight='1.3rem'>09.07.2021</Text>
              </Flex>
            </Flex>
            <Flex direction='row' justify='space-between'>
              <Flex>
                <LinkOverlay href='/book/guide-3'>
                  <Text textTransform='uppercase' fontSize='0.85rem' ml='2px'>Guide 3.</Text>
                </LinkOverlay>
              </Flex>
              <Flex color='#888' mt='4px'>
                <TimeIcon mr='5px' fontSize='0.85rem'/> <Text fontSize='0.8rem' lineHeight='0.8rem'>~ 14 min</Text>
              </Flex>
            </Flex>
            <Text textTransform='uppercase' fontWeight='bold' fontSize='1.15rem'>Organization Context Definition <ExternalLinkIcon fontSize='1rem' pos='relative' top='-2px'/></Text>
          </Flex>

          <Text mt='20px' as='span' fontSize='0.8rem' fontWeight='bold'>DESCRIPTION: <Text as='span' fontSize='0.9rem' lineHeight='1rem' fontWeight='400'>
            Here you will learn to identify the strengths and weaknesses of any development process and a way to make
            technology choices that further the strengths and counter the weaknesses.
            </Text>
          </Text>
        </LinkBox>

        <LinkBox
          as={Flex}
          direction='column'
          w='85%'
          maxW='405px'
          bg={useExternalColorModeValue('white', 'rgb(34, 40, 45)')}
          borderRadius='10px'
          boxShadow='xl'
          minH='150px'
          p='20px'
        >
          <Flex direction='column' w='100%'>
            <Flex direction='row' justify='space-between' mt='-8px'>
              <Flex>
                <Text fontSize='1.3rem'>🧭</Text>
              </Flex>
              <Flex color='#888' mt='6px'>
                <Text fontSize='0.8rem' lineHeight='1.3rem' mr='10px'>Last updated:</Text> <Text fontSize='0.8rem' lineHeight='1.3rem'>09.07.2021</Text>
              </Flex>
            </Flex>
            <Flex direction='row' justify='space-between'>
              <Flex>
                <LinkOverlay href='/book/guide-4'>
                  <Text textTransform='uppercase' fontSize='0.85rem' ml='2px'>Guide 4.</Text>
                </LinkOverlay>
              </Flex>
              <Flex color='#888' mt='4px'>
                <TimeIcon mr='5px' fontSize='0.85rem'/> <Text fontSize='0.8rem' lineHeight='0.8rem'>~ 21 min</Text>
              </Flex>
            </Flex>
            <Text textTransform='uppercase' fontWeight='bold' fontSize='1.15rem'>Development Context Definition <ExternalLinkIcon fontSize='1rem' pos='relative' top='-2px'/></Text>
          </Flex>

          <Text mt='20px' as='span' fontSize='0.8rem' fontWeight='bold'>DESCRIPTION: <Text as='span' fontSize='0.9rem' lineHeight='1rem' fontWeight='400'>
            WIP
            </Text>
          </Text>
        </LinkBox>
      </FlexGrid>
    </Flex>
  </>
}