import { useContext, useEffect, useState } from 'react'
import { Flex, Heading, Text, Box, Spinner, SkeletonText } from '@chakra-ui/react'
import styled from '@emotion/styled'
import { UserContext } from 'contexts/UserProvider'
import { BackgroundContext } from 'contexts/BackgroundProvider'
import { MobileContext } from 'contexts/MobileProvider'
import { Fade } from 'react-awesome-reveal'
import { NextSeo } from 'next-seo'
import TopBackground from 'components/TopBackground'
import { useRouter } from 'next/router'
import dynamic from 'next/dynamic'

const fontSizes = ['2.7rem', '2.9rem', '65px', '80px']
const headingLh = ['2.8rem', '3.1rem', '68px', '83px']
const earlyAccessFs = { base: '16px' }
const earlyAccessLh = { base: '18px' }
const earlyAccessMt = { base: '20px', lg: '25px' }
const headingMts = {base: null, lg: '25px'}
const sloganFontSize = { base: '1.7rem', md: '36px' }
const spacerHeights = ['80px', '125px', '160px']
const spacerMts = ['0', '30px', '0']
const featuresMaxW = { base: '100%', lg: '906px' }
const secondaryHeaderMb = { base: '20px', md: '80px' }
const FeaturesMb = { base: '50px', md: '120px' }
const titleMinH = { base: '110px', md: 'none' }

const FeaturesWrapper = styled(Flex)`
  -webkit-box-pack: justify;
  -webkit-font-smoothing: antialiased;

  .animation-content {
    width: 100%;
    margin: 15px 0px 30px;

    @media screen and (min-width: 48em) {
      width: calc(33.3333% - 15px);
    }

    @media screen and (min-width: 62em) {
      width: calc(33.3333% - 27px);
    }
  }
`
const FirstCol = styled.div`
  --color: #F55767;
  text-align: center;
`
const SecondCol = styled(FirstCol)`
  --color: #2563FF;
`
const ThirdCol = styled(FirstCol)`
  --color: #40975F;
`
const ColUpper = styled.div`
  max-width: 115px;
  margin: 0px auto 27px;
  position: relative;
`
const IconImage = styled.img`
  display: inline-block;
  max-width: 100%;
  height: auto;
  margin: 0px;
`
const ColLower = styled.div`
  max-width: 375px;
  margin: 0px auto;
`
const ColLowerHeader = styled.h3`
  color: var(--color);
  font-size: 17px;
  line-height: 28px;
  font-weight: 500;
  margin-bottom: 15px;
`
const ColLowerText = styled.p`
  color: rgba(52, 61, 72, 0.8);
  font-size: 15px;
  line-height: 22px;
  padding: 0px 10px;
  margin: 0px;
`
const PageWrapper = styled(Flex)`
  .heading-text {
    box-decoration-break: clone;
    -webkit-text-fill-color: transparent;
  }
`

const bluText = {color: '#2850e0'}

const indexSEO = {
  title: "Full Context Development",
  description: "The homepage of Full Context Software Development",
  canonical: 'https://www.fullcontextdevelopment.com',
  openGraph: {
    url: 'https://www.fullcontextdevelopment.com',
    title: 'Full Context Development',
    description: 'Where software engingeers can learn the art of tech decisions',
  },
}

const marginTop = ['87px !important', '87px !important', '100px !important', '91px !important']

export default function Index() {
  const [belowFold1, setBelowFold1] = useState(null)
  const [belowFold2, setBelowFold2] = useState(null)
  const [belowFold3, setBelowFold3] = useState(null)
  const [belowFold4, setBelowFold4] = useState(null)
  const { user } = useContext(UserContext)
  const { setBgView } = useContext(BackgroundContext)
  const { isMobile } = useContext(MobileContext)
  const router = useRouter()

  useEffect(() => {
    setBgView('index')
    if (user.loggedIn) {
      router.push('/home')
    } else {
      const Component1 = dynamic(
        () => import('../components/indexParts/Quotes'),
        { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
        <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
      </Flex> }
      )

      setBelowFold1(() => <Component1 />)

      const Component2 = dynamic(
        () => import('../components/indexParts/WallOfText'),
        { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
        <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
      </Flex> }
      )

      setBelowFold2(() => <Component2 />)

      const Component3 = dynamic(
        () => import('../components/indexParts/BookCallToAction'),
        { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
        <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
      </Flex> }
      )

      setBelowFold3(() => <Component3 />)

      const Component4 = dynamic(
        () => import('../components/indexParts/PageBottom'),
        { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
      </Flex> }
      )

      setBelowFold4(() => <Component4 />)
    }

  }, [user])

  return (
    <>
      <NextSeo {...indexSEO} />
      <PageWrapper
        h='auto'
        minH='100vh'
        w='100%'
        mt={marginTop}
        bg='transparent'
        direction='column'
        align='center'
        fontFamily='Inter,"Trebuchet MS",Roboto,Oxygen,Ubuntu,Cantarell,Fira Sans,Droid Sans,Helvetica Neue,sans-serif'
      >
        <TopBackground />
        <Heading
          maxW='1200px'
          minH={titleMinH}
          as='h1'
          mt={headingMts}
          color='transparent'
          textAlign='center'
          letterSpacing='1px'
          lineHeight={headingLh}
          fontSize={fontSizes}
          fontWeight='700'
          textDecoration='none'
          bg='linear-gradient(-70deg,#a2facf,#64acff)'
          bgClip='text'
          className='heading-text'
          zIndex='1'
        >
          Full Context Software Development
        </Heading>
        <Heading
          as='h5'
          mt={earlyAccessMt}
          textAlign='center'
          letterSpacing='1px'
          lineHeight={earlyAccessLh}
          fontSize={earlyAccessFs}
          fontWeight='700'
          textDecoration='none'
          color='#81d1e8'
          zIndex='1'
        >
          EARLY ACCESS
        </Heading>
        <Flex h={spacerHeights} mt={spacerMts} justify='center' align='flex-start' zIndex='1'></Flex>
        <Box
          m='0 auto 20px auto'
          w='80%'
          minW='270px'
        >
          <Fade direction={isMobile? 'up': 'left'} delay={100} triggerOnce>
            <Text
              textAlign='center'
              fontSize={sloganFontSize}
              fontWeight='700'
              color='rgb(15, 33, 55)'
              lineHeight='1.2'
              letterSpacing='-1px'
              >
              <span>Learn to <span style={bluText}>code</span> with <span style={bluText}>business</span> results in mind</span>
            </Text>
          </Fade>
        </Box>
        <Fade direction={isMobile? 'up': 'left'} delay={800} triggerOnce>
          <Text
            fontSize='14px'
            fontWeight='700'
            lineHeight='24px'
            mb={secondaryHeaderMb}
            letterSpacing='1.5px'
            color='#000'
            textTransform='uppercase'
            textAlign='center'
            px='15px'
          >
            <span>And pick up the secret skills of the best developers</span>
          </Text>
        </Fade>

        <Flex direction='column' w='100%' mb={FeaturesMb} align='center'>
          <FeaturesWrapper
            wrap='wrap'
            justify='space-between'
            maxW={featuresMaxW}
            w='100%'
            margin='0 auto'
            textShadow='rgb(0 0 0 / 0%) 1px 1px 1px'
            fontFamily='Roboto, sans-serif'
          >
            <Fade className='animation-content' direction={isMobile? 'left': 'up'} triggerOnce duration={400} delay={1700}>
              <div>
                <FirstCol>
                  <ColUpper>
                    <Box bg='#ffecef' borderRadius='40px'>
                      <IconImage alt="Unlock your product sense" src="data:image/svg+xml;base64,PHN2ZyAgIHhtbG5zOmRjPSJodHRwOi8vcHVybC5vcmcvZGMvZWxlbWVudHMvMS4xLyIgICB4bWxuczpjYz0iaHR0cDovL2NyZWF0aXZlY29tbW9ucy5vcmcvbnMjIiAgIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyIgICB4bWxuczpzdmc9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiAgIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgICB4bWxuczpzb2RpcG9kaT0iaHR0cDovL3NvZGlwb2RpLnNvdXJjZWZvcmdlLm5ldC9EVEQvc29kaXBvZGktMC5kdGQiICAgeG1sbnM6aW5rc2NhcGU9Imh0dHA6Ly93d3cuaW5rc2NhcGUub3JnL25hbWVzcGFjZXMvaW5rc2NhcGUiICAgaGVpZ2h0PSI5ODRwdCIgICB2aWV3Qm94PSItMTAgMCA5ODQgOTg0LjAyMTE2IiAgIHdpZHRoPSI5ODRwdCIgICB2ZXJzaW9uPSIxLjEiICAgaWQ9InN2ZzI1NzIiICAgc29kaXBvZGk6ZG9jbmFtZT0icHJvZHVjdC5zdmciICAgaW5rc2NhcGU6dmVyc2lvbj0iMS4wICg0MDM1YTRmYjQ5LCAyMDIwLTA1LTAxKSI+ICA8bWV0YWRhdGEgICAgIGlkPSJtZXRhZGF0YTI1NzgiPiAgICA8cmRmOlJERj4gICAgICA8Y2M6V29yayAgICAgICAgIHJkZjphYm91dD0iIj4gICAgICAgIDxkYzpmb3JtYXQ+aW1hZ2Uvc3ZnK3htbDwvZGM6Zm9ybWF0PiAgICAgICAgPGRjOnR5cGUgICAgICAgICAgIHJkZjpyZXNvdXJjZT0iaHR0cDovL3B1cmwub3JnL2RjL2RjbWl0eXBlL1N0aWxsSW1hZ2UiIC8+ICAgICAgICA8ZGM6dGl0bGU+PC9kYzp0aXRsZT4gICAgICA8L2NjOldvcms+ICAgIDwvcmRmOlJERj4gIDwvbWV0YWRhdGE+ICA8ZGVmcyAgICAgaWQ9ImRlZnMyNTc2IiAvPiAgPHNvZGlwb2RpOm5hbWVkdmlldyAgICAgaW5rc2NhcGU6ZG9jdW1lbnQtcm90YXRpb249IjAiICAgICBwYWdlY29sb3I9IiNmZmZmZmYiICAgICBib3JkZXJjb2xvcj0iIzY2NjY2NiIgICAgIGJvcmRlcm9wYWNpdHk9IjEiICAgICBvYmplY3R0b2xlcmFuY2U9IjEwIiAgICAgZ3JpZHRvbGVyYW5jZT0iMTAiICAgICBndWlkZXRvbGVyYW5jZT0iMTAiICAgICBpbmtzY2FwZTpwYWdlb3BhY2l0eT0iMCIgICAgIGlua3NjYXBlOnBhZ2VzaGFkb3c9IjIiICAgICBpbmtzY2FwZTp3aW5kb3ctd2lkdGg9IjE4NTgiICAgICBpbmtzY2FwZTp3aW5kb3ctaGVpZ2h0PSIxMDU3IiAgICAgaWQ9Im5hbWVkdmlldzI1NzQiICAgICBzaG93Z3JpZD0iZmFsc2UiICAgICBpbmtzY2FwZTp6b29tPSIwLjY3ODM1MzY1IiAgICAgaW5rc2NhcGU6Y3g9IjU1Ni41MjIyNyIgICAgIGlua3NjYXBlOmN5PSI2MjAuMjk4ODkiICAgICBpbmtzY2FwZTp3aW5kb3cteD0iLTgiICAgICBpbmtzY2FwZTp3aW5kb3cteT0iLTgiICAgICBpbmtzY2FwZTp3aW5kb3ctbWF4aW1pemVkPSIxIiAgICAgaW5rc2NhcGU6Y3VycmVudC1sYXllcj0ic3ZnMjU3MiIgLz4gIDxwYXRoICAgICBkPSJtIDY4OC4xMTMxNyw0NzEuMjE2NDYgYyAwLC05Mi4yMTQ4NCAtNTUuNTUwNzgsLTE3NS4zNTU0NiAtMTQwLjc1LC0yMTAuNjQ0NTIgLTg1LjE5NTMxLC0zNS4yODkwNyAtMTgzLjI2MTcxLC0xNS43ODUxNiAtMjQ4LjQ3MjY1LDQ5LjQyNTc4IC03OC4yNDIxOSw3OC4zMDg1OCAtODguOTQ5MjIsMjAxLjQ5OTk5IC0yNS4zNzg5MSwyOTIuMTI4OSA2My41NjY0MSw5MC42Mjg5IDE4My4wMzkwNiwxMjIuNTE1NjIgMjgzLjMxMjUsNzUuNjA5MzcgbCAtMS45NDE0LDQ2LjA1NDY5IGMgMCwwLjExMzI4IC0wLjAwNCwwLjIyNjU2IC0wLjAwNCwwLjMzOTg0IC0wLjAxMTcsNC4zMjQyMiAyLjQ5MjE5LDguMjU3ODEgNi40MTAxNiwxMC4wODU5NCAzLjkxMDE1LDEuODA4NTkgOC41MTk1MywxLjE0NDUzIDExLjc1MzksLTEuNjk5MjIgbCA0My4wNzAzMiwtMzcuMTA5MzcgNDMuMDg1OTMsMzcuMTIxMDkgYyAzLjIzMDQ3LDIuODM1OTQgNy44MzU5NCwzLjUgMTEuNzM4MjgsMS42ODc1IDMuOTE3OTcsLTEuODI4MTMgNi40MjE4OCwtNS43NjU2MyA2LjQxMDE2LC0xMC4wODk4NCAwLC0wLjEwOTM4IDAsLTAuMjIyNjYgLTAuMDA0LC0wLjMzNTk0IGwgLTQuMTI4OSwtOTggYyAzNS43ODUxNSwtMzAuNDY4NzUgNDEuMjUsLTgzLjcwMzEzIDEyLjQwNjI1LC0xMjAuODA4NiAxLjY1NjI1LC0xMS4xNzU3OCAyLjQ4ODI4LC0yMi40NjQ4NCAyLjQ5MjE4LC0zMy43NjU2MiB6IG0gLTIyOCwyMTIgYyAtMTE2Ljg5ODQzLDAgLTIxMiwtOTUuMDk3NjYgLTIxMiwtMjEyIDAsLTExNi44OTg0NCA5NS4xMDE1NywtMjExLjk5OTk5IDIxMiwtMjExLjk5OTk5IDExNi44OTg0NCwwIDIxMiw5NS4xMDE1NSAyMTIsMjExLjk5OTk5IDAsNi4zOTA2MiAtMC4zMDA3OCwxMi43ODkwNiAtMC44NjMyOCwxOS4xNDQ1MyAtMTUuNTgyMDMsLTEyLjYxMzI4IC0zNS4wMjczNCwtMTkuNDg4MjggLTU1LjA3NDIyLC0xOS40Njg3NSAtOC4xMzY3MSwwLjAxNTYgLTE2LjIzNDM3LDEuMTQ4NDQgLTI0LjA2MjUsMy4zNjMyOCB2IC02NC4xMTcxOSBjIC0wLjAyNzMsLTMuNDgwNDYgLTIuMjg5MDYsLTYuNTU0NjggLTUuNjA5MzcsLTcuNjEzMjggTCA0NzAuNjA1MzYsMzY1LjE1Mzk2IGMgLTEuNjAxNTYsLTAuNTExNzIgLTMuMzI0MjIsLTAuNTExNzIgLTQuOTI1NzgsMCBsIC0xMTUuOTQ1MzEsMzcuMzcxMDkgYyAtMy4zMjQyMiwxLjA1ODYgLTUuNTg5ODQsNC4xMjg5MSAtNS42MjEwOSw3LjYxMzI4IHYgMTU4LjE1NjI1IGMgMC4wMjczLDMuNDg0MzggMi4yODkwNiw2LjU1NDY5IDUuNjA5MzcsNy42MTMyOSBsIDExNS44OTg0NCwzNy4zNzEwOSBjIDEuNjA1NDcsMC41MTU2MiAzLjMzMjAzLDAuNTE1NjIgNC45MzM1OSwwIGwgNjQuMjU3ODEsLTIwLjcxODc1IGMgNS4zNDM3NSwxMi44MjQyMiAxMy42MzI4MiwyNC4yMTA5NCAyNC4xOTkyMiwzMy4yMzQzNyBsIC0xLjQxNzk3LDMzLjcxNDg1IGMgLTMwLjEzMjgxLDE1LjU3NDIyIC02My41NTg1OSwyMy43MDcwMyAtOTcuNDgwNDcsMjMuNzA3MDMgeiBtIDY4LjA2MjUsLTEyNC4zMjQyMiBjIC0wLjAxMTcsNi4xNzk2OSAwLjYyODkxLDEyLjM0Mzc1IDEuOTEwMTYsMTguMzkwNjMgbCAtNTcuOTcyNjYsMTguNjg3NSBWIDQ1NC42MjI3MSBsIDEwNCwtMzMuNSB2IDU5LjQ2MDk0IGMgLTI5LjU2MjUsMTQuODcxMDkgLTQ4LjE0MDYyLDQ1LjIxODc1IC00Ny45Mzc1LDc4LjMwODU5IHogbSAtMTY4LjA2MjQ5LC0xMzcuNzY1NjIgOTUuOTk5OTksMzAuOTE3OTcgdiAxNDEuMzQzNzQgbCAtOTUuOTk5OTksLTMwLjkxNzk2IHogbSAxMDcuOTk5OTksMTcuOTc2NTYgLTg5LjgwODU5LC0yOC45NjQ4NCA4OS44MDg1OSwtMjguOTYwOTQgODkuODA4NiwyOC45NjA5NCB6IE0gNjYwLjg2NzA4LDcxMi44NDkyNyA2MjMuNTMxMTQsNjgwLjY3NzQgYyAtNC4xNjQwNiwtMy45MzM2IC0xMC42NzE4NywtMy45MzM2IC0xNC44MzU5MywwIGwgLTM3LjMzNTk0LDMyLjE3MTg3IDMuMjE4NzUsLTc2LjM5NDUzIGMgMjUuOTQxNCwxMy45MTc5NyA1Ny4xMjg5LDEzLjkxNzk3IDgzLjA3MDMxLDAgeiBtIC00NC43NTM5MSwtODEuOTU3MDMgYyAtMzkuNzY1NjIsMCAtNzIsLTMyLjIzNDM3IC03MiwtNzIgMCwtMzkuNzY1NjIgMzIuMjM0MzgsLTcyIDcyLC03MiAzOS43NjU2MywwIDcyLDMyLjIzNDM4IDcyLDcyIC0wLjA0MywzOS43NDYwOSAtMzIuMjUzOSw3MS45NTcwMyAtNzIsNzIgeiBtIDAsMCIgICAgIGlkPSJwYXRoMjU2OCIgICAgIHN0eWxlPSJmaWxsOiNmZjQzNjE7ZmlsbC1vcGFjaXR5OjEiIC8+ICA8cGF0aCAgICAgZD0ibSA2NTEuNzY1NTIsNTI0LjE0NjE1IC00Ny4yNjE3Miw0Ny4yNTc4MSAtMjQuMDE1NjMsLTI0LjI1IGMgLTMuMTE3MTgsLTMuMDg1OTQgLTguMTQwNjIsLTMuMDg1OTQgLTExLjI1NzgxLDAgLTMuMTE3MTksMy4wODk4NCAtMy4xNjc5Nyw4LjEwOTM3IC0wLjExMzI4LDExLjI1NzgxIGwgMjkuNjc1NzgsMzAuMTk5MjIgYyAxLjQ3MjY2LDEuNTc4MTMgMy41MDc4MiwyLjUxNTYzIDUuNjY0MDcsMi42MDU0NyBoIDAuMDExNyBjIDIuMTUyMzUsLTAuMDg1OSA0LjE4NzUsLTEuMDExNzIgNS42NjQwNywtMi41NzgxMiBsIDUyLjk0NTMxLC01My4wNjI1IGMgMy4xNjAxNiwtMy4xMjUgMy4xODM1OSwtOC4yMTQ4NSAwLjA1ODYsLTExLjM3MTEgLTMuMTIxMDksLTMuMTYwMTUgLTguMjE0ODQsLTMuMTgzNTkgLTExLjM3MTA5LC0wLjA1ODYgeiBtIDAsMCIgICAgIGlkPSJwYXRoMjU3MCIgICAgIHN0eWxlPSJmaWxsOiNmZjQzNjE7ZmlsbC1vcGFjaXR5OjEiIC8+PC9zdmc+"/>
                    </Box>
                  </ColUpper>
                  <ColLower>
                    <ColLowerHeader>Unlock your product sense</ColLowerHeader>
                    <ColLowerText>People buy software as a product, do you develop it like that? Change how you see programming for life.</ColLowerText>
                  </ColLower>
                </FirstCol>
              </div>
            </Fade>
            <Fade className='animation-content' direction={isMobile? 'left': 'up'} triggerOnce duration={400} delay={!isMobile ? 1700 : null}>
              <div>
                <SecondCol>
                  <ColUpper>
                    <Box bg='#ecf2ff' borderRadius='40px'>
                      <IconImage alt="Ship value instead of code" src="data:image/svg+xml;base64,PHN2ZyAgIHhtbG5zOmRjPSJodHRwOi8vcHVybC5vcmcvZGMvZWxlbWVudHMvMS4xLyIgICB4bWxuczpjYz0iaHR0cDovL2NyZWF0aXZlY29tbW9ucy5vcmcvbnMjIiAgIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyIgICB4bWxuczpzdmc9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiAgIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgICB4bWxuczpzb2RpcG9kaT0iaHR0cDovL3NvZGlwb2RpLnNvdXJjZWZvcmdlLm5ldC9EVEQvc29kaXBvZGktMC5kdGQiICAgeG1sbnM6aW5rc2NhcGU9Imh0dHA6Ly93d3cuaW5rc2NhcGUub3JnL25hbWVzcGFjZXMvaW5rc2NhcGUiICAgaGVpZ2h0PSIxMDE2cHQiICAgdmlld0JveD0iLTU4IDAgMTAxNiAxMDE2LjA2NiIgICB3aWR0aD0iMTAxNnB0IiAgIHZlcnNpb249IjEuMSIgICBpZD0ic3ZnMzE2OSIgICBzb2RpcG9kaTpkb2NuYW1lPSJ2YWx1ZS5zdmciICAgaW5rc2NhcGU6dmVyc2lvbj0iMS4wICg0MDM1YTRmYjQ5LCAyMDIwLTA1LTAxKSI+ICA8bWV0YWRhdGEgICAgIGlkPSJtZXRhZGF0YTMxNzUiPiAgICA8cmRmOlJERj4gICAgICA8Y2M6V29yayAgICAgICAgIHJkZjphYm91dD0iIj4gICAgICAgIDxkYzpmb3JtYXQ+aW1hZ2Uvc3ZnK3htbDwvZGM6Zm9ybWF0PiAgICAgICAgPGRjOnR5cGUgICAgICAgICAgIHJkZjpyZXNvdXJjZT0iaHR0cDovL3B1cmwub3JnL2RjL2RjbWl0eXBlL1N0aWxsSW1hZ2UiIC8+ICAgICAgICA8ZGM6dGl0bGU+PC9kYzp0aXRsZT4gICAgICA8L2NjOldvcms+ICAgIDwvcmRmOlJERj4gIDwvbWV0YWRhdGE+ICA8ZGVmcyAgICAgaWQ9ImRlZnMzMTczIiAvPiAgPHNvZGlwb2RpOm5hbWVkdmlldyAgICAgaW5rc2NhcGU6ZG9jdW1lbnQtcm90YXRpb249IjAiICAgICBwYWdlY29sb3I9IiNmZmZmZmYiICAgICBib3JkZXJjb2xvcj0iIzY2NjY2NiIgICAgIGJvcmRlcm9wYWNpdHk9IjEiICAgICBvYmplY3R0b2xlcmFuY2U9IjEwIiAgICAgZ3JpZHRvbGVyYW5jZT0iMTAiICAgICBndWlkZXRvbGVyYW5jZT0iMTAiICAgICBpbmtzY2FwZTpwYWdlb3BhY2l0eT0iMCIgICAgIGlua3NjYXBlOnBhZ2VzaGFkb3c9IjIiICAgICBpbmtzY2FwZTp3aW5kb3ctd2lkdGg9IjE4NTgiICAgICBpbmtzY2FwZTp3aW5kb3ctaGVpZ2h0PSIxMDU3IiAgICAgaWQ9Im5hbWVkdmlldzMxNzEiICAgICBzaG93Z3JpZD0iZmFsc2UiICAgICBpbmtzY2FwZTp6b29tPSIwLjQ2NDU2MDgxIiAgICAgaW5rc2NhcGU6Y3g9IjM2MC40MTE0OSIgICAgIGlua3NjYXBlOmN5PSI4MzkuODE1NyIgICAgIGlua3NjYXBlOndpbmRvdy14PSItOCIgICAgIGlua3NjYXBlOndpbmRvdy15PSItOCIgICAgIGlua3NjYXBlOndpbmRvdy1tYXhpbWl6ZWQ9IjEiICAgICBpbmtzY2FwZTpjdXJyZW50LWxheWVyPSJnMzE2NyIgLz4gIDxnICAgICBmaWxsPSIjMTgxOTFiIiAgICAgaWQ9ImczMTY3Ij4gICAgPHBhdGggICAgICAgZD0ibSA2MzkuMDE3NzQsNTI4LjczMDggYyAwLjA2NjQsLTAuMTA5MzggMC4xMzY3MiwtMC4yMTg3NSAwLjE5OTIyLC0wLjMzMjAzIDAuMDYyNSwtMC4xMjExIDAuMTE3MTksLTAuMjQyMTkgMC4xNzU3OCwtMC4zNjMyOCAwLjA4MiwtMC4xNzk2OSAwLjE2MDE2LC0wLjM1OTM4IDAuMjMwNDcsLTAuNTQyOTcgMC4wNDY5LC0wLjEyODkxIDAuMDk3NiwtMC4yNTM5MSAwLjEzNjcyLC0wLjM4MjgxIDAuMDMxMiwtMC4xMDE1NyAwLjA1NDcsLTAuMjAzMTMgMC4wODIsLTAuMzA4NiAwLjAzNTEsLTAuMTI1IDAuMDc0MiwtMC4yNTM5IDAuMTAxNTYsLTAuMzc4OSAwLjAxOTUsLTAuMTAxNTcgMC4wMzUyLC0wLjIwNzAzIDAuMDUwOCwtMC4zMDg2IDAuMDIzNCwtMC4xMzY3MiAwLjA0NjksLTAuMjY5NTMgMC4wNjI1LC0wLjQwNjI1IDAuMDExNywtMC4xMDE1NiAwLjAxOTUsLTAuMTk5MjIgMC4wMjc0LC0wLjMwMDc4IDAuMDA4LC0wLjE0NDUzIDAuMDE5NSwtMC4yODkwNiAwLjAxOTUsLTAuNDI5NjkgMCwtMC4wNDY5IDAuMDA4LC0wLjA4OTggMC4wMDgsLTAuMTMyODEgMCwtMC4wNTg2IC0wLjAwOCwtMC4xMTMyOCAtMC4wMDgsLTAuMTcxODcgLTAuMDA0LC0wLjEzNjcyIC0wLjAxMTcsLTAuMjc3MzUgLTAuMDIzNCwtMC40MTc5NyAtMC4wMDgsLTAuMTA1NDcgLTAuMDE1NiwtMC4yMTQ4NSAtMC4wMzEyLC0wLjMyMDMxIC0wLjAxNTYsLTAuMTI1IC0wLjAzNTIsLTAuMjUgLTAuMDU0NywtMC4zNzUgLTAuMDIzNCwtMC4xMTMyOSAtMC4wMzkxLC0wLjIyNjU3IC0wLjA2NjQsLTAuMzM5ODUgLTAuMDIzNCwtMC4xMTMyOCAtMC4wNTQ3LC0wLjIyNjU2IC0wLjA4NTksLTAuMzQzNzUgLTAuMDMxMiwtMC4xMTMyOCAtMC4wNTg2LC0wLjIyNjU2IC0wLjA5NzcsLTAuMzM5ODQgLTAuMDM1MSwtMC4xMTMyOCAtMC4wODIsLTAuMjI2NTYgLTAuMTIxMDksLTAuMzM5ODUgLTAuMDQzLC0wLjEwNTQ3IC0wLjA3ODEsLTAuMjE0ODQgLTAuMTIxMDksLTAuMzE2NCAtMC4wNTQ3LC0wLjEyODkxIC0wLjEyMTEsLTAuMjUgLTAuMTc5NjksLTAuMzc1IC0wLjA0MywtMC4wODU5IC0wLjA4MiwtMC4xNzE4OCAtMC4xMjg5MSwtMC4yNTc4MSAtMC4wOTM3LC0wLjE3MTg4IC0wLjE5OTIyLC0wLjM0Mzc1IC0wLjMxMjUsLTAuNTExNzIgLTAuMDE1NiwtMC4wMjc0IC0wLjAzMTIsLTAuMDU4NiAtMC4wNTA4LC0wLjA4NTkgLTAuMTMyODEsLTAuMTk5MjIgLTAuMjc3MzQsLTAuMzkwNjMgLTAuNDI5NjksLTAuNTc0MjIgLTAuMDIzNCwtMC4wMjczIC0wLjA0MywtMC4wNDY5IC0wLjA2NjQsLTAuMDc0MiAtMC4xMjg5MSwtMC4xNTIzNCAtMC4yNjE3MiwtMC4zMDQ2OSAtMC40MTAxNiwtMC40NDkyMiBsIC04Ny4zMDg1OSwtODcuNjc1NzggYyAtMS40MDYyNSwtMS40MTQwNiAtMy4zMjAzMiwtMi4yMDcwMyAtNS4zMTI1LC0yLjIwNzAzIEggMzUwLjQwMDU1IGMgLTEuOTk2MDksMCAtMy45MDYyNSwwLjc5Mjk3IC01LjMxNjQsMi4yMDcwMyBsIC04Ny4zMDg2LDg3LjY3NTcyIGMgLTAuMTQ0NTMsMC4xNDQ1MyAtMC4yNzczNCwwLjI5Njg4IC0wLjQxMDE1LDAuNDQ5MjIgLTAuMDE5NSwwLjAyMzQgLTAuMDQzLDAuMDQ2OSAtMC4wNjI1LDAuMDc0MiAtMC4xNTIzNSwwLjE4MzU5IC0wLjI5Njg4LDAuMzc1IC0wLjQyOTY5LDAuNTc0MjIgLTAuMDE5NSwwLjAyNzMgLTAuMDM1MiwwLjA1ODYgLTAuMDU0NywwLjA4NTkgLTAuMTA5MzgsMC4xNjc5NyAtMC4yMTQ4NCwwLjMzOTg0IC0wLjMxMjUsMC41MTE3MiAtMC4wNDMsMC4wODU5IC0wLjA4MiwwLjE3MTg3IC0wLjEyNSwwLjI1MzkgLTAuMDYyNSwwLjEyNSAtMC4xMjUsMC4yNSAtMC4xNzk2OSwwLjM3ODkxIC0wLjA0NjksMC4xMDE1NiAtMC4wODIsMC4yMDcwMyAtMC4xMjEwOSwwLjMxMjUgLTAuMDQzLDAuMTE3MTkgLTAuMDg5OCwwLjIyNjU2IC0wLjEyNSwwLjM0Mzc1IC0wLjAzNTIsMC4xMTMyOCAtMC4wNjY0LDAuMjI2NTYgLTAuMDk3NywwLjMzOTg0IC0wLjAzMTIsMC4xMTMyOCAtMC4wNjI1LDAuMjMwNDcgLTAuMDg1OSwwLjM0Mzc1IC0wLjAyNzMsMC4xMTMyOCAtMC4wNDY5LDAuMjI2NTYgLTAuMDYyNSwwLjMzOTg1IC0wLjAyMzQsMC4xMjUgLTAuMDQzLDAuMjUgLTAuMDU4NiwwLjM3NSAtMC4wMTE3LDAuMTA1NDYgLTAuMDIzNCwwLjIxNDg0IC0wLjAzMTIsMC4zMjAzMSAtMC4wMTE3LDAuMTQwNjIgLTAuMDE1NiwwLjI4MTI1IC0wLjAxOTUsMC40MTc5NyAtMC4wMDQsMC4wNTg2IC0wLjAxMTcsMC4xMTMyOCAtMC4wMTE3LDAuMTcxODcgMCwwLjA0MyAwLjAwOCwwLjA4NTkgMC4wMDgsMC4xMzI4MSAwLjAwNCwwLjE0NDUzIDAuMDExNywwLjI4NTE2IDAuMDIzNCwwLjQyOTY5IDAuMDA4LDAuMTAxNTYgMC4wMTE3LDAuMTk5MjIgMC4wMjM0LDAuMzAwNzggMC4wMTU2LDAuMTM2NzIgMC4wMzkxLDAuMjY5NTMgMC4wNjI1LDAuNDA2MjUgMC4wMTk1LDAuMTAxNTYgMC4wMzEyLDAuMjA3MDMgMC4wNTQ3LDAuMzA4NiAwLjAyNzMsMC4xMjUgMC4wNjI1LDAuMjUzOSAwLjA5NzcsMC4zNzg5IDAuMDI3MywwLjEwNTQ3IDAuMDUwOCwwLjIwNzAzIDAuMDgyLDAuMzA4NiAwLjA0MywwLjEzMjgxIDAuMDkzNywwLjI2MTcyIDAuMTQ0NTMsMC4zOTA2MiAwLjA2NjQsMC4xNzE4OCAwLjEzNjcyLDAuMzQzNzUgMC4yMTQ4NCwwLjUwNzgxIDAuMDYyNSwwLjEzMjgyIDAuMTE3MTksMC4yNjE3MiAwLjE4NzUsMC4zOTA2MyAwLjA2MjUsMC4xMTMyOCAwLjEzMjgyLDAuMjIyNjUgMC4xOTkyMiwwLjMzMjAzIDAuMDU4NiwwLjA5MzcgMC4xMDkzOCwwLjE4NzUgMC4xNjc5NywwLjI3NzM0IDAuMDc4MSwwLjExNzE5IDAuMTY0MDYsMC4yMjI2NiAwLjI0NjA5LDAuMzMyMDMgMC4wNTg2LDAuMDc4MSAwLjEwNTQ3LDAuMTU2MjUgMC4xNjc5NywwLjIyNjU3IGwgMC4wMzEyLDAuMDQzIGMgMC4wMDQsMCAwLjAwNCwwLjAwNCAwLjAwOCwwLjAwOCBsIDU2Ljc3MzQ0LDY5Ljk3NjU2IGMgMi42MDkzOCwzLjIxODc1IDcuMzMyMDMsMy43MTA5NCAxMC41NTA3OCwxLjEwMTU2IDMuMjE0ODUsLTIuNjA5MzcgMy43MDcwMywtNy4zMzIwMyAxLjA5NzY2LC0xMC41NTA3OCBsIC00Ni44OTQ1MSwtNTcuODAwOTQgaCA2Mi41ODU5MyBsIDc2LjQwNjI1LDE3MS4zMjAzMSAtNzMuNzg1MTUsLTkwLjk0NTMxIGMgLTIuNjA5MzgsLTMuMjE0ODQgLTcuMzMyMDMsLTMuNzA3MDMgLTEwLjU1MDc4LC0xLjA5NzY2IC0zLjIxNDg1LDIuNjA5MzggLTMuNzA3MDMsNy4zMzIwNCAtMS4wOTc2NiwxMC41NDY4OCBsIDEwOS42MzY3MiwxMzUuMTMyODEgYyAwLjAyMzQsMC4wMzEyIDAuMDU0NywwLjA1ODYgMC4wODIsMC4wODk5IDAuMDYyNSwwLjA3ODEgMC4xMzI4MSwwLjE0ODQzIDAuMTk5MjIsMC4yMTg3NSAwLjE1NjI1LDAuMTc1NzggMC4zMjAzMSwwLjMzOTg0IDAuNDg4MjgsMC40OTYwOSAwLjA4MiwwLjA3MDMgMC4xNjAxNiwwLjE0MDYyIDAuMjQyMTksMC4yMTA5NCAwLjE4NzUsMC4xNTYyNSAwLjM4MjgxLDAuMzAwNzggMC41ODIwMywwLjQzNzUgMC4wNjY0LDAuMDQ2OSAwLjEzMjgxLDAuMDk3NiAwLjE5OTIyLDAuMTQwNjIgMC4yNzM0NCwwLjE3NTc4IDAuNTU0NjksMC4zMzIwMyAwLjg0NzY1LDAuNDY4NzUgMC4wNTQ3LDAuMDI3NCAwLjExMzI5LDAuMDQ2OSAwLjE2Nzk3LDAuMDcwMyAwLjI0MjE5LDAuMTA1NDcgMC40ODgyOCwwLjE5OTIyIDAuNzM4MjgsMC4yNzczNSAwLjEwMTU3LDAuMDM1MSAwLjIwMzEzLDAuMDYyNSAwLjMwNDY5LDAuMDg5OCAwLjIyMjY2LDAuMDU4NiAwLjQ1MzEzLDAuMTA5MzggMC42ODM2LDAuMTUyMzUgMC4wOTc3LDAuMDE1NiAwLjE5NTMxLDAuMDM1MSAwLjI5Njg3LDAuMDUwOCAwLjMyODEzLDAuMDQzIDAuNjU2MjUsMC4wNzAzIDAuOTg4MjgsMC4wNzAzIDAuMzM1OTQsMCAwLjY2NDA2LC0wLjAyNzMgMC45OTIxOSwtMC4wNzAzIDAuMDk3NywtMC4wMTU2IDAuMTk1MzEsLTAuMDM1MiAwLjI5Njg3LC0wLjA1MDggMC4yMzA0NywtMC4wNDMgMC40NTcwNCwtMC4wOTM3IDAuNjgzNiwtMC4xNTIzNSAwLjEwMTU2LC0wLjAyNzMgMC4yMDMxMiwtMC4wNTQ3IDAuMzAwNzgsLTAuMDg5OCAwLjI1LC0wLjA3ODEgMC40OTYwOSwtMC4xNzE4OCAwLjczODI4LC0wLjI3NzM1IDAuMDU0NywtMC4wMjM0IDAuMTEzMjgsLTAuMDQzIDAuMTY3OTcsLTAuMDcwMyAwLjI5Mjk3LC0wLjEzNjcyIDAuNTc0MjIsLTAuMjkyOTcgMC44NDc2NiwtMC40Njg3NSAwLjA3MDMsLTAuMDQzIDAuMTMyODEsLTAuMDkzNyAwLjE5OTIxLC0wLjE0MDYyIDAuMjAzMTMsLTAuMTM2NzIgMC4zOTg0NCwtMC4yODEyNSAwLjU4MjA0LC0wLjQzNzUgMC4wODIsLTAuMDcwMyAwLjE2NDA2LC0wLjE0MDYzIDAuMjQyMTgsLTAuMjEwOTQgMC4xNzE4OCwtMC4xNTYyNSAwLjMzMjAzLC0wLjMyMDMxIDAuNDg4MjgsLTAuNDk2MDkgMC4wNjY0LC0wLjA3MDMgMC4xMzY3MiwtMC4xNDQ1NCAwLjE5OTIyLC0wLjIxODc1IDAuMDI3MywtMC4wMzEyIDAuMDU4NiwtMC4wNTg2IDAuMDg1OSwtMC4wODk5IEwgNjM4LjM5NjY1LDUyOS42MTc1MiBjIDAsLTAuMDA0IDAuMDA0LC0wLjAwNCAwLjAwNCwtMC4wMDggbCAwLjAzNTIsLTAuMDQzIGMgMC4wNTg2LC0wLjA3MDMgMC4xMDkzNywtMC4xNDg0NCAwLjE2Nzk3LC0wLjIyNjU3IDAuMDgyLC0wLjEwOTM3IDAuMTY3OTcsLTAuMjE0ODQgMC4yNDIxOSwtMC4zMzIwMyAwLjA2MjUsLTAuMDg5OCAwLjExMzI4LC0wLjE4MzU5IDAuMTcxODcsLTAuMjc3MzQgeiBtIC0yMi4xNDg0NCwzLjYxMzI4IC0xMzguOTkyMTksMTcxLjMyMDMxIDc2LjQwMjM1LC0xNzEuMzIwMzEgeiBtIC0yLjMwODU5LC0xNSBIIDU1My44NTc1OCBMIDUxNC4wNzI0Myw0NDQuNjY4MyBoIDI4LjExMzI4IHogTSAzNTMuNTEzODMsNDQ0LjY2ODMgaCAyOC4xMTMyOSBsIC0zOS43ODUxNiw3Mi42NzU3OCBoIC02MC42OTkyMiB6IG0gNjAuODI4MTMsNzIuNjc1NzggaCAtNTUuNDAyMzQgbCAzOS43ODUxNSwtNzIuNjc1NzggaCA5OC4yNSBsIDM5Ljc4NTE2LDcyLjY3NTc4IGggLTkzLjQxNzk3IGMgLTQuMTQ0NTMsMCAtNy41LDMuMzU5MzggLTcuNSw3LjUgMCw0LjE0MDYzIDMuMzU1NDcsNy41IDcuNSw3LjUgaCA5NC41MTU2MiBMIDQ0Ny44NDk3Nyw3MzQuMTY0MzkgMzU3Ljg0MTk2LDUzMi4zNDQwOCBoIDU2LjUgYyA0LjE0NDUzLDAgNy41LC0zLjM1OTM3IDcuNSwtNy41IDAsLTQuMTQwNjIgLTMuMzU1NDcsLTcuNSAtNy41LC03LjUgeiBtIDAsMCIgICAgICAgaWQ9InBhdGgzMTU5IiAgICAgICBzdHlsZT0iZmlsbDojMjU2M2ZmO2ZpbGwtb3BhY2l0eToxIiAvPiAgICA8cGF0aCAgICAgICBkPSJtIDI4Mi4zNzMyMSwzMTEuODQ0MDggMjcuNjA5MzcsMTUuMTAxNTYgMTUuMTAxNTcsMjcuNjA5MzggYyAxLjMxNjQsMi40MDYyNSAzLjgzOTg0LDMuOTAyMzQgNi41ODIwMywzLjkwMjM0IDIuNzM4MjgsMCA1LjI2MTcyLC0xLjQ5NjA5IDYuNTc4MTIsLTMuOTAyMzQgbCAxNS4xMDE1NywtMjcuNjA5MzggMjcuNjA5MzcsLTE1LjA5NzY1IGMgMi40MDIzNCwtMS4zMTY0MSAzLjg5ODQ0LC0zLjgzOTg1IDMuODk4NDQsLTYuNTgyMDQgMCwtMi43NDIxOCAtMS40OTYxLC01LjI2MTcxIC0zLjg5ODQ0LC02LjU3ODEyIEwgMzUzLjM0NTg3LDI4My41ODYyNyAzMzguMjQ0MywyNTUuOTc2ODkgYyAtMS4zMTY0LC0yLjQwNjI1IC0zLjgzOTg0LC0zLjkwMjM0IC02LjU3ODEyLC0zLjkwMjM0IC0yLjc0MjE5LDAgLTUuMjY1NjMsMS40OTYwOSAtNi41ODIwMywzLjkwMjM0IGwgLTE1LjEwMTU3LDI3LjYwOTM4IC0yNy42MDkzNywxNS4xMDE1NiBjIC0yLjQwMjM0LDEuMzEyNSAtMy44OTg0NCwzLjgzNTk0IC0zLjg5ODQ0LDYuNTc4MTIgMCwyLjc0MjE5IDEuNDk2MSw1LjI2NTYzIDMuODk4NDQsNi41NzgxMyB6IG0gMzYuNzM0MzcsLTE2LjE1MjM0IGMgMS4yNTc4MiwtMC42ODc1IDIuMjkyOTcsLTEuNzIyNjYgMi45ODA0NywtMi45ODA0NyBsIDkuNTc0MjIsLTE3LjUwNzgyIDkuNTc0MjIsMTcuNTA3ODIgYyAwLjY5MTQxLDEuMjU3ODEgMS43MjI2NiwyLjI5Mjk3IDIuOTg0MzgsMi45ODA0NyBsIDE3LjUwMzksOS41NzQyMSAtMTcuNTAzOSw5LjU3NDIyIGMgLTEuMjYxNzIsMC42ODc1IC0yLjI5Mjk3LDEuNzIyNjYgLTIuOTg0MzgsMi45ODA0NyBsIC05LjU3NDIyLDE3LjUwNzgxIC05LjU3NDIyLC0xNy41MDc4MSBjIC0wLjY4NzUsLTEuMjU3ODEgLTEuNzIyNjUsLTIuMjkyOTcgLTIuOTgwNDcsLTIuOTgwNDcgbCAtMTcuNTA3ODEsLTkuNTc0MjIgeiBtIDAsMCIgICAgICAgaWQ9InBhdGgzMTYxIiAgICAgICBzdHlsZT0iZmlsbDojMjU2M2ZmO2ZpbGwtb3BhY2l0eToxIiAvPiAgICA8cGF0aCAgICAgICBkPSJtIDQwOS43NDQzLDM2Mi40ODA4IDIwLjM3ODkxLDExLjE0ODQ0IDExLjE0ODQ0LDIwLjM3ODkgYyAxLjMxMjUsMi40MDIzNSAzLjgzNTkzLDMuODk4NDQgNi41NzgxMiwzLjg5ODQ0IDIuNzQyMTksMCA1LjI2NTYzLC0xLjQ5NjA5IDYuNTc4MTMsLTMuODk4NDQgbCAxMS4xNDg0MywtMjAuMzc4OSAyMC4zNzg5MSwtMTEuMTQ4NDQgYyAyLjQwNjI1LC0xLjMxMjUgMy45MDIzNCwtMy44MzU5NCAzLjkwMjM0LC02LjU3ODEyIDAsLTIuNzQyMTkgLTEuNDk2MDksLTUuMjY1NjMgLTMuOTAyMzQsLTYuNTgyMDQgTCA0NjUuNTc2MzMsMzM4LjE3NjExIDQ1NC40MzE4LDMxNy43OTcyIGMgLTEuMzE2NCwtMi40MDYyNSAtMy44Mzk4NCwtMy45MDIzNCAtNi41ODIwMywtMy45MDIzNCAtMi43MzgyOCwwIC01LjI2MTcyLDEuNDk2MDkgLTYuNTc4MTIsMy45MDIzNCBsIC0xMS4xNDQ1NCwyMC4zNzg5MSAtMjAuMzgyODEsMTEuMTQ0NTMgYyAtMi40MDIzNCwxLjMxNjQxIC0zLjg5ODQ0LDMuODM5ODUgLTMuODk4NDQsNi41ODIwNCAwLDIuNzM4MjggMS40OTIxOSw1LjI2MTcxIDMuODk4NDQsNi41NzgxMiB6IG0gMjkuNTAzOTEsLTEyLjE5OTIyIGMgMS4yNTc4MSwtMC42ODc1IDIuMjkyOTcsLTEuNzIyNjYgMi45ODA0NywtMi45ODA0NyBsIDUuNjIxMDksLTEwLjI3NzM0IDUuNjIxMDksMTAuMjc3MzQgYyAwLjY4NzUsMS4yNTc4MSAxLjcyMjY2LDIuMjkyOTcgMi45ODA0NywyLjk4MDQ3IGwgMTAuMjc3MzUsNS42MjExIC0xMC4yNzczNSw1LjYxNzE4IGMgLTEuMjU3ODEsMC42OTE0MSAtMi4yOTI5NywxLjcyMjY2IC0yLjk4MDQ3LDIuOTgwNDcgbCAtNS42MjEwOSwxMC4yNzczNSAtNS42MjEwOSwtMTAuMjc3MzUgYyAtMC42ODc1LC0xLjI1NzgxIC0xLjcyMjY2LC0yLjI4OTA2IC0yLjk4MDQ3LC0yLjk4MDQ3IGwgLTEwLjI3NzM1LC01LjYxNzE4IHogbSAwLDAiICAgICAgIGlkPSJwYXRoMzE2MyIgICAgICAgc3R5bGU9ImZpbGw6IzI1NjNmZjtmaWxsLW9wYWNpdHk6MSIgLz4gICAgPHBhdGggICAgICAgZD0ibSAyNzkuMzkyNzQsNDQ1LjY4MDAyIGMgMS4zMTY0MSwyLjQwNjI1IDMuODM5ODQsMy45MDIzNCA2LjU3ODEzLDMuOTAyMzQgMi43NDIxOCwwIDUuMjY1NjIsLTEuNDk2MDkgNi41ODIwMywtMy45MDIzNCBsIDkuNzIyNjUsLTE3Ljc3MzQ0IDE3Ljc2OTUzLC05LjcxODc1IGMgMi40MDYyNSwtMS4zMTY0MSAzLjkwMjM1LC0zLjgzOTg0IDMuOTAyMzUsLTYuNTgyMDMgMCwtMi43MzgyOCAtMS40OTYxLC01LjI2MTcyIC0zLjkwMjM1LC02LjU3ODEzIGwgLTE3Ljc2OTUzLC05LjcxODc1IC05LjcyMjY1LC0xNy43NzM0MyBjIC0xLjMxNjQxLC0yLjQwNjI1IC0zLjgzOTg1LC0zLjkwMjM1IC02LjU4MjAzLC0zLjkwMjM1IC0yLjczODI5LDAgLTUuMjYxNzIsMS40OTYxIC02LjU3ODEzLDMuOTAyMzUgbCAtOS43MjI2NiwxNy43NzM0MyAtMTcuNzY5NTMsOS43MTg3NSBjIC0yLjQwNjI1LDEuMzE2NDEgLTMuOTAyMzQsMy44Mzk4NSAtMy45MDIzNCw2LjU3ODEzIDAsMi43NDIxOSAxLjQ5NjA5LDUuMjY1NjIgMy45MDIzNCw2LjU4MjAzIGwgMTcuNzY5NTMsOS43MTg3NSB6IG0gLTAuNTk3NjYsLTM4LjI2NTYzIGMgMS4yNjE3MiwtMC42OTE0IDIuMjkyOTcsLTEuNzI2NTYgMi45ODA0NywtMi45ODQzNyBsIDQuMTk1MzIsLTcuNjY3OTcgNC4xOTUzMSw3LjY2Nzk3IGMgMC42ODc1LDEuMjYxNzIgMS43MjI2NSwyLjI5Mjk3IDIuOTgwNDcsMi45ODQzNyBsIDcuNjcxODcsNC4xOTE0MSAtNy42NzE4Nyw0LjE5NTMxIGMgLTEuMjU3ODIsMC42ODc1IC0yLjI5Mjk3LDEuNzIyNjYgLTIuOTgwNDcsMi45ODA0NyBsIC00LjE5NTMxLDcuNjcxODggLTQuMTk1MzIsLTcuNjcxODggYyAtMC42ODc1LC0xLjI1NzgxIC0xLjcyMjY1LC0yLjI5Mjk3IC0yLjk4MDQ3LC0yLjk4MDQ3IGwgLTcuNjY3OTYsLTQuMTk1MzEgeiBtIDAsMCIgICAgICAgaWQ9InBhdGgzMTY1IiAgICAgICBzdHlsZT0iZmlsbDojMjU2M2ZmO2ZpbGwtb3BhY2l0eToxIiAvPiAgPC9nPjwvc3ZnPg=="/>
                    </Box>
                  </ColUpper>
                  <ColLower>
                    <ColLowerHeader>Ship value instead of code</ColLowerHeader>
                    <ColLowerText>Be sure that you deliver the desired outcomes along that carefully crafted, top quality code.</ColLowerText>
                  </ColLower>
                </SecondCol>
              </div>
            </Fade>
            <Fade className='animation-content' direction={isMobile? 'left': 'up'} triggerOnce duration={400} delay={!isMobile ? 1700 : null}>
              <div>
                <ThirdCol>
                  <ColUpper>
                    <Box bg='#e4ffee' borderRadius='40px'>
                      <IconImage alt="Vector Editing" src="data:image/svg+xml;base64,PHN2ZyAgIHhtbG5zOmRjPSJodHRwOi8vcHVybC5vcmcvZGMvZWxlbWVudHMvMS4xLyIgICB4bWxuczpjYz0iaHR0cDovL2NyZWF0aXZlY29tbW9ucy5vcmcvbnMjIiAgIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyIgICB4bWxuczpzdmc9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiAgIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgICB4bWxuczpzb2RpcG9kaT0iaHR0cDovL3NvZGlwb2RpLnNvdXJjZWZvcmdlLm5ldC9EVEQvc29kaXBvZGktMC5kdGQiICAgeG1sbnM6aW5rc2NhcGU9Imh0dHA6Ly93d3cuaW5rc2NhcGUub3JnL25hbWVzcGFjZXMvaW5rc2NhcGUiICAgaW5rc2NhcGU6dmVyc2lvbj0iMS4wICg0MDM1YTRmYjQ5LCAyMDIwLTA1LTAxKSIgICBzb2RpcG9kaTpkb2NuYW1lPSJpbnZlc3RtZW50LnN2ZyIgICBpZD0ic3ZnMTciICAgdmVyc2lvbj0iMS4xIiAgIGhlaWdodD0iNTEyIiAgIHdpZHRoPSI1MTIiICAgdmlld0JveD0iMCAwIDEyOCAxMjgiPiAgPG1ldGFkYXRhICAgICBpZD0ibWV0YWRhdGEyMyI+ICAgIDxyZGY6UkRGPiAgICAgIDxjYzpXb3JrICAgICAgICAgcmRmOmFib3V0PSIiPiAgICAgICAgPGRjOmZvcm1hdD5pbWFnZS9zdmcreG1sPC9kYzpmb3JtYXQ+ICAgICAgICA8ZGM6dHlwZSAgICAgICAgICAgcmRmOnJlc291cmNlPSJodHRwOi8vcHVybC5vcmcvZGMvZGNtaXR5cGUvU3RpbGxJbWFnZSIgLz4gICAgICAgIDxkYzp0aXRsZT48L2RjOnRpdGxlPiAgICAgIDwvY2M6V29yaz4gICAgPC9yZGY6UkRGPiAgPC9tZXRhZGF0YT4gIDxkZWZzICAgICBpZD0iZGVmczIxIiAvPiAgPHNvZGlwb2RpOm5hbWVkdmlldyAgICAgaW5rc2NhcGU6Y3VycmVudC1sYXllcj0ic3ZnMTciICAgICBpbmtzY2FwZTp3aW5kb3ctbWF4aW1pemVkPSIxIiAgICAgaW5rc2NhcGU6d2luZG93LXk9Ii04IiAgICAgaW5rc2NhcGU6d2luZG93LXg9Ii04IiAgICAgaW5rc2NhcGU6Y3k9IjMxNy41NTU3NiIgICAgIGlua3NjYXBlOmN4PSIzMzMuMDU3MzgiICAgICBpbmtzY2FwZTp6b29tPSIwLjg2OTE0MDYzIiAgICAgc2NhbGUteD0iMC4yNSIgICAgIHNob3dncmlkPSJmYWxzZSIgICAgIGlkPSJuYW1lZHZpZXcxOSIgICAgIGlua3NjYXBlOndpbmRvdy1oZWlnaHQ9IjEwNTciICAgICBpbmtzY2FwZTp3aW5kb3ctd2lkdGg9IjE4NTgiICAgICBpbmtzY2FwZTpwYWdlc2hhZG93PSIyIiAgICAgaW5rc2NhcGU6cGFnZW9wYWNpdHk9IjAiICAgICBndWlkZXRvbGVyYW5jZT0iMTAiICAgICBncmlkdG9sZXJhbmNlPSIxMCIgICAgIG9iamVjdHRvbGVyYW5jZT0iMTAiICAgICBib3JkZXJvcGFjaXR5PSIxIiAgICAgYm9yZGVyY29sb3I9IiM2NjY2NjYiICAgICBwYWdlY29sb3I9IiNmZmZmZmYiIC8+ICA8ZyAgICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMzIuMjE1NzMsMzEuNjQwNDQ5KSIgICAgIHN0eWxlPSJmaWxsOiM0MDk3NWY7ZmlsbC1vcGFjaXR5OjEiICAgICBpZD0iT3V0bGluZSI+ICAgIDxwYXRoICAgICAgIHN0eWxlPSJmaWxsOiM0MDk3NWY7ZmlsbC1vcGFjaXR5OjEiICAgICAgIGlkPSJwYXRoMiIgICAgICAgZD0iTSA2MS41MTcsMzguNjQ0IDYxLjUwMywzOC42MjEgQSA0LjczOCw0LjczOCAwIDAgMCA1NS4zOTMsMzcgbCAtNi40MDgsMy4yNzggYSA1LjUxNCw1LjUxNCAwIDAgMCAtNywtMS43MTQgTCAzMy45MTYsNDIuNyBhIDIuOTQxLDIuOTQxIDAgMCAxIC0yLjcyLC0wLjAxNyBsIC01LjUsLTIuOTIgQSAxMi43NjksMTIuNzY5IDAgMCAwIDEyLjM1NCw0MC41NzEgTCAxMS43MzIsMzcuNjA5IEEgMSwxIDAgMCAwIDEwLjU0MywzNi44MzcgTCAyLjc4OSwzOC41MSBhIDEsMSAwIDAgMCAtMC43NjgsMS4xODIgbCA0LjUxNSwyMS41MTMgYSAxLDEgMCAwIDAgMC45NzgsMC44IDEuMDU0LDEuMDU0IDAgMCAwIDAuMjEsLTAuMDIyIGwgNy43NTgsLTEuNjcgYSAxLDEgMCAwIDAgMC43NjksLTEuMTgzIGwgLTAuNCwtMS45MjYgMi42NTEsLTAuNTcgYSA2Ljg3OSw2Ljg3OSAwIDAgMSAyLjM1LC0wLjA5IGwgMTIuNDY5LDEuMzY3IEEgMTAuNjk0LDEwLjY5NCAwIDAgMCA0MC43LDU2LjE3OSBsIDE5Ljk3MywtMTMuNCBhIDMuMDE4LDMuMDE4IDAgMCAwIDAuODQ0LC00LjEzNSB6IE0gOC4yODcsNTkuODExIDQuMTgyLDQwLjI1NiBsIDUuOCwtMS4yNSA0LjEwOCwxOS41NTYgeiBtIDUxLjI3MywtMTguNjkgLTE5Ljk3MiwxMy40IGEgOC43MzUsOC43MzUgMCAwIDEgLTYuMDMsMS40IEwgMjEuMDksNTQuNTU0IGEgOC43NjIsOC43NjIgMCAwIDAgLTMuMDEyLDAuMTIgTCAxNS40MzYsNTUuMjQyIDEyLjgsNDIuNyAxMy40ODMsNDIuMjI0IEEgMTAuNzc5LDEwLjc3OSAwIDAgMSAyNC43NTcsNDEuNTMgbCA1LjUsMi45MiBhIDQuOTI4LDQuOTI4IDAgMCAwIDQuNTcsMC4wMzEgTCA0Mi45LDQwLjM0IGEgMy41MzYsMy41MzYgMCAwIDEgNC42NywxLjM3OCAxLjAwOSwxLjAwOSAwIDAgMSAtMC4zNTQsMS4zNzQgbCAtMTEuMTI2LDYuNiBhIDguODA5LDguODA5IDAgMCAxIC02LjQ3MywxLjAyNSBsIC0xMC4wMzYsLTIuNCAtMC40NjUsMS45NDYgMTAuMDQ2LDIuNCBhIDEwLjgxLDEwLjgxIDAgMCAwIDcuOTQ4LC0xLjI1MSBsIDExLjEyNywtNi42IEEgMywzIDAgMCAwIDQ5LjY5MSw0Mi4xNiBMIDU2LjMsMzguNzc4IGEgMi43MzYsMi43MzYgMCAwIDEgMy41MiwwLjkyOSBsIDAuMDExLDAuMDE4IGEgMS4wMjYsMS4wMjYgMCAwIDEgLTAuMjcxLDEuMzk2IHoiIC8+ICAgIDxyZWN0ICAgICAgIHN0eWxlPSJmaWxsOiM0MDk3NWY7ZmlsbC1vcGFjaXR5OjEiICAgICAgIGlkPSJyZWN0NCIgICAgICAgdHJhbnNmb3JtPSJyb3RhdGUoLTExLjg0OCw3LjcwMTMyMjUsNDIuNTYzOTk3KSIgICAgICAgaGVpZ2h0PSIxLjk5OCIgICAgICAgd2lkdGg9IjIiICAgICAgIHk9IjQxLjU2NDk5OSIgICAgICAgeD0iNi42OTk5OTk4IiAvPiAgICA8cGF0aCAgICAgICBzdHlsZT0iZmlsbDojNDA5NzVmO2ZpbGwtb3BhY2l0eToxIiAgICAgICBpZD0icGF0aDYiICAgICAgIGQ9Im0gMjEsMjggYSAxLDEgMCAwIDAgLTEsMSB2IDYgYSAxLDEgMCAwIDAgMSwxIGggNCBhIDEsMSAwIDAgMCAxLC0xIHYgLTYgYSAxLDEgMCAwIDAgLTEsLTEgeiBtIDMsNiBoIC0yIHYgLTQgaCAyIHoiIC8+ICAgIDxwYXRoICAgICAgIHN0eWxlPSJmaWxsOiM0MDk3NWY7ZmlsbC1vcGFjaXR5OjEiICAgICAgIGlkPSJwYXRoOCIgICAgICAgZD0ibSAzMCwyMSBhIDEsMSAwIDAgMCAtMSwxIHYgMTMgYSAxLDEgMCAwIDAgMSwxIGggNCBhIDEsMSAwIDAgMCAxLC0xIFYgMjIgYSAxLDEgMCAwIDAgLTEsLTEgeiBtIDMsMTMgSCAzMSBWIDIzIGggMiB6IiAvPiAgICA8cGF0aCAgICAgICBzdHlsZT0iZmlsbDojNDA5NzVmO2ZpbGwtb3BhY2l0eToxIiAgICAgICBpZD0icGF0aDEwIiAgICAgICBkPSJtIDM5LDI0IGEgMSwxIDAgMCAwIC0xLDEgdiAxMCBhIDEsMSAwIDAgMCAxLDEgaCA0IGEgMSwxIDAgMCAwIDEsLTEgViAyNSBhIDEsMSAwIDAgMCAtMSwtMSB6IG0gMywxMCBoIC0yIHYgLTggaCAyIHoiIC8+ICAgIDxwYXRoICAgICAgIHN0eWxlPSJmaWxsOiM0MDk3NWY7ZmlsbC1vcGFjaXR5OjEiICAgICAgIGlkPSJwYXRoMTIiICAgICAgIGQ9Im0gNDgsMTkgYSAxLDEgMCAwIDAgLTEsMSB2IDE1IGEgMSwxIDAgMCAwIDEsMSBoIDQgYSAxLDEgMCAwIDAgMSwtMSBWIDIwIGEgMSwxIDAgMCAwIC0xLC0xIHogbSAzLDE1IEggNDkgViAyMSBoIDIgeiIgLz4gICAgPHBhdGggICAgICAgc3R5bGU9ImZpbGw6IzQwOTc1ZjtmaWxsLW9wYWNpdHk6MSIgICAgICAgaWQ9InBhdGgxNCIgICAgICAgZD0ibSAyMSwxMi40MTQgNi4yOTMsNi4yOTMgYSAxLDEgMCAwIDAgMS40MTQsMCBMIDQwLDcuNDE0IGwgOC4yOTMsOC4yOTMgYSAxLDEgMCAwIDAgMS40MTQsMCBMIDYwLDUuNDE0IFYgOCBoIDIgViAzIEEgMSwxIDAgMCAwIDYxLDIgaCAtNSB2IDIgaCAyLjU4NiBMIDQ5LDEzLjU4NiA0MC43MDcsNS4yOTMgYSAxLDEgMCAwIDAgLTEuNDE0LDAgTCAyOCwxNi41ODYgMjEuNzA3LDEwLjI5MyBhIDEsMSAwIDAgMCAtMS40MTQsMCBsIC0xNCwxNCAxLjQxNCwxLjQxNCB6IiAvPiAgPC9nPjwvc3ZnPg==" />
                    </Box>
                  </ColUpper>
                  <ColLower>
                    <ColLowerHeader>Master the business</ColLowerHeader>
                    <ColLowerText>Understand all the different ways tech choices are connected to the financial performace of the created software.</ColLowerText>
                  </ColLower>
                </ThirdCol>
              </div>
            </Fade>
          </FeaturesWrapper>
        </Flex>
        {belowFold1}
        {belowFold2}
        {belowFold3}
        {belowFold4}
      </PageWrapper>
    </>
  )
}