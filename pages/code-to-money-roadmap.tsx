import { Flex, Text, Icon, Collapse, useDisclosure, Box, Image as ChakraImage, SkeletonText, Checkbox, Textarea } from '@chakra-ui/react'
import { ImageContribution, ImageWrapper } from 'components/reviews/common'
import { NextSeo } from 'next-seo'
import { BsCheck2Square, BsInfoCircle, BsListCheck } from 'react-icons/bs'
import Image from 'next/image'
import { PostHeading } from 'components/blog/PostElements'
import { useCallback, useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { VscNote } from 'react-icons/vsc'
import { FiCheckSquare, FiMinimize2 } from 'react-icons/fi'
import { FaExpandAlt } from 'react-icons/fa'
import { IoIosArrowDown, IoIosArrowUp } from 'react-icons/io'
import { IoCheckboxOutline } from 'react-icons/io5'
import { MdOutlineLibraryAddCheck } from 'react-icons/md'

const roadmapSEO = {
  title: "Code To Money Roadmap Checklist • Full Context Development",
  description: "",
  canonical: 'https://www.fullcontextdevelopment.com/code-to-money',
  openGraph: {
    url: 'https://www.fullcontextdevelopment.com/code-to-money',
    title: '',
    description: "",
    site_name: 'Code To Money Roadmap Checklist • Full Context Development',
    type: 'article',
    images: [
      {
        url: '',
        width: 1600,
        height: 900,
        alt: '',
        type: 'image/jpeg',
      },
    ],
  }
}

const marginTop = {
  base: '50px'
}
const marginBottom = {
  base: '100px'
}
const paddingTops = ['176px !important', '120px !important', '82px !important', '91px !important']
const layoutMW: any = {
  base: '100%',
  md: '790px',
}
const layoutW: any = {
  base: '100%'
}
const layoutM: any = {
  base: '0 20px',
  md: '0 auto',
}
const titleFs = { base: '1.5rem', md: '1.8rem' }
const sloganFs = { base: '0.9rem', md: '0.9rem' }
const instructionsMt = { base: '50px' }

const tracksMt = {
  base: '50px'
}

const chListM = {
  base: '50px 0 25px 0'
}

const stageMt = {
  base: '100px'
}

const checkListSx = {
  '.chakra-checkbox': {
    alignItems: 'flex-start'
  },
  '.chakra-checkbox__control': {
    position: 'relative',
    top: '3px'
  },
  '.chakra-checkbox__label': {
    fontSize: '1rem'
  }
}

const evalDir: any = {
  base: 'column',
  md: 'row'
}

const infoIcon = () => <Icon as={BsInfoCircle} mr='10px' color='#50a35e' />

const mapToCheckList = (Point, i, arr) => {
  const [show, setShow] = useState(false)
  const chkRef = useRef(null)
  
  const onClick = useCallback(({ target }) => {
    console.log(target.checked)
    setShow(target.checked)
  }, [])

  return <Flex mb={i !== arr.length -1 ? '40px' : null} direction='column' w={'100%'} key={i}>
    <Checkbox size='lg' ref={chkRef} onChange={onClick}>
      <Point />
    </Checkbox>
    <Collapse  in={show} animateOpacity>
      <Flex
        w='100%'
        pl='28px'
        direction='column'
        align='flex-start'
        mt='10px'
      >
        <Text display='flex' alignItems='center' fontSize='0.7rem' pos='relative' left='-1px' mb='10px'><Icon fontSize='1.1rem' as={VscNote} mr='5px' />DESCRIPTION:</Text>
        <Textarea bg='white' fontStyle='italic' />
        <Flex pb='40px' w='100%' borderBottom={i !== arr.length -1 ? '1px solid #bbbbbb' : null} />
      </Flex>
    </Collapse >
  </Flex>
}

const businessIdeaPoints = [
  () => <>What is the business problem the product/feature/improvement aims to solve? <br /> Describe it without mentioning anything - <i>or as little as possible</i> - about software.</>,
  () => <>Identify what constitutes a high quality - <i>or a good enough</i> - solution to the problem from the users' perspective. Focus on the most cruical factors.</>,
  () => <>Identify the necessary fundamental programming tools and technologies to implement such a solution. Keep it hight-level, don't go into the details here.</>,
  () => <>Define the required skills, software and infrastructure to use those tools and technologies. Ensure you have them or change the idea to match your capabilities.</>,
]

export default function CodeToMoneyTool() {
  const [ Strategy, setStrategy ] = useState(null)
  const [ OrgProc, setOrgProc ] = useState(null)
  const [ Product, setProduct ] = useState(null)
  const [ Design, setDesign ] = useState(null)
  const [ Software, setSoftware ] = useState(null)
  const [ Implementation, setImplementation ] = useState(null)
  const [ Delivery, setDelivery ] = useState(null)
  const [ Operation, setOperation ] = useState(null)
  const [ Feedback, setFeedback ] = useState(null)
  const [ Impact, setImpact ] = useState(null)
  
  useEffect(() => {
    const Impact = dynamic(
      () => import('../components/codetomoney/Impact'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setImpact(() => <Impact />)

    const Strategy = dynamic(
      () => import('../components/codetomoney/Strategy'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setStrategy(() => <Strategy />)

    const OrgProc = dynamic(
      () => import('../components/codetomoney/OrgProc'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setOrgProc(() => <OrgProc />)

    const Product = dynamic(
      () => import('../components/codetomoney/Product'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setProduct(() => <Product />)

    const Design = dynamic(
      () => import('../components/codetomoney/Design'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setDesign(() => <Design />)

    const Software = dynamic(
      () => import('../components/codetomoney/Software'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setSoftware(() => <Software />)

    const Implementation = dynamic(
      () => import('../components/codetomoney/Implementation'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setImplementation(() => <Implementation />)

    const Delivery = dynamic(
      () => import('../components/codetomoney/Delivery'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setDelivery(() => <Delivery />)

    const Operation = dynamic(
      () => import('../components/codetomoney/Operation'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setOperation(() => <Operation />)

    const Feedback = dynamic(
      () => import('../components/codetomoney/Feedback'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setFeedback(() => <Feedback />)
  }, [])

  return (
    <>
      <NextSeo {...roadmapSEO} />
      <Flex
        h='auto'
        w='100%'
        direction={'column'}
        align={'center'}
        fontFamily='Inter,"Trebuchet MS",Oxygen,Ubuntu,Cantarell,Fira Sans,Droid Sans,Helvetica Neue,sans-serif'
        mt={marginTop}
        mb={marginBottom}
        pt={paddingTops}
      >
        <Flex maxW={layoutMW} w={layoutW} m={layoutM} minH='calc(100vh - 91px)' align='center' justify='flex-start' direction='column' pos='relative'>
          <Text
            textAlign={'center'}
            fontSize={titleFs}
            color='black'
            lineHeight='1.2'
            mb={'20px'}
            w='100%'
            minW='270px'
            textTransform='uppercase'
            letterSpacing='0.08rem'
            textShadow='0px 0px 6px #00000038'
          >
            Code to Money Roadmap
          </Text>
          <Text
            textAlign={'center'}
            fontSize={sloganFs}
            color='black'
            lineHeight='1.5'
            m={'0'}
            w='100%'
            maxW='387px'
            textTransform='uppercase'
            letterSpacing='0rem'
            textShadow='0px 0px 6px #00000038'
            fontStyle='italic'
          >
            The programmer's checklist for making technical decisions that maximizes revenue and minimizes costs
          </Text>
          <InfoBox infoBoxHeader="INSTRUCTIONS: What's this and how should you use it?" icon={infoIcon} mt={instructionsMt} maxW='100%' w='720px' minor textToggle bg='#ecefff' border={'1px solid #bdc7ff'}>
            <Text>A jkaskjahs kjhd kajhsd kajshd kajsd</Text>
          </InfoBox>
          <Flex pos='relative' minH='100%' minW='100%' mt={tracksMt} pt='160px'>
            <Track type='Revenue' color='#bfdcf3' textColor='#839cd1' textMl={'300px'} lineW={'280px'}/>
            <Track type='Costs' color='#ffd6d6' textColor='#d18383' offset={1} textMl={'296px'} lineW={'276px'}/>
            <Track type='Customer Experience' offset={2} color='#fff5d2' textColor='#d1bf83'/>
            <Flex w='100%' direction='column'>
            <PostHeading id='idea'>
              Stage 1: Business Idea
            </PostHeading>
              <ImageWrapper>
                <Image priority layout='fill' src='/img/blog/remix/idea2.jpg' objectFit='cover' objectPosition='0 57%'/>
                <Flex pos='relative' zIndex='2' margin='0 auto' align='center'>
                  <ChakraImage className='svg' width='90px' height='90px' src='/img/blog/remix/idea.svg' />
                </Flex>
              </ImageWrapper>
              <ImageContribution>Photo by <a href="https://unsplash.com/@flo_?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Floriane Vita</a> on <a href="https://unsplash.com/?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Unsplash</a></ImageContribution>
              <InfoBox infoBoxHeader='Checklist' expanded border='1px solid #e8e8e8' borderRadius='xl' bg={'#e8e8e859'} icon={BsCheck2Square} boxShadow={'xl'} >
                <Flex minW='100%' direction='column' align='flex-start' justify='center' sx={checkListSx}>
                  {businessIdeaPoints.map(mapToCheckList)}
                </Flex>
              </InfoBox>
              <InfoBox infoBoxHeader='Evaluation' expanded border='3px solid #e8e8e8' borderRadius='xl' bg={'#e8e8e859'}>
                <Flex minW='100%' direction={evalDir} align='flex-start' justify='center'>
                  <Flex></Flex>
                  <Flex></Flex>
                </Flex>
              </InfoBox>
              <PostHeading id='strategy' mt={stageMt}>
                Stage 2: Business Vision & Mission & Strategy
              </PostHeading>
              {Strategy}
              <PostHeading id='orgproc' mt={stageMt}>
                Stage 3: Organization & Processes
              </PostHeading>
              {OrgProc}
              <PostHeading id='product' mt={stageMt}>
                Stage 4: Product Strategy & Roadmap
              </PostHeading>
              {Product}
              <PostHeading id='design' mt={stageMt}>
                Stage 5: Product Design
              </PostHeading>
              {Design}
              <PostHeading id='software' mt={stageMt}>
                Stage 6: Sofware Design
              </PostHeading>
              {Software}
              <PostHeading id='implementation' mt={stageMt}>
                Stage 7: Implementation & QA
              </PostHeading>
              {Implementation}
              <PostHeading id='delivery' mt={stageMt}>
                Stage 8: Delivery
              </PostHeading>
              {Delivery}
              <PostHeading id='operation' mt={stageMt}>
                Stage 9: Operation
              </PostHeading>
              {Operation}
              <PostHeading id='feedback' mt={stageMt}>
                Stage 10: Feedback
              </PostHeading>
              {Feedback}
            </Flex>
          </Flex>
        </Flex>
      </Flex>
    </>
  )
}

const trackTypeFs = {
  base: '1.2rem'
}

const Track = ({ type, textMl='120px', lineW = '100px', offset = 0 , color, textColor }) => {
  return <Flex pos='absolute' top={20 + (offset * 30) + 'px'} left={-200 + (offset * 30) + 'px'} direction='row-reverse' h='100%' zIndex='-1'>
    <Text ml={textMl} pos='relative' top='-14px' color={textColor} fontWeight='600' fontSize={trackTypeFs} fontFamily='cursive'>
      {type} Factors
    </Text>
    <Flex h='30px' w={lineW} borderTop={`4px solid ${color}`} borderTopLeftRadius='8px' pos='absolute' left='0' top='0'/>
    <Flex minH='100%' w={'8px'} borderLeft={`4px solid ${color}`} borderTopLeftRadius='8px' pos='absolute' left='0' top='0'/>
  </Flex>
}

const ibFs = {
  base: '1rem'
}

const majorIbFs = {
  base: '1.75rem'
}

const ibMoreFs = {
  base: '0.8rem'
}
const ibToggleIconFs = {
  base: '1.3rem'
}

const ibContentP = {
  base: '10px 25px 20px 25px'
}

const infoBoxSx = {
  '.chakra-collapse': {
    width: '100%'
  }
}

export const InfoBox = ({ children, infoBoxHeader, icon: CustomIcon = null, border = '1px solid #cdcdcd', expanded = false, minor = false, textToggle = false, ...rest }) => {
  const [ initialCollapsed, setInitialCollapsed ] = useState(false)
  const { isOpen, onToggle } = useDisclosure()

  const onToggleClick = useCallback(() => {
    if (expanded && !initialCollapsed) {
      setInitialCollapsed(true)
    }
    onToggle()
  }, [expanded, initialCollapsed, onToggle])

  useEffect(() => {
    if (expanded && initialCollapsed) {
      onToggle()
    }
  }, [expanded, initialCollapsed])

  return <Flex borderRadius='lg' border={border} direction='column' align='center' justify='flex-start' sx={infoBoxSx} m={chListM} {...rest}>
    <Text fontSize={minor ? ibFs : majorIbFs} as='button' onClick={onToggleClick} display='flex' alignItems='center' justifyContent={minor ? 'flex-start' : 'center'} w='100%' px='10px' py='3px' pos='relative'>
      {CustomIcon ? <Flex mr='10px'><CustomIcon /> </Flex>: null}
      {infoBoxHeader}
      {textToggle ? <Text fontSize={ibMoreFs} fontStyle='italic' display='inlin-block' ml='10px' pos='absolute' right='10px'>Click to {isOpen || (expanded && !initialCollapsed) ? 'hide' : 'see'} the details</Text> : null}
      {!textToggle ? <Text fontSize={ibToggleIconFs} fontStyle='italic' display='inlin-block' ml='10px' pos='absolute' right='20px' top='15px'>{isOpen || (expanded && !initialCollapsed) ? <Icon as={IoIosArrowUp} /> : <Icon as={IoIosArrowDown} />}</Text> : null}
    </Text>
    <Collapse in={isOpen || (expanded && !initialCollapsed)} animateOpacity>
      <Box p={ibContentP} w='100%'>
        {children}
      </Box>
    </Collapse>
  </Flex>
}