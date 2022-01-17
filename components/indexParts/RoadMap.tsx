import { CheckIcon, StarIcon } from '@chakra-ui/icons'
import { Flex, Text, Image, Heading } from '@chakra-ui/react'
import { darkTextColor } from 'constants/styles/commonStyles'
import { VerticalTimeline, VerticalTimelineElement }  from 'react-vertical-timeline-component'
import 'react-vertical-timeline-component/style.min.css'

const bluText = { color: 'rgb(37,99,255)' }
const fontSizes = ['1.7rem', '1.9rem', '2rem', '1.1rem']
const headingLh = ['1.7rem', '1.9rem', '2rem', '1.5rem']
const titleMinH = { base: '110px', md: 'none' }

export default function BelowFold1() {

  return (
    <>
      <Flex w='100%' minH='100vh' direction='column' align='center' justify='flex-start' pb='50px' pt='120px' bg='#f3f3f3'>
        <Flex w='100%' maxW='1200px' direction='column' justify='center' align='center'>
          <Heading
            maxW='820px'
            minH={titleMinH}
            as='h3'
            color='rgb(52, 61, 72)'
            textAlign='center'
            lineHeight={headingLh}
            fontSize={fontSizes}
            fontWeight='700'
            pb='20px'
            textTransform='uppercase'
          >
            You will discover every <span style={bluText}>TIP</span> (Technology Impact Point)
            on the Code To Money road that you can use to influence the revenue made by the product

          </Heading>
        </Flex>
        <Flex w='100%' maxW='1200px' direction='column' justify='center' align='center'>
          <VerticalTimeline animate={true} lineColor={'rgba(52, 61, 72, 0.15)'}>
            <VerticalTimelineElement
              className="vertical-timeline-element--work"
              date="3 TIPs"
              contentStyle={{ borderTop: '3px solid rgb(193, 255, 229)' }}
              iconStyle={{ background: 'rgb(193, 255, 229)', color: '#fff' }}
              icon={<Image src='/timeline/strategy.svg' h='auto' w='68%' pos='relative' top='17%' left='17%' />}
            >
              <h3 className="vertical-timeline-element-title">The Birth Of The Software</h3>
              <h4 className="vertical-timeline-element-subtitle">Domain: Money</h4>
              <p>
                Every line of code is a descendant of a business idea.
                Learn the role of technology in shaping and implementing corporate strategy.
              </p>
            </VerticalTimelineElement>
            <VerticalTimelineElement
              className="vertical-timeline-element--work"
              date="9 TIPs"
              iconStyle={{ background: 'rgb(33, 150, 243)', color: '#fff' }}
              icon={<CheckIcon />}
            >
              <h3 className="vertical-timeline-element-title">Art Director</h3>
              <h4 className="vertical-timeline-element-subtitle">San Francisco, CA</h4>
              <p>
                Creative Direction, User Experience, Visual Design, SEO, Online Marketing
              </p>
            </VerticalTimelineElement>
            <VerticalTimelineElement
              className="vertical-timeline-element--work"
              date="2008 - 2010"
              iconStyle={{ background: 'rgb(33, 150, 243)', color: '#fff' }}
              icon={<CheckIcon />}
            >
              <h3 className="vertical-timeline-element-title">Web Designer</h3>
              <h4 className="vertical-timeline-element-subtitle">Los Angeles, CA</h4>
              <p>
                User Experience, Visual Design
              </p>
            </VerticalTimelineElement>
            <VerticalTimelineElement
              className="vertical-timeline-element--work"
              date="2006 - 2008"
              iconStyle={{ background: 'rgb(33, 150, 243)', color: '#fff' }}
              icon={<CheckIcon />}
            >
              <h3 className="vertical-timeline-element-title">Web Designer</h3>
              <h4 className="vertical-timeline-element-subtitle">San Francisco, CA</h4>
              <p>
                User Experience, Visual Design
              </p>
            </VerticalTimelineElement>
            <VerticalTimelineElement
              className="vertical-timeline-element--education"
              date="April 2013"
              iconStyle={{ background: 'rgb(233, 30, 99)', color: '#fff' }}
              icon={<CheckIcon />}
            >
              <h3 className="vertical-timeline-element-title">Content Marketing for Web, Mobile and Social Media</h3>
              <h4 className="vertical-timeline-element-subtitle">Online Course</h4>
              <p>
                Strategy, Social Media
              </p>
            </VerticalTimelineElement>
            <VerticalTimelineElement
              className="vertical-timeline-element--education"
              date="November 2012"
              iconStyle={{ background: 'rgb(233, 30, 99)', color: '#fff' }}
              icon={<CheckIcon />}
            >
              <h3 className="vertical-timeline-element-title">Agile Development Scrum Master</h3>
              <h4 className="vertical-timeline-element-subtitle">Certification</h4>
              <p>
                Creative Direction, User Experience, Visual Design
              </p>
            </VerticalTimelineElement>
            <VerticalTimelineElement
              className="vertical-timeline-element--education"
              date="2002 - 2006"
              iconStyle={{ background: 'rgb(233, 30, 99)', color: '#fff' }}
              icon={<CheckIcon />}
            >
              <h3 className="vertical-timeline-element-title">Bachelor of Science in Interactive Digital Media Visual Imaging</h3>
              <h4 className="vertical-timeline-element-subtitle">Bachelor Degree</h4>
              <p>
                Creative Direction, Visual Design
              </p>
            </VerticalTimelineElement>
            <VerticalTimelineElement
              iconStyle={{ background: 'rgb(16, 204, 82)', color: '#fff' }}
              icon={<StarIcon />}
            />
          </VerticalTimeline>
        </Flex>
        
      </Flex>
    </>
  )
}