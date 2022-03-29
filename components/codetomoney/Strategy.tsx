import { Flex, Text, Image as ChakraImage, UnorderedList, ListItem } from '@chakra-ui/react'
import { BsCheck2Square, BsListCheck } from 'react-icons/bs'
import Image from 'next/image'
import { FaGraduationCap } from 'react-icons/fa'
import { AiOutlineCode } from 'react-icons/ai'
import { CgComponents } from 'react-icons/cg'
import { ImageContribution, ImageWrapper } from 'components/reviews/common'
import { checkListSx, CurrencyList, evalDir, InfoBox, mapToCheckList, QaList } from 'pages/code-to-money-roadmap'

const businessIdeaPoints = [
  () => <>What are the sustainable competitive advantages of the product?</>,
  () => <>What are the essential system components to deliver, support and improve them?</>,
  () => <>Which are the critical software quality attributes in delivering and keeping them?</>,
  () => <>Who are the targets of the current strategic goals?</>,
  () => <>What are the required technical capabilities to reach them? <br /> Define it regarding: resource usage, language support, presence on target platforms, legal and standards compliance</>,
]

export default function Strategy() {
  return (
    <>
      <ImageWrapper>
        <Image priority layout='fill' src='/img/blog/remix/strategy1.jpg' objectFit='cover' objectPosition='0 91%'/>
        <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px' align='center'>
          <ChakraImage className='svg' width='90px' height='90px' src='/img/blog/remix/strategy.svg' />
        </Flex>
      </ImageWrapper>
      <ImageContribution><a href='https://www.freepik.com/photos/people' target='_blank'>People photo created by tirachardz - www.freepik.com</a></ImageContribution>
      <InfoBox infoBoxHeader='Checklist' expanded border='1px solid #e8e8e8' borderRadius='xl' bg={'#e8e8e859'} icon={BsCheck2Square} boxShadow={'xl'} m={'50px 0 50px 0'}>
        <Flex minW='100%' direction='column' align='flex-start' justify='center' sx={checkListSx}>
          {businessIdeaPoints.map(mapToCheckList)}
        </Flex>
      </InfoBox>
      <InfoBox infoBoxHeader='Tech evaluation' border='3px solid #e8e8e8' borderRadius='xl' bg={'#e8e8e859'} icon={BsListCheck} mb={'20px'}>
        <Flex minW='100%' direction={evalDir} align='flex-start' justify='space-between'>
          <QaList types={['SQAs', 'Capabilities']} />
          <CurrencyList type='Business Opportunity' code='bo' />
        </Flex>
      </InfoBox>
      <InfoBox infoBoxHeader='Components of a business strategy' border='3px solid #98a4f5' borderRadius='xl' bg={'#f2f3ff'} color={'#485bdb'} icon={CgComponents} mb={'20px'}>
        <Flex minW='100%' direction='column'>
          <Text fontWeight='bold'>DESCRIPTION: <Text fontWeight='400' as='span'>The defined scope, values and aims of the organization for a given time period, regarding the outcomes over the following:</Text></Text>
          <UnorderedList mt='20px'>
            <ListItem>
              <Text>The company's influence over its targeted geographical and societal areas</Text>
            </ListItem>
            <ListItem>
              <Text>The lives of its users / customers</Text>
            </ListItem>
            <ListItem>
              <Text>The company's financial performance</Text>
            </ListItem>
            <ListItem>
              <Text>The company's internal matters and organizational performance</Text>
            </ListItem>
          </UnorderedList>
          <Text mt='20px' fontWeight='bold'>SUMMARY:</Text>
          <Text mt='10px'>
            The business- vision, mission and strategy manifests the leadership's plans with
            the above points and shows their understanding of the required knowledge of this stage.
            One key goal of all these efforts is to create sustainable competitive advantages.
            They should also show it clearly for every employee and customer what are the goals of the company. Our
            ultimate task is the realization of the business strategy. Every decisions we make should be aligned with it. 
          </Text>
        </Flex>
      </InfoBox>
      <InfoBox infoBoxHeader='The required knowledge' border='3px solid #a7e5b7' borderRadius='xl' bg={'#f2fff4'} color={'#4bbb2f'} icon={FaGraduationCap}  mb={'20px'}>
        <Flex minW='100%'>
          <UnorderedList>
            <ListItem>
              <Text>GENERIC: How to build a sustainable business, all aspects included (financial, organizational, marketing, sales, HR, etc...)</Text>
            </ListItem>
            <ListItem>
              <Text>DOMAIN SPECIFIC: How to maximize the business' performance in the current/targeted industry with the current/planned products and available resources</Text>
            </ListItem>
          </UnorderedList>
        </Flex>
      </InfoBox>
      <InfoBox infoBoxHeader="The developer perspective" border='3px solid #f59898' borderRadius='xl' bg={'#fff2f2'} color={'#c12020'} icon={AiOutlineCode} mb={'20px'}>
        <Flex minW='100%' direction='column'>
          <Text>
            The vision and mission statements are not closely related to technical
            concerns but if your IT skills and capabilities are limited in any way you might
            have to align your goals with them.
          </Text>
          <Text mt='15px'>
            If a scientific project you want to develop requires a supercomputer but you 
            can't get access to one you need to rethink your goals/product ideas. 
            (or work on getting founding, networking, etc... to alleviate the issue)
          </Text>
          <Text mt='15px'>
            On the other hand, the targeted people and scope of operation determines
            many quality attributes about the software the codebase and the processes
            alike. Technically these can be inferred: Scale of workload,
            Language support, Platform support, Law and standards compliance
            even some of the Functionality. 
          </Text>
        </Flex>
      </InfoBox>
    </>
  )
}