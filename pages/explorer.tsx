import { Flex, Text, Icon, Box } from '@chakra-ui/react'
import Head from 'components/Head'
import { MdTravelExplore } from 'react-icons/md'
import { useEffect, useState } from 'react'
import { contextExplanations } from 'constants/graphs/main'
import { useCallback } from 'react'
import { createDetailsGraph } from 'lib/graphs/details.graph'
import { createMainGraph } from 'lib/graphs/main.graph'


const titleM = { base: '60px auto 25px auto', md: '25px auto 0 auto' }
const sloganFontSize = { base: '1.2rem', md: '1.5rem' }
const textW90 = { base: '90%', md: '100%' }
const textP20 = { base: '0 20px', md: '0' }
const introIconFs = { base: '2rem', md: '3rem' }

export default function Explorer() {
  const [contextItem, setCtxItem] = useState(null)

  const initiateDetailsGraph = useCallback((detail) => {
    createDetailsGraph(detail, setCtxItem)
  }, [])
  
  const setContextItem = useCallback((item) => {
    const ctxItem = contextExplanations[item?.id] || null
    setCtxItem(ctxItem)
    ctxItem && initiateDetailsGraph(ctxItem)
  }, [])

  
  useEffect(() => {
    createMainGraph(setContextItem)

  },[])

  return (
    <>
      <Head title='Full Context Explorer • Full Context Development'/>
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
          Full Context Explorer
        </Text>

        <Flex maxW='900px' direction='column' align='center' mb='40px' id='list'>
          <Text textAlign='center' fontSize={introIconFs} color='black' mb='15px'>
            <Icon as={MdTravelExplore} />
          </Text>
          <Text textAlign='start' fontSize='sm' color='rgb(55, 65, 81)' lineHeight='28px' w={textW90} p={textP20} >
            We will offer powerful, interactive visualizations to help you navigate the complex relationships of technology
            and financial results in the Full Context of your project. This graph highlights the fundamental ways how technology
            can deliver business value for software (or any kind of) products. It's also detailed in Chapter 2 & 3 of the book.
            You as a software engineer can influence all of them through your work. The way you do that is explored in the material
            but it's not that hard to figure out the basic effects even only using this (relatively simple) chart.
            Similar visualizations adding fine-grained technology properties into the mix will be part of the final release.
          </Text>
        </Flex>

        <Flex w='100%' direction='row' align='center' mb='60px' justify='space-around' px='60px'>
          <Flex maxW='500px' direction='column' w='100%' h='100%' mr='40px' align='center'>
            <Box><Text fontSize='xl' mb='10px' fontWeight='bold'>Item Details</Text></Box>
            <Flex w='100%' h='500px' bg='#f3f3f3' borderRadius='md' direction='column' align='center' padding='20px'>
              <Box id='details-graph' w='100%' h='100%' display={contextItem ? 'block' : 'none'}/>
              <Flex w='100%' h='100%' direction='column' align='center' display={contextItem ? 'none' : 'flex'}>
                <Text mt='30px' px='30px' fontSize='md'>
                  As you click / tap a line or a square in the main graph you will see their detailed components here.
                </Text>
              </Flex>
            </Flex>
          </Flex>
          <Flex maxW='1100px' direction='column' w='100%' h='100%' align='center'>
            <Box><Text fontSize='xl' mb='10px' fontWeight='bold'>Business Values &lt;--&gt; Financial API &lt;--&gt; User API</Text></Box>
            <Box id='graph' maxW='1100px' w='100%' h='500px' bg='#222' borderRadius='lg' />
          </Flex>
        </Flex>
        <Flex maxW='1680px' w='95%' minH='80px' direction='row' align='center' bg='#f3f3f3' borderRadius='md' mb='100px' justify='space-around'>
          {!contextItem ? 
            <>
              <Text fontSize='xl'>Instructions</Text>
              <Text fontSize='sm'>
                You can hover over the lines and the squares to see every connected value highlighted on the chart.
                If you click / tap them you will see an explanation in this box about the item or connection.
              </Text>
            </>
            : 
            contextItem.type === 'edge' ? <Flex direction='column'>
              {contextItem.lvl === 1 ? <Text textAlign='center'>How <Text as='span' fontWeight='bold'>{contextItem.n1}</Text> can <Text as='span' fontWeight='bold'>{contextItem.n2}</Text></Text>: null}
              {contextItem.lvl > 1 ? <Text textAlign='center'>The influence of <Text as='span' fontWeight='bold'>{contextItem.n1}</Text> over <Text as='span' fontWeight='bold'>{contextItem.n2}</Text></Text>: null}
            </Flex> : null
          }
        </Flex>

      </Flex>
    </>
  )
}