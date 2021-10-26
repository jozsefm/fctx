import { Flex, Text, Icon, Box } from '@chakra-ui/react'
import Head from 'components/Head'
import { MdTravelExplore } from 'react-icons/md'
import { useEffect, useState } from 'react'
import cytoscape from 'cytoscape'
import cyCanvas from 'cytoscape-canvas'
import { contextExplanations, graph } from 'constants/graph'
import { useCallback } from 'react'

cyCanvas(cytoscape)

const titleM = { base: '60px auto 25px auto', md: '25px auto 0 auto' }
const sloganFontSize = { base: '1.2rem', md: '1.5rem' }
const textW90 = { base: '90%', md: '100%' }
const textP20 = { base: '0 20px', md: '0' }
const introIconFs = { base: '2rem', md: '3rem' }

export default function Explorer() {
  const [contextItem, setCtxItem] = useState(null)
  
  const setContextItem = useCallback((item) => setCtxItem(contextExplanations[item?.id] || null), [])

  
  useEffect(() => {
    const cyGraph = cytoscape({
      container: document.getElementById('graph'),
      elements: graph,
      layout: {
        name: 'preset'
      },
      style: [
        {
          selector: 'node',
          style: {
            'background-color': 'data(bg)',
            shape: 'data(shape)',
            height: 'data(h)',
            width: 'data(w)',
            'transition-property': 'color',
          }
        },
        {
          selector: 'edge',
          style: {
            'width': 'data(width)',
            'line-opacity': 0.35,
            'line-fill': 'solid',
            'curve-style': 'unbundled-bezier',
            'line-style': 'solid',
            'line-color': 'gray',
            'target-arrow-shape': 'triangle',
            'target-arrow-color': 'gray',
            'transition-property': 'color',
          }
        },
        {
          selector: '.active-edge',
          style: {
            'line-opacity': 0.5,
          }
        },
      ],
      wheelSensitivity: 0.3
    })

    const layer = cyGraph.cyCanvas()
    const canvas = layer.getCanvas()
    const ctx = canvas.getContext('2d')

    const highlightPath = function(evt) {
      const edge = evt.target;
      const addSelection = edge.data('highlighted')
      edge.addClass(['active-edge'])
      const source = edge.source()
      const color = source.style('background-color')
      source.data('marked', true)
      edge.style('line-color', color)
      edge.style('target-arrow-color', color)

      const targets = [edge.target()]
      while (targets.length) {
        const target = targets.pop()
        target.style('width', 24)
        target.data('marked', true)

        const outEdges = target.outgoers()
        outEdges.each((edge) => {
          edge.addClass(['active-edge'])
          if (addSelection) {
            edge.data('highlighted', true)
          }
          edge.style('line-color', color)
          edge.style('target-arrow-color', color)
          targets.push(edge.target())
        })
      }
    }

    const removePathHighlight = function(evt){
      const edge = evt.target;
      if (!edge.data('highlighted')) {
        edge.removeClass(['active-edge'])
        edge.removeStyle()

        const source = edge.source()
        source.data('marked', false)

        const targets = [edge.target()]
        while (targets.length) {
          const target = targets.pop()
          target.removeStyle()
          target.data('marked', false)

          const outEdges = target.outgoers()
          outEdges.each((edge) => {
            edge.removeClass(['active-edge'])
            edge.data('highlighted', false)
            edge.removeStyle()
            targets.push(edge.target())
          })
        }
      }
    }

    cyGraph.on('mouseover', 'edge', (evt) => {
      cyGraph.data('hovering', true)
      highlightPath(evt)
      cyGraph.nodes().forEach(function (node) {
        const marked = node.data('marked')
        if (!marked) {
          node.style('opacity', 0.4)
        }
      })
    })

    cyGraph.on('mouseout', 'edge', (evt) => {
      removePathHighlight(evt)
      const selectedEdge = cyGraph.data('selectedEdge')
      if (selectedEdge) {
        highlightPath({ target: selectedEdge })
      }
      const hovering = cyGraph.data('hovering')
      if (hovering) {
        cyGraph.data('hovering', false)
        cyGraph.nodes().forEach(function (node) {
          node.removeStyle()
        })
      }
    })

    cyGraph.on('tap', 'edge', function(evt){
      const edge = evt.target;
      if (edge) {
        const selectedEdge = cyGraph.data('selectedEdge')
        if (edge.data('highlighted')) {
          if (selectedEdge) {
            setContextItem(null)
            selectedEdge.data('highlighted', false)
            removePathHighlight({ target: selectedEdge })
            cyGraph.data('selectedEdge', null) // it can't preceed removePathHighlight
            cyGraph.nodes().forEach(function (node) {
              node.removeStyle()
            })
            cyGraph.data('hovering', false)
          }
          if (edge !== selectedEdge) { // It's on the same 'path' but starts from a later node in the chain then the previous highlighted path.
            edge.data('highlighted', true)
            cyGraph.data('selectedEdge', edge)
            highlightPath(evt)
            setContextItem(edge.data())
          }
        } else {
          setContextItem(edge.data())
          edge.data('highlighted', true)
          if (selectedEdge) {
            selectedEdge.data('highlighted', false)
            removePathHighlight({ target: selectedEdge })
          }
          cyGraph.data('selectedEdge', edge)
          highlightPath(evt)
        }
      }
    })
    
    cyGraph.on('mouseover', 'node', function (evt) {
      cyGraph.data('hovering', true)
      const node = evt.target;
      const edges = node.outgoers()
      edges.forEach(edge => {
        highlightPath({ target: edge })
      })
      cyGraph.nodes().forEach(function (node) {
        const marked = node.data('marked')
        if (!marked) {
          node.style('opacity', 0.4)
        }
      })
    })

    cyGraph.on('mouseout', 'node', function(evt){
      const node = evt.target;
      const selectedNode = cyGraph.data('selectedNode')
      if (node !== selectedNode) {
        const edges = node.outgoers()
        edges.forEach(edge => {
          removePathHighlight({ target: edge })
        })
        const selectedEdge = cyGraph.data('selectedEdge')
        if (selectedEdge) {
          selectedEdge.data('highlighted', true) // if it was not the first part of a longer highlighted path in a node highlight this gets removed
          highlightPath({ target: selectedEdge })
        }
      }
      const hovering = cyGraph.data('hovering')
      if (hovering) {
        cyGraph.data('hovering', false)
        cyGraph.nodes().forEach(function (node) {
          node.removeStyle()
        })
      }
    })

    cyGraph.on('tap', 'node', function (evt) {
      const node = evt.target;

      const selectedEdge = cyGraph.data('selectedEdge')
      if (selectedEdge) {
        selectedEdge.data('highlighted', false)
        removePathHighlight({ target: selectedEdge })
        cyGraph.data('selectedEdge', null) // it can't preceed removePathHighlight
      }

      cyGraph.data('selectedNode', node)
      const edges = node.outgoers()
      edges.forEach(edge => {
        if (edge.group === 'edges')
        highlightPath({ target: edge })
      })
      cyGraph.nodes().forEach(function (node) {
        const marked = node.data('marked')
        if (!marked) {
          node.style('opacity', 0.4)
        }
      })
    })

    cyGraph.on('render cyCanvas.resize', function () {
      ctx.font = '26px Arial'
      layer.resetTransform(ctx)
      layer.clear(ctx)
      layer.setTransform(ctx)

      const hovering = cyGraph.data('hovering')
    
      cyGraph.nodes().forEach(function (node) {
        ctx.fillStyle = !hovering ? 'white' : node.data('marked') ? 'white' : 'gray'
        const pos = node.position()
        const { w, name } = node.data()
        ctx.fillText(name, pos.x + w, pos.y + 10)
      })
    })

    cyGraph.zoom(0.56)
    cyGraph.panBy({ x: -10, y: 20 })
    cyGraph.$('node').lock()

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

        <Flex w='100%' direction='row' align='center' mb='100px' justify='space-around' px='60px'>
          <Flex maxW='500px' direction='column' w='100%' h='100%' mr='40px' align='center'>
            <Box><Text fontSize='xl' mb='10px' fontWeight='bold'>Details</Text></Box>
            <Flex w='100%' h='100%' minH='500px' bg='#f3f3f3' borderRadius='md' direction='column' align='center' padding='20px'>
              {!contextItem ? 
                <>
                  <Text fontSize='xl'>Instructions</Text>
                  <Text mt='30px' px='30px' fontSize='sm'>
                    You can hover over the lines and the squares to see every connected value highlighted on the chart
                    If you click / tap them you will see an explanation in this box about the item and how it affects
                    the connected elements.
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
          <Flex maxW='1100px' direction='column' w='100%' h='100%' align='center'>
            <Box><Text fontSize='xl' mb='10px' fontWeight='bold'>Business Values &lt;--&gt; Financial API &lt;--&gt; User API</Text></Box>
            <Box id='graph' maxW='1100px' w='100%' h='100%' minH='500px' bg='#222' borderRadius='lg' />
          </Flex>

        </Flex>

      </Flex>
    </>
  )
}