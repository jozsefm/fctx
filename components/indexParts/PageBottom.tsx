import { Flex, List, ListIcon, ListItem, Text, Icon, Box } from '@chakra-ui/react'
import Image from 'next/image'
import { VscCalendar } from 'react-icons/vsc'
import { GiTechnoHeart } from 'react-icons/gi'
import { NewsletterCard } from 'components/NewsletterCard'

const introTextFs = {base: '1rem', md: '16px'}



export default function BelowFold4() {
  return (
    <>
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
