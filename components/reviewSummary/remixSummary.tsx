import { Flex, Image as ChakraImage, Text } from '@chakra-ui/react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { PostHeading } from 'components/blog/PostElements'
import { useMemo } from 'react'
import { Bar } from 'react-chartjs-2'

const types = [
  'BO',
  'CX',
  'PR',
  'UT',
  'CO'
]


export default function RemixAtAGlance({ scores, total }) {
  const { data, options } = useMemo(() => {
    const chartData = scores.reduce((acc, curr) => {
      const data = {}
    
      curr.results.forEach(result => {
        data[result.type] = result.total
      })
    
      types.forEach((type) => {
        if (data.hasOwnProperty(type)) {
          acc[type].push(data[type])
        } else {
          acc[type].push(null)
        }
      })
    
      return acc
     }, { BO: [], CX: [], PR: [], UT: [], CO: []  })
    
    
    
    ChartJS.register(
      CategoryScale,
      LinearScale,
      BarElement,
      Title,
      Tooltip,
      Legend
    )
    
    const options = {
      plugins: {
        title: {
          display: true,
          text: 'Total Scores Per Stage'
        },
        legend: {
          position: 'bottom' as const // sorry TypeScript I know better
        },
        elements: {
          bar: {
    
          }
        }
      },
      responsive: true,
      interaction: {
        mode: 'index' as const,
        intersect: false,
      }
    }
    
    const data = {
      labels: ['Stage 1', 'Stage 2', 'Stage 3', 'Stage 4', 'Stage 5', 'Stage 6', 'Stage 7', 'Stage 8', 'Stage 9', 'Stage 10'],
      datasets: [
        {
          label: 'Business Opportunity',
          data: chartData.BO,
          backgroundColor: 'rgb(22, 208, 208)',
        },
        {
          label: 'Customer Experience',
          data: chartData.CX,
          backgroundColor: 'rgb(255, 188, 74)',
        },
        {
          label: 'Productivity',
          data: chartData.PR,
          backgroundColor: 'rgb(93, 211, 98)',
        },
        {
          label: 'Utilization',
          data: chartData.UT,
          backgroundColor: 'rgb(103, 74, 167)',
        },
        {
          label: 'Costs',
          data: chartData.CO,
          backgroundColor: 'rgb(245, 119, 123)',
        },
      ],
    }

    return { data, options }
  }, [])

  return (<>
    <Flex w='100%' h='auto' direction='column' borderRadius='md' border='1px solid #e4e4e4' px='20px' py='20px' >
      <PostHeading id='glance' display='flex' alignItems='center'>
        <ChakraImage w='40px' h='40px' src='/blog/review/glance.svg' display='inline-block' mr='15px' />
        <Text w='calc(100% - 55px)'>At a glance: Remix</Text>
        <Text w='100%' fontSize='1.2rem' textTransform='uppercase' textAlign='end'>Total Impact: {total.finalScore}</Text>
      </PostHeading>
      <Flex w='100%' h='auto'>
        <Bar options={options} data={data} />
      </Flex>
    </Flex>
  </>)
  
}