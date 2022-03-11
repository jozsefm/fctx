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
import { PostHeading, Quote } from 'components/blog/PostElements'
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
        legend: {
          position: 'bottom' as const, // sorry TypeScript I know better
          labels: {
            boxWidth: 10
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
    <Flex w='100%' h='auto' direction='column' borderRadius='md' border='1px solid #e4e4e4' bg='#f8f8f8' px='20px' py='10px' >
      <PostHeading id='glance' display='flex' alignItems='center' mt='5px'>
        <ChakraImage w='50px' h='50px' src='/blog/review/glance.svg' display='inline-block' mr='15px' />
        <Text w='calc(100% - 55px)' fontSize='1.5rem' textTransform='uppercase'>At a glance</Text>
        <Text w='100%' fontSize='1.4rem' textTransform='uppercase' textAlign='end'>Total Impact: {total.finalScore}</Text>
      </PostHeading>
      <Flex w='100%' mt='5px'>
        {types.map(type => {
          return (
            <Flex w='calc(100% / 5)' align='center' justify='center' key={type}>
              <ChakraImage w='40px' h='40px' src={`/blog/review/${type.toLocaleLowerCase()}-currency.svg`} />
              <Text ml='6px' fontWeight='bold'>{total[type].total}</Text>
            </Flex>
          )
        })}
      </Flex>
      <Flex w='100%'>
        <Quote bg='#f8f8f8'>
          Remix is an insane productivity booster. Its other contributions pale in comparison, but don't let this
          fool you. Those are significant, impactful benefits in their own right. You, however, have to carefully
          consider the characteristics of your project. The strengths of Remix can't shine everywhere.
        </Quote>
      </Flex>
      <Flex w='100%' h='auto'>
        <Bar options={options} data={data} />
      </Flex>
    </Flex>
  </>)
  
}