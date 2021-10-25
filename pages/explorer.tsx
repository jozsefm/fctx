import { Flex, Text, Icon, Box } from '@chakra-ui/react'
import Head from 'components/Head'
import { MdTravelExplore } from 'react-icons/md'
import { useEffect } from 'react'
import cytoscape from 'cytoscape'
import { graph } from 'constants/graph'

const titleM = { base: '60px auto 25px auto', md: '25px auto 0 auto'}
const sloganFontSize = { base: '1.2rem', md: '1.5rem' }
const textW90 = {base: '90%', md: '100%'}
const textP20 = {base: '0 20px', md: '0'}
const introIconFs = {base: '2rem', md: '3rem'}
const introTextFs = { base: '0.95rem', md: '16px' }

export default function Explorer() {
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
            'label': 'data(name)',
            'background-color': 'data(bg)',
            shape: 'data(shape)',
            height: 'data(h)',
            width: 'data(w)',
          }
        },
        {
          selector: 'edge',
          style: {
            'width': 'data(width)',
            'line-opacity': 0.4,
            'line-fill': 'solid',
            'curve-style': 'unbundled-bezier',
            'line-style': 'solid',
            'line-color': 'gray'
          }
        },
        {
          selector: '.selected-edge',
          style: {
            'width': '15',
            'line-opacity': 0.5,
            'line-color': 'rgb(140, 222, 255)',
          }
        },
        {
          selector: 'node',
          style: {
            color: 'white',
            'text-halign': 'right',
            'text-valign': 'center',
            'font-size': '22'
          }
        },
        {
          selector: '.highlight',
          style: {
            'background-color': 'pink'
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
    });

    cyGraph.on('mouseover', 'edge', function(evt){
      var edge = evt.target;
      edge.addClass(['active-edge'])
      const source = edge.source()
      const color = source.style('background-color')
      edge.style('line-color', color)

      const targets = [edge.target()]
      while (targets.length) {
        const target = targets.pop()
        target.style('width', 24)

        const outEdges = target.outgoers()
        outEdges.each((edge) => {
          edge.addClass(['active-edge'])
          edge.style('line-color', color)
          targets.push(edge.target())
        })
      }
    })

    cyGraph.on('mouseout', 'edge', function(evt){
      var edge = evt.target;
      edge.removeClass(['active-edge'])
      edge.removeStyle()

      const targets = [edge.target()]
      while (targets.length) {
        const target = targets.pop()
        target.removeStyle()

        const outEdges = target.outgoers()
        outEdges.each((edge) => {
          edge.removeClass(['active-edge'])
          edge.removeStyle()
          targets.push(edge.target())
        })
      }
    })

    cyGraph.on('tap', 'edge', function(evt){
      var edge = evt.target;
      edge.toggleClass(['selected-edge'])
    })
    
    cyGraph.on('mouseover', 'node', function(evt){
      var node = evt.target;
      node.addClass(['active-node'])
    })

    cyGraph.on('mouseout', 'node', function(evt){
      var node = evt.target;
      node.removeClass(['active-node'])
    })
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

        <Flex maxW='1000px' direction='column' align='center' mb='40px' id='list'>
          <Text textAlign='center' fontSize={introIconFs} color='black' mb='15px'>
            <Icon as={MdTravelExplore} />
          </Text>
          <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' w={textW90} p={textP20} >
            We will offer powerful, interactive visualizations to help you navigate the complex relationships of the Full Context of your project.
          </Text>
        </Flex>

        <Flex maxW='1400px' w='100%' direction='column' align='center' mb='100px'>
          <Box id='graph' w='100%' h='100%' minH='500px' bg='#222'/>
        </Flex>

      </Flex>
    </>
  )
}