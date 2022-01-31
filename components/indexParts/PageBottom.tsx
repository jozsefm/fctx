import { Flex, List, ListIcon, ListItem, Text, Icon, Box } from '@chakra-ui/react'
import Image from 'next/image'
import { VscCalendar } from 'react-icons/vsc'
import { GiTechnoHeart } from 'react-icons/gi'
import { NewsletterCard } from 'components/NewsletterCard'
import { CgSun } from 'react-icons/cg'
import { BsCloudSun } from 'react-icons/bs'

const introTextFs = {base: '1rem', md: '16px'}

export default function BelowFold6() {
  return (
    <>
      <Flex direction='row' w='100%' align='flex-start' mt='30px' justify='center' p='15px 0 15px 0' bg='#fff' color='rgb(55, 65, 81)' maxW='1350px'>
        <Flex direction='column' align='flex-start' w='300px'>
          <Box w='100%' h='auto' mt='25px'>
            <Image width='300px' height='290px' priority src='/joe.jpg' alt='A Picture of Joe the author - he looks handsome and radiates of development expertiese, xD - nope'/>
          </Box>
        </Flex>
        <Flex direction='column' w='calc(100% - 300px)' ml='80px'>
          <Text textAlign='start' fontSize='1rem' fontWeight='700' lineHeight='1.1' mb='10px' w='90%' minW='292px' p='0 20px'>
            About the author
          </Text>
          <Text textAlign='start' fontSize='3.75rem' fontWeight='700' lineHeight='1.1' mb='30px' w='90%' minW='292px' p='0 20px'>
            Hi! I'm Joe
          </Text>
          <Text textAlign='start' fontSize={introTextFs} lineHeight='22px'w='90%' minW='292px' p='0 20px' >
            Full name József Miskolczy. A Lead Frontend Developer from Debrecen, Hungary. 
          </Text>
          <Text textAlign='start' fontSize={introTextFs} lineHeight='22px' mb='15px' w='90%' maxW='620px' minW='292px' p='0 20px' >
            I have been diving deep into the undocumented relationship of code and money in the last two years to
            make it as painless as possible for software developers to handle the business side of our work. As a fresh lead
            I often felt clueless on how to align technical choices with business expectations and to my surprise I couldn't find
            a comprehensive, practical guide written for everyday developers. My goal with this book is to fill this gap.
          </Text>
        </Flex>
      </Flex>
      <Flex direction='row' w='100%' align='flex-start' mt='100px' justify='center' p='15px 0 15px 0' bg='#fff' color='rgb(55, 65, 81)' maxW='1350px'>
        <Flex direction='column' align='flex-start' w='300px' h='200px'>
          
        </Flex>
        <Flex direction='column' w='calc(100% - 300px)' ml='80px'>
          <Text textAlign='start' fontSize='2rem' fontWeight='700' lineHeight='1.1' mb='30px' w='90%' minW='292px' p='0 20px'>
            About Early Access
          </Text>
          <Text textAlign='start' fontSize={introTextFs} lineHeight='22px' mb='15px' w='90%' maxW='670px' minW='292px' p='0 20px' >
            I'm not done yet. The material is roughly 60% ~ 70% ready and in the middle of reorganization around the code to money roadmap.
            The detailed progress is shown on the Book Overview page.
            Every major idea is included and the whole system of Full Context Development is built up in the version accessible today,
            what's missing are some details about the covered/planned topics.
            Still, I wanted to release the book so if you are interested you can follow along as I finish and refine the material or even give some
            feedback and influence how the final version will turn out to be. You can also subscribe to the newletter to stay up to date about
            my progress and related ideas.
          </Text>
        </Flex>
      </Flex>
      <Flex direction='column' w='100%' overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#fff' id='newsletter'>
        <NewsletterCard />
      </Flex>
    </>
  )
}
