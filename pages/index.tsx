import { useContext, useEffect, useState } from 'react'
import { Flex, Heading, Text, Box, SkeletonText } from '@chakra-ui/react'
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
const secondaryHeaderFs = { base: '16px', md: '18px' }
const secondaryHeaderMb = { base: '20px', md: '70px' }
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
  --color: #40975F;
  text-align: center;
`
const SecondCol = styled(FirstCol)`
  --color: #F55767;
`
const ThirdCol = styled(FirstCol)`
  --color: #2563FF;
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
  font-size: 20px;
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
  description: "Learn how sofware developers create money with code",
  canonical: 'https://www.fullcontextdevelopment.com',
  openGraph: {
    url: 'https://www.fullcontextdevelopment.com',
    title: 'Full Context Development',
    description: 'Master the road from code to money',
  },
}

const marginTop = ['87px !important', '87px !important', '100px !important', '91px !important']

export default function Index() {
  const [quotes, setBelowFold1] = useState(null)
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
          {/* <Fade direction={isMobile? 'up': 'left'} delay={100} triggerOnce>
            <Text
              as='h2'
              mb='5px'
              textAlign='center'
              fontSize={sloganFontSize}
              fontWeight='700'
              color='rgb(15, 33, 55)'
              lineHeight='1.2'
              letterSpacing='-1px'
              >
              Learn to <span style={bluText}>code</span> with <span style={bluText}>business</span> results in mind
            </Text>
          </Fade> */}
          <Fade direction={isMobile? 'up': 'left'} delay={100} triggerOnce>
            <Text
              as='h2'
              mb='5px'
              textAlign='center'
              fontSize={sloganFontSize}
              fontWeight='700'
              color='rgb(15, 33, 55)'
              lineHeight='1.2'
              letterSpacing='-1px'
              >
              Learn how your <span style={bluText}>code</span> translates to <span style={bluText}>money</span>
            </Text>
          </Fade>
        </Box>
        <Fade direction={isMobile? 'up': 'left'} delay={800} triggerOnce>
          <Text
            fontSize={secondaryHeaderFs}
            fontWeight='700'
            lineHeight='24px'
            mb={secondaryHeaderMb}
            letterSpacing='1px'
            color='#000'
            textTransform='uppercase'
            textAlign='center'
            px='15px'
            as='h2'
          >
            Optimize the road from git push to revenue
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
                    <Box bg='#e4ffee' borderRadius='40px'>
                      <IconImage alt="A software developer behind a laptop" src="data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjxzdmcKICAgeG1sbnM6ZGM9Imh0dHA6Ly9wdXJsLm9yZy9kYy9lbGVtZW50cy8xLjEvIgogICB4bWxuczpjYz0iaHR0cDovL2NyZWF0aXZlY29tbW9ucy5vcmcvbnMjIgogICB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiCiAgIHhtbG5zOnN2Zz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciCiAgIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICAgeG1sbnM6c29kaXBvZGk9Imh0dHA6Ly9zb2RpcG9kaS5zb3VyY2Vmb3JnZS5uZXQvRFREL3NvZGlwb2RpLTAuZHRkIgogICB4bWxuczppbmtzY2FwZT0iaHR0cDovL3d3dy5pbmtzY2FwZS5vcmcvbmFtZXNwYWNlcy9pbmtzY2FwZSIKICAgaW5rc2NhcGU6dmVyc2lvbj0iMS4wICg0MDM1YTRmYjQ5LCAyMDIwLTA1LTAxKSIKICAgc29kaXBvZGk6ZG9jbmFtZT0iZGV2ZWxvcGVyLnN2ZyIKICAgaWQ9InN2ZzQ0NTgiCiAgIHZlcnNpb249IjEuMSIKICAgZGF0YS1uYW1lPSJMYXllciAzIgogICB2aWV3Qm94PSIwIDAgNjQgNjQiCiAgIHdpZHRoPSI1MTIiCiAgIGhlaWdodD0iNTEyIj4KICA8bWV0YWRhdGEKICAgICBpZD0ibWV0YWRhdGE0NDY0Ij4KICAgIDxyZGY6UkRGPgogICAgICA8Y2M6V29yawogICAgICAgICByZGY6YWJvdXQ9IiI+CiAgICAgICAgPGRjOmZvcm1hdD5pbWFnZS9zdmcreG1sPC9kYzpmb3JtYXQ+CiAgICAgICAgPGRjOnR5cGUKICAgICAgICAgICByZGY6cmVzb3VyY2U9Imh0dHA6Ly9wdXJsLm9yZy9kYy9kY21pdHlwZS9TdGlsbEltYWdlIiAvPgogICAgICA8L2NjOldvcms+CiAgICA8L3JkZjpSREY+CiAgPC9tZXRhZGF0YT4KICA8ZGVmcwogICAgIGlkPSJkZWZzNDQ2MiIgLz4KICA8c29kaXBvZGk6bmFtZWR2aWV3CiAgICAgaW5rc2NhcGU6Y3VycmVudC1sYXllcj0ic3ZnNDQ1OCIKICAgICBpbmtzY2FwZTp3aW5kb3ctbWF4aW1pemVkPSIxIgogICAgIGlua3NjYXBlOndpbmRvdy15PSItOCIKICAgICBpbmtzY2FwZTp3aW5kb3cteD0iLTgiCiAgICAgaW5rc2NhcGU6Y3k9IjI1NiIKICAgICBpbmtzY2FwZTpjeD0iMjU2IgogICAgIGlua3NjYXBlOnpvb209IjEuNzM4MjgxMiIKICAgICBzaG93Z3JpZD0iZmFsc2UiCiAgICAgaWQ9Im5hbWVkdmlldzQ0NjAiCiAgICAgaW5rc2NhcGU6d2luZG93LWhlaWdodD0iMTA1NyIKICAgICBpbmtzY2FwZTp3aW5kb3ctd2lkdGg9IjE4NTgiCiAgICAgaW5rc2NhcGU6cGFnZXNoYWRvdz0iMiIKICAgICBpbmtzY2FwZTpwYWdlb3BhY2l0eT0iMCIKICAgICBndWlkZXRvbGVyYW5jZT0iMTAiCiAgICAgZ3JpZHRvbGVyYW5jZT0iMTAiCiAgICAgb2JqZWN0dG9sZXJhbmNlPSIxMCIKICAgICBib3JkZXJvcGFjaXR5PSIxIgogICAgIGJvcmRlcmNvbG9yPSIjNjY2NjY2IgogICAgIHBhZ2Vjb2xvcj0iI2ZmZmZmZiIgLz4KICA8cGF0aAogICAgIHN0eWxlPSJzdHJva2Utd2lkdGg6MC41IgogICAgIGlkPSJwYXRoNDQ1NCIKICAgICBmaWxsPSIjNDA5NzVmIgogICAgIGQ9Ik0gNDMuNSwzOC41MDMgViAzNi41IEEgMi41MDMsMi41MDMgMCAwIDAgNDEsMzQgaCAtNC4yMDkgYSAxNC4wOTM1LDE0LjA5MzUgMCAwIDAgMS4xMTQsLTIuNjgzNSBsIDEuOSwtMS41MjA1IGEgMS44NDcsMS44NDcgMCAwIDAgLTEuMDk0LC0zLjI4OTUgbCAxLjExNCwtMy4wNjMgQSA1LjE3NSw1LjE3NSAwIDAgMCAzNC45NjIsMTYuNSBoIC00LjI0NSBhIDE2LjkzMjUsMTYuOTMyNSAwIDAgMCAtOC45ODIsMi41NzYgMC41LDAuNSAwIDAgMCAwLjEwNywwLjkgbCAxLjIwNTUsMC40IGEgMS4yODQsMS4yODQgMCAwIDEgMC43ODYsMS42OTQ1IDIuMjg0LDIuMjg0IDAgMCAwIDAuMDc3NSwxLjg2OTUgbCAxLjI4OSwyLjU3NTUgYSAxLjg0NDUsMS44NDQ1IDAgMCAwIC0xLjAwNCwzLjI4MDUgbCAxLjksMS41MjA1IEEgMTQuMDkzNSwxNC4wOTM1IDAgMCAwIDI3LjIwOSwzNCBIIDIzIGEgMi41MDMsMi41MDMgMCAwIDAgLTIuNSwyLjUgdiAyLjAwMyBhIDYuNTA5LDYuNTA5IDAgMCAwIC00LDUuOTk3IFYgNDcgQSAwLjUsMC41IDAgMCAwIDE3LDQ3LjUgSCA0NyBBIDAuNSwwLjUgMCAwIDAgNDcuNSw0NyB2IC0yLjUgYSA2LjUwOSw2LjUwOSAwIDAgMCAtNCwtNS45OTcgeiBNIDM2LDI2LjUgSCAzMyBBIDAuNSwwLjUgMCAwIDAgMzIuNSwyNyB2IDAuNSBoIC0xIFYgMjcgQSAwLjUsMC41IDAgMCAwIDMxLDI2LjUgSCAyNi41IFYgMjUuNzY3NSBMIDI5LjYyMSwyMy42ODcgQSA0LjA3NzUsNC4wNzc1IDAgMCAxIDMxLjg5LDIzIDUuMTA2LDUuMTA2IDAgMCAwIDM1LjA2OTUsMjEuODg0NSBsIDAuODE3LC0wLjY1MzUgMC44NTc1LDEuMjg3IEEgNC40ODQ1LDQuNDg0NSAwIDAgMSAzNy41LDI1LjAxNCBWIDI2LjUgWiBtIC0wLjUsMSBWIDI5IEEgMC41LDAuNSAwIDAgMSAzNSwyOS41IEggMzQgQSAwLjUsMC41IDAgMCAxIDMzLjUsMjkgdiAtMS41IHogbSAtNSwwIFYgMjkgQSAwLjUsMC41IDAgMCAxIDMwLDI5LjUgSCAyOSBBIDAuNSwwLjUgMCAwIDEgMjguNSwyOSB2IC0xLjUgeiBtIDksMC44NSBhIDAuODQ3LDAuODQ3IDAgMCAxIC0wLjMxOSwwLjY2NCBsIC0wLjkwNjUsMC43MjUgQSAxNC4wNzA1LDE0LjA3MDUgMCAwIDAgMzguNDkyLDI3LjUgaCAwLjE1OCBhIDAuODUsMC44NSAwIDAgMSAwLjg1LDAuODUgeiBNIDI0Ljc2MTUsMjIuNDQyIEEgMi4yODQsMi4yODQgMCAwIDAgMjMuMzY0LDE5LjQyNzUgbCAtMC4xNTMsLTAuMDUgQSAxNS45MzE1LDE1LjkzMTUgMCAwIDEgMzAuNzE3LDE3LjUgaCA0LjI0NSBhIDQuMTc1LDQuMTc1IDAgMCAxIDMuOTIzNSw1LjYgbCAtMC40MzQ1LDEuMTk1IGEgNS40ODMsNS40ODMgMCAwIDAgLTAuODc1LC0yLjMzNCBsIC0xLjE2LC0xLjc0MDUgYSAwLjUsMC41IDAgMCAwIC0wLjMzOTUsLTAuMjE2NSAwLjUwNSwwLjUwNSAwIDAgMCAtMC4zODksMC4xMDM1IEwgMzQuNDQ1LDIxLjEwNCBBIDQuMTA3NSw0LjEwNzUgMCAwIDEgMzEuODksMjIgNS4wNzYsNS4wNzYgMCAwIDAgMjkuMDY2LDIyLjg1NSBsIC0zLjM0MzUsMi4yMjkgYSAwLjQ5NiwwLjQ5NiAwIDAgMCAtMC4wODUsMC4wNzMgbCAtMC44MzIsLTEuNjY0NSBhIDEuMjgzNSwxLjI4MzUgMCAwIDEgLTAuMDQ0LC0xLjA1MDUgeiBtIDAuMDU4LDYuNTczIEEgMC44NSwwLjg1IDAgMCAxIDI1LjM1LDI3LjUgaCAwLjE1NyBhIDE0LjA3MDUsMTQuMDcwNSAwIDAgMCAwLjIxNzUsMi4yNCB6IE0gMjYuNTA4LDI3LjUgSCAyNy41IFYgMjkgYSAxLjUsMS41IDAgMCAwIDEuNSwxLjUgaCAxIEEgMS41LDEuNSAwIDAgMCAzMS41LDI5IHYgLTAuNSBoIDEgViAyOSBhIDEuNSwxLjUgMCAwIDAgMS41LDEuNSBoIDEgQSAxLjUsMS41IDAgMCAwIDM2LjUsMjkgdiAtMS41IGggMC45OTIgQSAxMy4wOTE1LDEzLjA5MTUgMCAwIDEgMzUuNjM2NSwzNCBoIC03LjI3MyBBIDEzLjA5MTUsMTMuMDkxNSAwIDAgMSAyNi41MDgsMjcuNSBaIE0gMjMsMzUgaCAxOCBhIDEuNSwxLjUgMCAwIDEgMS41LDEuNSB2IDEwIGggLTIxIHYgLTEwIEEgMS41LDEuNSAwIDAgMSAyMywzNSBaIG0gLTUuNSw5LjUgYSA1LjUwOCw1LjUwOCAwIDAgMSAzLC00Ljg5NjUgViA0Ni41IGggLTMgeiBtIDI5LDIgaCAtMyB2IC02Ljg5NjUgYSA1LjUwODUsNS41MDg1IDAgMCAxIDMsNC44OTY1IHoiIC8+CiAgPHBhdGgKICAgICBzdHlsZT0ic3Ryb2tlLXdpZHRoOjAuNSIKICAgICBpZD0icGF0aDQ0NTYiCiAgICAgZmlsbD0iIzQwOTc1ZiIKICAgICBkPSJtIDMyLDQ1IGEgMiwyIDAgMSAwIC0yLC0yIDIsMiAwIDAgMCAyLDIgeiBtIDAsLTMgYSAxLDEgMCAxIDEgLTEsMSAxLDEgMCAwIDEgMSwtMSB6IG0gLTMuMzUzNSwtMS42NDY1IDAuNzA3LC0wLjcwNyBMIDI3LjcwNywzOCBsIDEuNjQ2NSwtMS42NDY1IC0wLjcwNywtMC43MDcgLTIsMiBhIDAuNSwwLjUgMCAwIDAgMCwwLjcwNyB6IG0gNi43MDcsMCAyLC0yIGEgMC41LDAuNSAwIDAgMCAwLC0wLjcwNyBsIC0yLC0yIC0wLjcwNywwLjcwNyBMIDM2LjI5MywzOCAzNC42NDY1LDM5LjY0NjUgWiBtIC01LjI1MzUsLTAuNjU0IDMsLTMuOTk5NSAwLjgsMC42IC0zLjAwMDUsNCB6IiAvPgo8L3N2Zz4K" />
                    </Box>
                  </ColUpper>
                  <ColLower>
                    <ColLowerHeader>Supercharging developers</ColLowerHeader>
                    <ColLowerText>Unleash your unique technical capabilities to improve business results like no other profession</ColLowerText>
                  </ColLower>
                </FirstCol>
              </div>
            </Fade>
            <Fade className='animation-content' direction={isMobile? 'left': 'up'} triggerOnce duration={400} delay={!isMobile ? 1700 : null}>
              <div>
                <SecondCol>
                  <ColUpper>
                    <Box bg='#ffecef' borderRadius='40px'>
                      <IconImage alt="A clenched raised fist" src="data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjxzdmcKICAgeG1sbnM6ZGM9Imh0dHA6Ly9wdXJsLm9yZy9kYy9lbGVtZW50cy8xLjEvIgogICB4bWxuczpjYz0iaHR0cDovL2NyZWF0aXZlY29tbW9ucy5vcmcvbnMjIgogICB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiCiAgIHhtbG5zOnN2Zz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciCiAgIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICAgeG1sbnM6c29kaXBvZGk9Imh0dHA6Ly9zb2RpcG9kaS5zb3VyY2Vmb3JnZS5uZXQvRFREL3NvZGlwb2RpLTAuZHRkIgogICB4bWxuczppbmtzY2FwZT0iaHR0cDovL3d3dy5pbmtzY2FwZS5vcmcvbmFtZXNwYWNlcy9pbmtzY2FwZSIKICAgaW5rc2NhcGU6dmVyc2lvbj0iMS4wICg0MDM1YTRmYjQ5LCAyMDIwLTA1LTAxKSIKICAgc29kaXBvZGk6ZG9jbmFtZT0icG93ZXIuc3ZnIgogICBpZD0ic3ZnNTA0NyIKICAgdmVyc2lvbj0iMS4xIgogICBoZWlnaHQ9IjUxMiIKICAgd2lkdGg9IjUxMiI+CiAgPG1ldGFkYXRhCiAgICAgaWQ9Im1ldGFkYXRhNTA1MyI+CiAgICA8cmRmOlJERj4KICAgICAgPGNjOldvcmsKICAgICAgICAgcmRmOmFib3V0PSIiPgogICAgICAgIDxkYzpmb3JtYXQ+aW1hZ2Uvc3ZnK3htbDwvZGM6Zm9ybWF0PgogICAgICAgIDxkYzp0eXBlCiAgICAgICAgICAgcmRmOnJlc291cmNlPSJodHRwOi8vcHVybC5vcmcvZGMvZGNtaXR5cGUvU3RpbGxJbWFnZSIgLz4KICAgICAgPC9jYzpXb3JrPgogICAgPC9yZGY6UkRGPgogIDwvbWV0YWRhdGE+CiAgPGRlZnMKICAgICBpZD0iZGVmczUwNTEiIC8+CiAgPHNvZGlwb2RpOm5hbWVkdmlldwogICAgIGlua3NjYXBlOmN1cnJlbnQtbGF5ZXI9InN2ZzUwNDciCiAgICAgaW5rc2NhcGU6d2luZG93LW1heGltaXplZD0iMSIKICAgICBpbmtzY2FwZTp3aW5kb3cteT0iLTgiCiAgICAgaW5rc2NhcGU6d2luZG93LXg9Ii04IgogICAgIGlua3NjYXBlOmN5PSIyNTYiCiAgICAgaW5rc2NhcGU6Y3g9IjI1NiIKICAgICBpbmtzY2FwZTp6b29tPSIxLjczODI4MTIiCiAgICAgc2hvd2dyaWQ9ImZhbHNlIgogICAgIGlkPSJuYW1lZHZpZXc1MDQ5IgogICAgIGlua3NjYXBlOndpbmRvdy1oZWlnaHQ9IjEwNTciCiAgICAgaW5rc2NhcGU6d2luZG93LXdpZHRoPSIxODU4IgogICAgIGlua3NjYXBlOnBhZ2VzaGFkb3c9IjIiCiAgICAgaW5rc2NhcGU6cGFnZW9wYWNpdHk9IjAiCiAgICAgZ3VpZGV0b2xlcmFuY2U9IjEwIgogICAgIGdyaWR0b2xlcmFuY2U9IjEwIgogICAgIG9iamVjdHRvbGVyYW5jZT0iMTAiCiAgICAgYm9yZGVyb3BhY2l0eT0iMSIKICAgICBib3JkZXJjb2xvcj0iIzY2NjY2NiIKICAgICBwYWdlY29sb3I9IiNmZmZmZmYiIC8+CiAgPGcKICAgICB0cmFuc2Zvcm09Im1hdHJpeCgwLjUsMCwwLDAuNSwxMjgsMTI4KSIKICAgICBpZD0iZzUwNDUiCiAgICAgZmlsbD0iI2ZmNDM2MSI+CiAgICA8cGF0aAogICAgICAgaWQ9InBhdGg1MDQxIgogICAgICAgZD0ibSAxMjYsMTY2IHYgNDYuMDc5IGMgLTEwLjA2MSwzLjUwNCAtMTguMzQ2LDEwLjg3MyAtMjMuMDAzLDIwLjgzNSBsIC0xOS43NjIsNDIuMzcyIGEgNjkuOTM3LDY5LjkzNyAwIDAgMCAxNS4zMTksODAuNDE2IEwgMTU2LDQxMC4wOTMgViA1MDIgYyAwLDUuNTIzIDQuNDc4LDEwIDEwLDEwIGggNDUgYyA1LjUyMiwwIDEwLC00LjQ3NyAxMCwtMTAgMCwtNS41MjMgLTQuNDc4LC0xMCAtMTAsLTEwIGggLTM1IHYgLTg2LjIxIGEgOS45OTcsOS45OTcgMCAwIDAgLTMuMTI1LC03LjI2MSBMIDExMi4zMDcsMzQxLjE4IGEgNDkuOTU5LDQ5Ljk1OSAwIDAgMSAtMTAuOTQ0LC01Ny40NDMgbCAxOS43NTYsLTQyLjM2MSBjIDQuNzk1LC0xMC4yNTYgMTYuNzc4LC0xNC4yNjIgMjYuNTg1LC05LjY4MyBsIDk4Ljc4Niw0Ni4wNiBjIC0xMy44NDUsMTguNjk3IC0zOS40MjgsMjUuNzU2IC02MS4zMTMsMTUuNTU1IGwgLTI3LjE5LC0xMi42OCBjIC01LjAwNiwtMi4zMzYgLTEwLjk1NiwtMC4xNjggLTEzLjI4OSw0LjgzNiAtMi4zMzUsNS4wMDUgLTAuMTY5LDEwLjk1NSA0LjgzNiwxMy4yOSBsIDI3LjE5MSwxMi42ODEgYyAxMS4xNDYsNS4xOTYgMjMuNjY5LDcuNTA5IDM2LjYwMyw2LjE4MiAyMS4xMDEsMjIuNzk3IDMyLjY3Miw1Mi4yNTcgMzIuNjcyLDgzLjUwMyAwLDUuNTIzIDQuNDc4LDEwIDEwLDEwIDUuNTIyLDAgMTAsLTQuNDc3IDEwLC0xMCAwLC0zMi44MzIgLTEwLjk5MSwtNjMuOTY3IC0zMS4yMTgsLTg5LjIyMyAxNC44OTMsLTYuNjI1IDI3LjU1NywtMTguNDM0IDM0Ljk3LC0zNC4zMyBsIDAuMDEsLTAuMDI0IEEgMzkuNzYzLDM5Ljc2MyAwIDAgMCAyODYsMjgxIDM5Ljc4NSwzOS43ODUgMCAwIDAgMzA5Ljg0NSwyNzMuMDk0IEMgMzE2LjI2NywyODYuNjIyIDMzMC4wNTcsMjk2IDM0NiwyOTYgYSAzOS43NTcsMzkuNzU3IDAgMCAwIDE3LjIxMiwtMy44OTkgYyAtMi43NTgsMTcuOTUyIC03LjIyNiwzNC4zMjEgLTExLjg1OCw1MS4yNjEgQyAzNDMuODA2LDM3MC45NjcgMzM2LDM5OS41MTIgMzM2LDQzNiB2IDU2IGggLTM1IGMgLTUuNTIyLDAgLTEwLDQuNDc3IC0xMCwxMCAwLDUuNTIzIDQuNDc4LDEwIDEwLDEwIGggNDUgYyA1LjUyMiwwIDEwLC00LjQ3NyAxMCwtMTAgdiAtNjYgYyAwLC0zMy44MDIgNy4xMTQsLTU5LjgxOSAxNC42NDYsLTg3LjM2MiBDIDM3OC4xOTQsMzIxLjAzMyAzODYsMjkyLjQ4OCAzODYsMjU2IHYgLTYwIGMgMCwtMjIuMDU2IC0xNy45NDQsLTQwIC00MCwtNDAgYSAzOS43ODUsMzkuNzg1IDAgMCAwIC0yMy44NDUsNy45MDYgQyAzMTUuNzMzLDE1MC4zNzggMzAxLjk0MywxNDEgMjg2LDE0MSBhIDM5Ljc4NSwzOS43ODUgMCAwIDAgLTIzLjg0NSw3LjkwNiBDIDI1NS43MzMsMTM1LjM3OCAyNDEuOTQzLDEyNiAyMjYsMTI2IGMgLTExLjkzOCwwIC0yMi42NjUsNS4yNjQgLTMwLDEzLjU4NSBDIDE4OC42NjUsMTMxLjI2NCAxNzcuOTM4LDEyNiAxNjYsMTI2IGMgLTIyLjA1NiwwIC00MCwxNy45NDQgLTQwLDQwIHogbSAyMDAsMzAgYyAwLC0xMS4wMjggOC45NzIsLTIwIDIwLC0yMCAxMS4wMjgsMCAyMCw4Ljk3MiAyMCwyMCB2IDYwIGMgMCwxMS4wMjggLTguOTcyLDIwIC0yMCwyMCAtMTEuMDI4LDAgLTIwLC04Ljk3MiAtMjAsLTIwIHogbSAtNjAsLTE1IGMgMCwtMTEuMDI4IDguOTcyLC0yMCAyMCwtMjAgMTEuMDI4LDAgMjAsOC45NzIgMjAsMjAgdiA2MCBjIDAsMTEuMDI4IC04Ljk3MiwyMCAtMjAsMjAgLTExLjAyOCwwIC0yMCwtOC45NzIgLTIwLC0yMCB6IG0gLTYwLC0xNSBjIDAsLTExLjAyOCA4Ljk3MiwtMjAgMjAsLTIwIDExLjAyOCwwIDIwLDguOTcyIDIwLDIwIHYgNzUgYSAzOS43NTYsMzkuNzU2IDAgMCAwIDMuMzYxLDE2LjAyNCBMIDIwNiwyMzYuODA3IFogbSAtNjAsMCBjIDAsLTExLjAyOCA4Ljk3MiwtMjAgMjAsLTIwIDExLjAyOCwwIDIwLDguOTcyIDIwLDIwIHYgNjEuNDgyIEwgMTU2LjE2MSwyMTMuNTcgQSA0MC4wMDMsNDAuMDAzIDAgMCAwIDE0NiwyMTAuMzkzIFogTSAyNjYsNDYgViAxMCBDIDI2Niw0LjQ3NyAyNjEuNTIyLDAgMjU2LDAgMjUwLjQ3OCwwIDI0Niw0LjQ3NyAyNDYsMTAgdiAzNiBjIDAsNS41MjMgNC40NzgsMTAgMTAsMTAgNS41MjIsMCAxMCwtNC40NzcgMTAsLTEwIHogbSAtOTUuMDAxLDMyLjc4MSBjIDQuNzgzLC0yLjc2MSA2LjQyMywtOC44NzYgMy42NjIsLTEzLjY2IGwgLTE1LC0yNS45OSBjIC0yLjc2MSwtNC43ODQgLTguODc3LC02LjQyNCAtMTMuNjYsLTMuNjYzIC00Ljc4MywyLjc2MSAtNi40MjMsOC44NzYgLTMuNjYyLDEzLjY2IGwgMTUsMjUuOTkgYyAyLjc1Miw0Ljc2OSA4Ljg2NCw2LjQzMiAxMy42NiwzLjY2MyB6IG0gLTgwLjg4LDQ4LjU1OCAtMjUuOTksLTE1IGMgLTQuNzg4LC0yLjc2MiAtMTAuOTAxLC0xLjEyMSAtMTMuNjYsMy42NjMgLTIuNzYxLDQuNzgzIC0xLjEyMSwxMC44OTkgMy42NjIsMTMuNjYgbCAyNS45OSwxNSBjIDQuNzYzLDIuNzQ4IDEwLjg4OCwxLjE0MiAxMy42NiwtMy42NjMgMi43NjEsLTQuNzg0IDEuMTIxLC0xMC44OTkgLTMuNjYyLC0xMy42NiB6IG0gMjY0LjU0MiwtNTIuMjIgMTUsLTI1Ljk5IGMgMi43NjEsLTQuNzgzIDEuMTIxLC0xMC44OTkgLTMuNjYyLC0xMy42NiBhIDkuOTk5LDkuOTk5IDAgMCAwIC0xMy42NiwzLjY2MyBsIC0xNSwyNS45OSBjIC0yLjc2MSw0Ljc4MyAtMS4xMjEsMTAuODk5IDMuNjYyLDEzLjY2IDQuNzY0LDIuNzQ3IDEwLjg4NywxLjE0MSAxMy42NiwtMy42NjMgeiBtIDc3LjIxOCw2OS41NDIgMjUuOTksLTE1IGMgNC43ODMsLTIuNzYxIDYuNDIzLC04Ljg3NiAzLjY2MiwtMTMuNjYgLTIuNzYyLC00Ljc4MyAtOC44NzYsLTYuNDI1IC0xMy42NiwtMy42NjMgbCAtMjUuOTksMTUgYyAtNC43ODMsMi43NjEgLTYuNDIzLDguODc2IC0zLjY2MiwxMy42NiAyLjc1Miw0Ljc2OSA4Ljg2NCw2LjQzMiAxMy42NiwzLjY2MyB6IiAvPgogICAgPGNpcmNsZQogICAgICAgaWQ9ImNpcmNsZTUwNDMiCiAgICAgICBjeD0iMjU2IgogICAgICAgY3k9IjUwMiIKICAgICAgIHI9IjEwIiAvPgogIDwvZz4KPC9zdmc+Cg=="/>
                    </Box>
                  </ColUpper>
                  <ColLower>
                    <ColLowerHeader>Know your powers</ColLowerHeader>
                    <ColLowerText>Master the connections between technical properties of code and a project's financial performance</ColLowerText>
                  </ColLower>
                </SecondCol>
              </div>
            </Fade>
            <Fade className='animation-content' direction={isMobile? 'left': 'up'} triggerOnce duration={400} delay={!isMobile ? 1700 : null}>
              <div>
                <ThirdCol>
                  <ColUpper>
                    <Box bg='#ecf2ff' borderRadius='40px'>
                      <IconImage alt="Man walking ascending steps towards a flag" src="data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjxzdmcKICAgeG1sbnM6ZGM9Imh0dHA6Ly9wdXJsLm9yZy9kYy9lbGVtZW50cy8xLjEvIgogICB4bWxuczpjYz0iaHR0cDovL2NyZWF0aXZlY29tbW9ucy5vcmcvbnMjIgogICB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiCiAgIHhtbG5zOnN2Zz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciCiAgIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICAgeG1sbnM6c29kaXBvZGk9Imh0dHA6Ly9zb2RpcG9kaS5zb3VyY2Vmb3JnZS5uZXQvRFREL3NvZGlwb2RpLTAuZHRkIgogICB4bWxuczppbmtzY2FwZT0iaHR0cDovL3d3dy5pbmtzY2FwZS5vcmcvbmFtZXNwYWNlcy9pbmtzY2FwZSIKICAgaW5rc2NhcGU6dmVyc2lvbj0iMS4wICg0MDM1YTRmYjQ5LCAyMDIwLTA1LTAxKSIKICAgc29kaXBvZGk6ZG9jbmFtZT0iY2FyZWVyLnN2ZyIKICAgaWQ9InN2ZzM4NzMiCiAgIHZlcnNpb249IjEuMSIKICAgaGVpZ2h0PSI1MTJwdCIKICAgdmlld0JveD0iLTI2IDAgNTEyIDUxMi4wMDEiCiAgIHdpZHRoPSI1MTJwdCI+CiAgPG1ldGFkYXRhCiAgICAgaWQ9Im1ldGFkYXRhMzg3OSI+CiAgICA8cmRmOlJERj4KICAgICAgPGNjOldvcmsKICAgICAgICAgcmRmOmFib3V0PSIiPgogICAgICAgIDxkYzpmb3JtYXQ+aW1hZ2Uvc3ZnK3htbDwvZGM6Zm9ybWF0PgogICAgICAgIDxkYzp0eXBlCiAgICAgICAgICAgcmRmOnJlc291cmNlPSJodHRwOi8vcHVybC5vcmcvZGMvZGNtaXR5cGUvU3RpbGxJbWFnZSIgLz4KICAgICAgPC9jYzpXb3JrPgogICAgPC9yZGY6UkRGPgogIDwvbWV0YWRhdGE+CiAgPGRlZnMKICAgICBpZD0iZGVmczM4NzciIC8+CiAgPHNvZGlwb2RpOm5hbWVkdmlldwogICAgIGlua3NjYXBlOmN1cnJlbnQtbGF5ZXI9InN2ZzM4NzMiCiAgICAgaW5rc2NhcGU6d2luZG93LW1heGltaXplZD0iMSIKICAgICBpbmtzY2FwZTp3aW5kb3cteT0iLTgiCiAgICAgaW5rc2NhcGU6d2luZG93LXg9Ii04IgogICAgIGlua3NjYXBlOmN5PSIzNDEuMzMzMzMiCiAgICAgaW5rc2NhcGU6Y3g9IjM0MS4zMzMzMyIKICAgICBpbmtzY2FwZTp6b29tPSIxLjMwMzcxMDkiCiAgICAgc2hvd2dyaWQ9ImZhbHNlIgogICAgIGlkPSJuYW1lZHZpZXczODc1IgogICAgIGlua3NjYXBlOndpbmRvdy1oZWlnaHQ9IjEwNTciCiAgICAgaW5rc2NhcGU6d2luZG93LXdpZHRoPSIxODU4IgogICAgIGlua3NjYXBlOnBhZ2VzaGFkb3c9IjIiCiAgICAgaW5rc2NhcGU6cGFnZW9wYWNpdHk9IjAiCiAgICAgZ3VpZGV0b2xlcmFuY2U9IjEwIgogICAgIGdyaWR0b2xlcmFuY2U9IjEwIgogICAgIG9iamVjdHRvbGVyYW5jZT0iMTAiCiAgICAgYm9yZGVyb3BhY2l0eT0iMSIKICAgICBib3JkZXJjb2xvcj0iIzY2NjY2NiIKICAgICBwYWdlY29sb3I9IiNmZmZmZmYiIC8+CiAgPHBhdGgKICAgICBzdHlsZT0ic3Ryb2tlLXdpZHRoOjAuNSIKICAgICBpZD0icGF0aDM4NzEiCiAgICAgZmlsbD0iIzI1NjNmZiIKICAgICBkPSJtIDM0My43MzMyNSwxNjIuNDE0IC0xMC45Mzk1LC05LjYzMyAxMC45Mzk1LC05LjYzMDUgYyAxLjcwMSwtMS41IDIuMjgzLC0zLjgzOCAxLjQ4NDUsLTUuOTU5IC0wLjgwMywtMi4xMjMgLTIuNzg1LC0zLjQ5NCAtNS4wNTMsLTMuNDk0IGggLTQ1LjI2OTUgdiAtMS45NDU1IGEgMy43NTIsMy43NTIgMCAxIDAgLTcuNTA0LDAgdiA1MC42MDE1IGwgLTMwLjgxNDUsMTYuNzMyNSBhIDExLjg3MDUsMTEuODcwNSAwIDAgMCAtMS4yMTg1LC0zLjk0MTUgbCAtNC4zNDIsLTguNDc2NSBjIC0yLjk4LC01LjgyIC0xMC4xNCwtOC4xMjcgLTE1Ljk1NywtNS4xNDg1IGwgLTMuMzU3NSwxLjcxOSBjIC0yLjgyLDEuNDQ1IC00LjkwOCwzLjg5OCAtNS44ODA1LDYuOTE0IGEgMTEuNzcsMTEuNzcgMCAwIDAgMC43MzI1LDkuMDQ1IGwgNC4zNDE1LDguNDc4NSBhIDExLjc4MzUsMTEuNzgzNSAwIDAgMCA0LjI3MzUsNC42NDI1IGMgLTIuMzA1LDMuMTAzNSAtMy4zOTg1LDYuOTIgLTQuNTIzNSwxMC44ODUgbCAtMC44MDg1LDIuODYzIGEgMy43NSwzLjc1IDAgMCAwIDIuNTksNC42MzEgYyAwLjM0LDAuMDk3NSAwLjY4MzUsMC4xNDI1IDEuMDIxNSwwLjE0MjUgYSAzLjc1NDUsMy43NTQ1IDAgMCAwIDMuNjA5LC0yLjczMjUgbCAwLjgwOSwtMi44NTc1IGMgMS42NDQ1LC01Ljc5OSAyLjY1NCwtOC45MDQ1IDUuODY5LC0xMC42NSBsIDUuNzYzNSwtMy4xMzEgMC43MTEsLTAuMzYzNSBjIDAuMjM2NSwtMC4xMjEgMC40NTcsLTAuMjU4IDAuNjgxNSwtMC4zOTI1IGwgNDEuMDc4NSwtMjIuMzA2NSBjIC0wLjI2LDUuMTM0NSAtMy4wMjM1LDkuOTg2IC03LjU3NDUsMTIuNzUgbCAtMjYuNzEzLDE2LjIzIGMgLTAuMDMxLDAuMDE4IC0wLjA2MjUsMC4wMzUgLTAuMDkxNSwwLjA1NSBsIC04LjMxNSw1LjA1MDUgYSAzLjc1NSwzLjc1NSAwIDAgMCAtMS4yNTc1LDUuMTU2NSBjIDEuMDE0LDEuNjcgMy4xMjMsMi4yNjM1IDQuODQ0LDEuNDI1NSBsIC02LjMwODUsMTkuMDcwNSAtNC42MTE1LDEuODkwNSAtMTIuNTM5LDUuMTM5IDMuNjEzLC0xMi43NzM1IGEgMy43NTUsMy43NTUgMCAwIDAgLTIuNTksLTQuNjMzIGMgLTEuOTk2LC0wLjU2NjUgLTQuMDY4LDAuNTk2IC00LjYzMjUsMi41OSBsIC01LjcwOSwyMC4xODk1IGEgMy42MDIsMy42MDIgMCAwIDAgLTAuMTM1LDAuODE2NSBsIC0xLjQ5NCwyNy40NDUgYyAtMC4wNDUsMS4wNDcgMC4xNzgsMy4wMjU1IC0wLjMwNjUsNC4wNDcgbCAtMTYuNTk0LDM0LjkxIGggLTEyLjA1ODUgYyAtNy4wNjQ1LDAgLTEyLjgxLDUuNzQ2IC0xMi44MSwxMi44MDg1IHYgMTAuODMgYSAxMi43MDg1LDEyLjcwODUgMCAwIDAgLTUuMzA1LC0xLjE1NCBoIC0zMC42MjMgYyAtNy4wNjI1LDAgLTEyLjgwODUsNS43NDQgLTEyLjgwODUsMTIuODA4NSB2IDEzLjQzNzUgaCAtOS4wMDggYSAzLjc1MiwzLjc1MiAwIDEgMCAwLDcuNTA0IGggMjIxLjIxOCBhIDMuNzUyLDMuNzUyIDAgMSAwIDAsLTcuNTA0IGggLTkuNzU3NSB2IC05Ni43MDkgYyAwLC03LjA2MjUgLTUuNzQ2LC0xMi44MDg1IC0xMi44MDg1LC0xMi44MDg1IGggLTIyLjY5OSB2IC02NS40NTUgYyA0LjE2LC01LjYzODUgNS43MDE1LC0xMy4wMjk1IDMuNzcsLTIwLjA1MyBhIDMuNzQ1LDMuNzQ1IDAgMCAwIC0yLjE0OSwtMi40NTcgMy43NTg1LDMuNzU4NSAwIDAgMCAtMS42MjEsLTAuMjk2NSB2IC02Ljg1IGggNDUuMjY3NSBjIDIuMjcsMCA0LjI1MiwtMS4zNzEgNS4wNTMsLTMuNDkyIDAuODAwNSwtMi4xMjEgMC4yMTg1LC00LjQ2MSAtMS40ODI1LC01Ljk2MSB6IG0gLTExMC43NywzMC4wNDMgYSA0LjMyMjUsNC4zMjI1IDAgMCAxIDIuMTU4NSwtMi41MzkgbCAzLjM1NzUsLTEuNzE5IGEgNC4zMjI1LDQuMzIyNSAwIDAgMSAxLjk3NjUsLTAuNDc4NSBjIDEuNTgyLDAgMy4xMTE1LDAuODY1IDMuODgxLDIuMzY3NSBsIDQuMzQzNSw4LjQ3ODUgYyAxLjAxNCwxLjk4IDAuMzU3NSw0LjM4MSAtMS40NDUsNS41OTM1IGwgLTEuMjIyNSwwLjY2MjUgLTIuNTgsMS4zMjIgYyAtMi4xMzUsMS4wOTQgLTQuNzY0LDAuMjQ2IC01Ljg1NzUsLTEuODkwNSBsIC00LjM0NCwtOC40NzY1IGEgNC4zMjUsNC4zMjUgMCAwIDEgLTAuMjY3NSwtMy4zMiB6IG0gLTcuNTM4LDEzNi40NjMgYSAxMi43MzU1LDEyLjczNTUgMCAwIDAgLTQuMTE5NSwtMS4wOTc1IGwgNC4xMTk1LC01LjQ3MSB6IG0gMTcuODE0NSwtMzAuMjMyNSBjIDEuODA0NSwtMi4xNjIgMi4zMDI1LC00LjY4NzUgMi43MDUsLTYuNzIyNSAwLjEwMTUsLTAuNDg1IDEuOTUzLC0xMC41OTggMS45NTMsLTEwLjU5OCAwLDAgMS43NTIsMS4wOTIgMS45MzU1LDEuMTcgYSAwLjM5ODUsMC4zOTg1IDAgMCAxIDAuMjMwNSwwLjMyOCBsIDIuMDQxLDIwLjc0ODUgaCAtMTIuNTc0NSB6IG0gMjIuMTg3NSwtMjAuNzA5IC0zLjE2OCwyNS42MTcgaCAtMi42MTUgbCAtMi4xMTE1LC0yMS40NjUgYSA3LjkwNSw3LjkwNSAwIDAgMCAtNC40MiwtNi4zNDM1IGwgLTMuNzczNSwtMi4zOTI1IDIuNTEzNSwtMTMuOTMxNSBjIDAsMCAxMC41OSwxMi41OCAxMC44MzYsMTIuOSAyLjE5MTUsMi44NSAyLjk0MTUsMy45OTA1IDIuNzM4NSw1LjYxNTUgeiBtIC00MC41Mjc1LDE4LjE1OCBjIDAuNzU4LC0yLjI4MSAxLjEwOTUsLTQuNjAzNSAxLjA1MSwtNi45NjUgbCAxLjM2MywtMjUuMDMxIDE3LjM1MzUsLTcuMTExIC0zLjE1NCwxNy40NzI1IGMgLTAuMDEsMC4wNDcgLTAuMDIsMC4wOTU1IC0wLjAyNTUsMC4xNDI1IGwgLTIuNjA5NSwxNC40NDc1IGMgLTAuMzQsMS40OTYgLTAuNjM2NSwzLjc2NSAtMS41Nyw0Ljk5OCBsIC0yNS4zNTQsMzMuNjc1NSBoIC0yLjA5IHogbSAtODkuNDQ1LDY2LjkyIGMgMCwtMi45MjM1IDIuMzc4NSwtNS4zMDI1IDUuMzA0NSwtNS4zMDI1IGggMzAuNjIzIGMgMi45MjU1LDAgNS4zMDY1LDIuMzc5IDUuMzA2NSw1LjMwMjUgdiAxMy40NCBoIC00MS4yMzUgeiBtIDQ4LjczNiwwIFYgMzQwLjU3NCBjIDAsLTIuOTI1NSAyLjM4MSwtNS4zMDQ1IDUuMzA2NSwtNS4zMDQ1IGggMzAuNjIzIGMgMi45MjYsMCA1LjMwNSwyLjM3OSA1LjMwNSw1LjMwNSB2IDM1LjkyMTUgaCAtNDEuMjMyNSB2IC0xMy40Mzk1IHogbSAxMzguNzA5LC04My4yNjk1IHYgOTYuNzA5IGggLTQxLjIzMjUgViAzNTQgYSAzLjc1MiwzLjc1MiAwIDAgMCAtMy43NTIsLTMuNzUyIDMuNzUyLDMuNzUyIDAgMCAwIC0zLjc1NCwzLjc1MiB2IDIyLjQ5NiBoIC00MS4yMzIgViAzMTYuNDIgYyAwLC0yLjkyNCAyLjM3ODUsLTUuMzAzIDUuMzA0NSwtNS4zMDMgaCAzMC42MjMgYyAyLjkyNiwwIDUuMzA1LDIuMzc5IDUuMzA1LDUuMzAzIHYgMTguODA4NSBhIDMuNzUyLDMuNzUyIDAgMCAwIDMuNzUxNSwzLjc1MiAzLjc1MDUsMy43NTA1IDAgMCAwIDMuNzUyLC0zLjc1MiBWIDI3OS43ODcgYyAwLC0yLjkyNTUgMi4zODEsLTUuMzA1IDUuMzA3LC01LjMwNSBoIDQuMTMyNSBjIDAuMDEyLDAgMC4wMjUsMC4wMDIgMC4wMzksMC4wMDIgMC4wMTIsMCAwLjAyNTUsLTAuMDAyIDAuMDM3LC0wLjAwMiBoIDI2LjQxMjUgYyAyLjkyNTUsMCA1LjMwNjUsMi4zODEgNS4zMDY1LDUuMzA1IHogbSAtMzUuOTI3NSwtMTIuODA4NSBjIC03LjA2MjUsMCAtMTIuODA5LDUuNzQ2IC0xMi44MDksMTIuODA4NSB2IDI0Ljk4MDUgYSAxMi43LDEyLjcgMCAwIDAgLTQuMzQ5NSwtMS4xMTUgbCAzLjA2MDUsLTI0Ljc1IGMgMC42MDE1LC00LjgyNDUgLTEuODU5NSwtOC4wMjE1IC00LjIzOCwtMTEuMTE1IC0wLjI1MiwtMC4zMjg1IC0xNC44MzYsLTE3LjY0NSAtMTQuODM2LC0xNy42NDUgbCA4Ljk0NywtMjcuMDUwNSAyNC42NDUsLTE0Ljk3MyB2IDU4Ljg1OTUgeiBtIDcuOTIzLC0xMDIuNjE3IFYgMTQxLjIwMyBoIDM5LjY5MzUgbCAtOC41NDksNy41Mjc1IGEgNS40MDI1LDUuNDAyNSAwIDAgMCAtMS44MzIsNC4wNTI1IGMgMCwxLjU1MSAwLjY2OCwzLjAyNzUgMS44MzIsNC4wNTMgbCA4LjU0OSw3LjUyNzUgaCAtMzkuNjkzNSB6IG0gMCwwIiAvPgo8L3N2Zz4K"/>
                    </Box>
                  </ColUpper>
                  <ColLower>
                    <ColLowerHeader>Boost your career</ColLowerHeader>
                    <ColLowerText>There's no better way to get promoted than increasing revenue and reducing development costs with your work</ColLowerText>
                  </ColLower>
                </ThirdCol>
              </div>
            </Fade>
          </FeaturesWrapper>
        </Flex>
        {quotes}
        {belowFold2}
        {belowFold3}
        {belowFold4}
      </PageWrapper>
    </>
  )
}