import { Flex, Text, Icon, Box, Accordion, AccordionItem, AccordionButton, AccordionIcon, AccordionPanel } from '@chakra-ui/react'
import Head from 'components/Head'
import { MdTravelExplore } from 'react-icons/md'
import { useContext, useEffect, useState } from 'react'
import { useCallback } from 'react'
import { createMainGraph } from 'lib/graphs/graph.vis'
import { descriptions } from 'constants/graphs/main'
import withSession, { SSRHandlerWithSession } from 'lib/server/withSession'
import { getSession } from 'lib/db/getSession'
import 'vis-network/styles/vis-network.css'
import { MobileContext } from 'contexts/MobileProvider'
// import { DeckGraph } from 'components/DeckGl'

export const getServerSideProps = withSession(async function (props) {
  const { req, res } = props
  try {
    const sessionId = req.session?.get('session')
    if (sessionId === undefined) {
      return { props: { loggedIn: false } }
    }

    if (sessionId) {
      const { hash } = await getSession({ sessionId })
      if (!hash) {
        return { props: { loggedIn: false } }
      }
    }
    return { props: { loggedIn: true } }
  } catch (error) {
    console.error('Explorer rendering issue: ', error)
    res.statusCode = 500
    return { props: { error: true } }
  }
} as SSRHandlerWithSession)

const titleM = { base: '50px auto 25px auto', md: '25px auto 0 auto' }
const sloganFontSize = { base: '1.2rem', md: '1.5rem' }
const textFontSize = { base: '.9rem', md: '1.1rem' }
const textW90 = { base: '90%', md: '100%' }
const textP20 = { base: '0 20px', md: '0' }
const introIconFs = { base: '2rem', md: '3rem' }
const layoutDir: any = {base: 'column-reverse', md: 'row'}
const layoutPadding = {base: '15px', md: '60px'}
const graphTitleFs = {base: 'md', md: 'xl'}
const descBoxMr = {base: '0', md: '40px'}
const descBoxW = { base: '100%', md: '60%' }

const marginTops = ['74px !important', '74px !important', '100px !important', '91px !important']

export default function Explorer({ loggedIn, error }) {
  const [contextItem, setCtxItem] = useState(null)
  const { isMobile } = useContext(MobileContext)
  
  const setContextItem = useCallback((items, edge) => {
    const firstItem = edge ? items?.[0] : items
    const ctxItem = descriptions[firstItem] || null
    if (ctxItem) {
      // to clean up any previous setting
      // the object in the descriptions array persist over the lifetime of the page
      ctxItem.clustered = false
    }
    if (ctxItem && edge && firstItem !== edge) {
      ctxItem.clustered = true
    }
    setCtxItem(ctxItem)
  }, [])

  
  useEffect(() => {
    createMainGraph(setContextItem, loggedIn, isMobile)
  }, [])
  
  const Description = contextItem?.text
  const Title = contextItem?.title

  return (
    <>
      <Head title='Full Context Explorer • Full Context Development'/>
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
          Full Context Explorer
          <Text as='span' color='blue.600'> - Demo version</Text>
        </Text>

        <Flex maxW='900px' direction='column' align='center' mb='40px' id='list'>
          <Text textAlign='center' fontSize={introIconFs} color='black' mb='15px'>
            <Icon as={MdTravelExplore} />
          </Text>
          <Text maxW='700px' textAlign='start' fontSize={textFontSize} color='black' mb='15px' w={textW90} p={textP20}>
            I will offer powerful, interactive visualizations to help you navigate the complex relationships of technology
            and financial results in the Full Context of your project. 
          </Text>
          <Accordion allowToggle  maxW='740px'>
            <AccordionItem>
              <h2>
                <AccordionButton>
                  <Box flex="1" textAlign="left">
                    See the explanation & instructions
                  </Box>
                  <AccordionIcon />
                </AccordionButton>
              </h2>
              <AccordionPanel pb={4}>
                <Text textAlign='start' fontSize='sm' color='rgb(55, 65, 81)' lineHeight='28px' p={textP20} >
                  This graph highlights the fundamental ways how technology can deliver business value for software (or any other kind of) products.
                  You can use it to visually see the consequences of technology choices over the most generic elements of the full context and get a feel for their impact.
                </Text>
                <Text textAlign='start' fontSize='sm' color='rgb(55, 65, 81)' lineHeight='28px' p={textP20} fontWeight='bold' >
                  How does it work?
                </Text>
                <Text textAlign='start' fontSize='sm' color='rgb(55, 65, 81)' lineHeight='28px' p={textP20} >
                  Hover over or click/tap the different elements to see their connections highlighted and their details explained.
                  Hovering does this temporarily but clicking/taping selects an element permanently until it's deselected or another element is choosen.
                  The circles with a border represent a category of subitems, they can be opened/closed by clicking them.
                  The size of nodes represents the level of influence we developers have over them.
                  The width of the edges show the relative impact of the source element over the target element.
                </Text>
                <Text textAlign='start' fontSize='sm' color='rgb(55, 65, 81)' lineHeight='28px' p={textP20} fontWeight='bold' >
                  Status
                </Text>
                <Text textAlign='start' fontSize='sm' color='rgb(55, 65, 81)' lineHeight='28px' p={textP20} >
                  Right now it's a very early version with limited information and functionality.
                  The main goal is to showcase how you will be able to effectively use all the information discussed in the book.
                  The final product will have every technical property included and connected to the relevant aspects of the full context.
                  Once the data is there I will also add search capability to the graph so you could look up relationships or elements based on their name or description.
                </Text>
              </AccordionPanel>
            </AccordionItem>
          </Accordion>
        </Flex>

        <Flex w='100%' direction={layoutDir} align='center' mb='60px' justify='space-around' px={layoutPadding}>
          <Flex maxW='500px' direction='column' w={descBoxW} h='100%' mr={descBoxMr} align='center'>
            <Box><Text fontSize='xl' mb='10px' fontWeight='bold'>Item Details</Text></Box>
            <Flex w='100%' h='500px' bg='#f3f3f3' borderRadius='md' direction='column' align='center' padding='10px'>
              {!contextItem ? 
                <Flex w='100%' h='100%' direction='column' align='center' display={contextItem ? 'none' : 'flex'}>
                  <Text mt='30px' px='30px' fontSize='md'>
                    As you click / tap the edges and nodes of the graph you will see their detailed explanation here.
                  </Text>
                </Flex>
                : 
                <Flex direction='column' align='center'>
                  <Title loggedIn={loggedIn} clustered={contextItem.clustered} />
                  <Description loggedIn={loggedIn}/>
                </Flex>
              }
            </Flex>
          </Flex>
          <Flex maxW='1100px' direction='column' w='100%' h='100%' align='center'>
            <Box><Text fontSize={graphTitleFs} mb='10px' fontWeight='bold'>Business Values &lt;--&gt; Financial API &lt;--&gt; User API</Text></Box>
            <Box id='graph' maxW='1100px' w='100%' h='500px' bg='#222' borderRadius='lg' pos='relative'>
              {/* <DeckGraph /> */}
            </Box>
          </Flex>
        </Flex>
      </Flex>
    </>
  )
}