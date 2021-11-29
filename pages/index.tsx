import { Ref, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { Flex, Heading, List, ListIcon, ListItem, Text, Icon, useColorModeValue, Box, Center, Stack, Divider, Link } from '@chakra-ui/react'
import { CheckIcon } from '@chakra-ui/icons'
import styled from '@emotion/styled'
import { motion, useMotionValue } from 'framer-motion'
import Image from 'next/image'
import NextLink from 'next/link'
import Head from 'components/Head'
import { UserContext } from 'contexts/UserProvider'
import { RevealBox } from 'components/RevealBox'
import { IntersectionObserver as IO } from 'contexts/IntersectionProvider'
import { BackgroundContext } from 'contexts/BackgroundProvider'
import { VscCalendar } from 'react-icons/vsc'
import { MobileContext } from 'contexts/MobileProvider'
import { GrWorkshop } from 'react-icons/gr'
import { FaRegGrimace } from 'react-icons/fa'
import { FlexGrid } from 'components/FlexGrid'
import { RiUserStarLine } from 'react-icons/ri'
import { IoMdRocket } from 'react-icons/io'
import { LinkButton } from 'elements/Button'
import { GiTechnoHeart } from 'react-icons/gi'
import { NewsletterCard } from 'components/NewsletterCard'
import { HiBookOpen, HiOutlineUserGroup } from 'react-icons/hi'
import { News } from 'components/News'
import { Fade } from 'react-awesome-reveal'
import { NextSeo } from 'next-seo'

const fontSizes = ['2.7rem', '2.9rem', '65px', '80px']
const insideFontSizes = ['2.7rem', '2.9rem', '60px', '70px']
const headingLh = ['2.8rem', '3.1rem', '68px', '83px']
const headingTextStyles = {
  ['-webkit-background-clip']: 'text',
  ['background-clip']: 'text',
  ['-webkit-box-decoration-break']: 'clone',
  ['box-decoration-break']: 'clone',
  ['-webkit-text-fill-color']: 'transparent',
}
const earlyAccessFs = { base: '16px' }
const earlyAccessLh = { base: '18px' }
const earlyAccessMt = { base: '20px', lg: '25px' }
const featuresWrapper = {
  ['-webkit-box-pack']: 'justify',
  ['-webkit-font-smoothing']: 'antialiased',
}
const headingMts = {base: null, lg: '25px'}
const sloganFontSize = { base: '1.7rem', md: '36px' }
const textW80 = {base: '80%', md: '100%'}
const textW90 = {base: '90%', md: '100%'}
const textP20 = {base: '0 20px', md: '0'}
const onlineBookFs = {base: '1.6rem', md: '2.7rem'}
const onlineBookP = {base: '0 0 0 15px', md: '0'}
const onlineBookDescFs = {base: '1.1rem', md: '1.4rem'}
const onlineBookDescP = {base: '0 15px', md: '0 55px', lg: '0'}
const onlineBookDescMw = {base: 'unset', lg: '670px'}
const onlineBookDescW = {base: '80%', md: '100%'}
const onlineBookMb = {base: '40px', md: '70px'}
const checkToCMb = {base: '40px', md: '80px'}
const checkToCFs = {base: '0.9rem', md: '1rem'}
const introIconFs = {base: '2rem', md: '3rem'}
const introIconLgFs = {base: '2.4rem', md: '3.2rem'}
const introHeaderFs = {base: '1.5rem', md: '1.8rem'}
const introTextFs = {base: '1rem', md: '16px'}
const startButtonsDir: any = {base: 'column', md: 'row'}
const spacerHeights = ['80px', '125px', '160px']
const spacerMts = ['0', '30px', '0']
const featuresW = ['100%', '100%', '370px']
const dividerW = ['86%', '86%', '370px']
const featuresMaxW = { base: '100%', lg: '906px' }
const callToActionMaxW = { base: '305px', sm: '400px', md: '670px' }
const secondaryHeaderMb = { base: '20px', md: '80px' }
const FeaturesMb = { base: '50px', md: '120px' }
const titleMinH = { base: '110px', md: 'none' }
const bookRowDir: any = { base: 'column-reverse', lg: 'row' }
const bookRowM: any = { base: '50px 0 40px 0', md: '50px 0 40px 50px' }
const coverImageL: any = { xl: '70px' }

const personalFeatures = ['Lifetime Online Access', 'Community Membership', 'Interactive Visalizations', 'All Future Updates']
const organizationFeatures = ['Everything in Personal', 'Better Price Per Account', 'Hassle Free Management', 'Easy Invitation']
const AlternateStartStyle = {
  bg: 'blue.600',
}
const AlternateCheckStyle = {
  bg: '#404040',
}

const Quote = styled.div`
  .blockquote-wrapper {
    display: flex;
    padding: 0 20px;
  }

  /* Blockquote main style */
  .blockquote {
    position: relative;
    max-width: 620px;
    align-self: center;
  }

  /* Blockquote header */
  .blockquote h1 {
    position: relative; /* for pseudos */
    color: #2850e0;
    font-size: 32px;
    font-weight: bold;
    line-height: 1;
    margin: 0;
    border: 2px solid #fff;
    border: solid 2px;
    border-radius:20px;
    padding: 25px;
    line-height: 1.2;
    letter-spacing: -1px;
  }

  /* Blockquote right double quotes */
  .blockquote h1:after {
      content:"";
      position: absolute;
      border: 2px solid #2850e0;
      border-radius: 0 50px 0 0;
      width: 60px;
      height: 60px;
      bottom: -60px;
      left: 50px;
      border-bottom: none;
      border-left: none;
      z-index: 3; 
  }

  .blockquote h1:before {
      content:"";
      position: absolute;
      width: 80px;
      border: 6px solid #ffffff;
      bottom: -3px;
      left: 50px;
      z-index: 2;
  }

  /* increase header size after 600px */
  @media all and (min-width: 600px) {
    .blockquote h1 {
      font-size: 32px;
      line-height: 1.2;
    }

  }

  /* Blockquote subheader */
  .blockquote h4 {
    position: relative;
    color: #000;
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.2;
    margin: 0;
    padding-top: 15px;
    z-index: 1;
    margin-left:150px;
    padding-left:12px;
  }
  
  .blockquote h4:first-letter {
    margin-left:-12px;
  }
`
const FeaturesWrapper = styled(Flex)`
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
  line-height: 26px;
  padding: 0px 10px;
  margin: 0px;
`

export const getServerSideProps = async function () {
  return {
    props: {
      indexSEO: {
        title: "Full Context Development",
        description: "The homepage of Full Context Software Development",
        openGraph: {
          url: 'https://fullcontextdevelopment.com',
          title: 'Full Context Development',
          description: 'Where you can learn the art of tech decisions',
          images: [
            {
              url: 'https://fullcontextdevelopment.com/book.png',
              width: 776,
              height: 1083,
              alt: 'The cover design for the Full Context Software Development book.',
              type: 'image/png',
            },
          ],
          site_name: 'Full Context Development',
          type: 'website'
        },
        twitter: {
          handle: '@fullctxdev',
          site: '@fullctxdev',
          cardType: 'summary_large_image',
        }
      }
    }
  }
}

export default function Index({ indexSEO }) {
  const { user } = useContext(UserContext)
  const { setBgView } = useContext(BackgroundContext)
  const { isMobile } = useContext(MobileContext)

  useEffect(() => {
    setBgView('index')
  }, [])

  return (
    <>
      <NextSeo {...indexSEO} />
      <Head>
        <meta name="robots" content="index,follow" />
        <meta name="googlebot" content="index,follow" />
        <meta name="description" content="The homepage of Full Context Software Development" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@fullctxdev" />
        <meta name="twitter:creator" content="@fullctxdev" />
        <meta property="og:title" content="Full Context Development" />
        <meta property="og:description" content="Where you can learn the art of tech decisions" />
        <meta property="og:url" content="https://www.fullcontextdevelopment.com" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://www.fullcontextdevelopment.com/book.png" />
        <meta property="og:image:alt" content="The cover design for the Full Context Software Development book." />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="776" />
        <meta property="og:image:height" content="1083" />
        <meta property="og:site_name" content="Full Context Development" />
      </Head>
      {!user.loggedIn && (
        <Flex
          h='auto'
          w='100%'
          bg='transparent'
          direction='column'
          align='center'
          fontFamily='Inter,"Trebuchet MS",Roboto,Oxygen,Ubuntu,Cantarell,Fira Sans,Droid Sans,Helvetica Neue,sans-serif'
        >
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
            {...(headingTextStyles)}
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
            {...(headingTextStyles)}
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
                <span>Learn the <span style={{color: '#2850e0'}}>art</span> of tech decisions</span>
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
              {...(featuresWrapper)}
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

          <Box
            m='0 auto 75px auto'
            w='80%'
            minW='270px'
            maxW='630px'
          >
            <Fade direction={isMobile ? 'up' : 'left'} triggerOnce delay={500}>
              <Text textAlign='center' fontFamily='Roboto, sans-serif' fontSize='22px' color='#737a86'>
                Mastering technical deicision making becomes essential as we progress in our careers because from the perspective of the businesses and the users ...
              </Text>
            </Fade>
          </Box>
          <Flex maxW='1120px' direction='column' mb='75px'>
            <Fade direction={isMobile? 'left': 'up'} triggerOnce delay={900}>
              <Flex my='10' direction='column'>
                <Quote>
                  <div className="blockquote-wrapper">
                    <div className="blockquote">
                      <h1>
                        <span style={{ color: 'rgb(15, 33, 55)' }}></span>Choosing the tools<span style={{ color: 'rgb(15, 33, 55)' }}> to
                          use and the way to use them are </span> the most impactful decisions <span style={{color:'rgb(15, 33, 55)' }}>software developers can make.</span>
                      </h1>
                      <h4>&mdash; Joe<br />The Author <Text as='em' fontFamily='Roboto, sans-serif' fontStyle='italic'>(is it even a quote if I said it myself?)</Text></h4>
                    </div>
                  </div>
                </Quote>
              </Flex>
            </Fade>
          </Flex>

          <Flex maxW='620px' direction='column' align='center'>
            <Text textAlign='center' fontSize={introIconLgFs} color='black' mb='15px'>
              <Icon as={HiOutlineUserGroup} />
            </Text>
            <Text textAlign='center' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' >
              It doesn't only apply to the people in lead positions.
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w={textW90} p={textP20} >
              From every command we type, through choosing the appropriate file name, design pattern or algorithm,
              up to the level of enterprise architecture or tech stack decisions all of our actions are choices about what to use and how to use it.
              Every developer is making tech decisions all the time.
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w={textW90} p={textP20} >
              The scale is different, the level of responsibility is different,
              the impact might be different, what stays the same are the principles that should drive our decisions.
              We can all improve the results of our work by using them.
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w={textW90} p={textP20} >
              If you have worked in the industry for a while you have surely seen or been on projects pulled back by
              an unfit technology or bad architectural decision and hopefully you also experienced how a maintainable codebase
              and the right tools for the task enable us to work productively and happily.
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w={textW90} p={textP20} >
              We learn the importance of tech decisions firsthand and it's the same with the organizations!
              Rewrites, migrations and changing work methodologies cost companies mind staggering ammounts of money each year.
            </Text>
            <Text textAlign='center' fontSize={introIconLgFs} color='black' mb='15px'>
              <Icon as={GrWorkshop} />
            </Text>
            <Text textAlign='start' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' >
              Then surely we are all well trained in the art of making tech decisions. Aren't we?
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w={textW90} p={textP20} >
              I don't have to say the answer because we all know it. Have you ever even heard about
              such a training for software engineers? I bet you didn't. This is astounding.
              In the big picture, creating software is primarily a business activity. An exploration of ways
              to create value for the company and the users. How do you make technical decisions with that in mind?
              Do you have an established system to follow? Can you find the factors that determine the fit of a given tool for that purpose?
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='35px' w={textW90} p={textP20} >
              Most importantly how do you align your choices with the expected business outcomes?
              What about the user needs, or the organizational structure?
              Do you have a way to follow up with these values over the full lifetime of a project?
            </Text>
            <Text textAlign='center' fontSize={introIconFs} color='black' mb='15px'>
              <Icon as={FaRegGrimace} />
            </Text>
            <Text textAlign='start' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' >
              Many developers feel lost when facing such questions.
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w={textW90} p={textP20} >
              It was the same with me even after I became a lead developer and it's no wonder why.
              There's no commonly accepted guideline to follow. No rules like DRY or SOLID but for tech decisions.
              All we have is the shared experience and wisdom of the developer community in the form of blog posts, conference talks, videos and mentorship.
              There's no easy to undestand but also comprehensive source when we are in need of help.
            </Text>
            <Text textAlign='center' fontSize={introIconLgFs} color='black' mb='5px'>
              <Icon as={IoMdRocket} />
            </Text>
            <Text textAlign='center' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' >
              We can do better!
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w={textW90} p={textP20} >
              I wanted to do better. That's why I decided to get to the bottom of this topic and I invite you to come along.
              To make the best decisions possible we need to understand the context of our projects.
              What are the factors that influence its financial success? What are the exact problems of our users we are trying to solve?
              What makes them satisfied? What affects the productivity of the developers?
              And most importantly how do we translate these to technical requirements?
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w={textW90} p={textP20} >
              Through this book you will learn how to systematically analyze the needs of a project and how to identify
              the necessary technical attributes to meet them. It works in the opposite direction as well, you will learn to
              examine any software technology, define its properties and tell what kind of effects it might have on a project's performance.
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w={textW90} p={textP20} >
              The material is built from the ground up. You will learn all the basics, necessary to understand what the book discusses.
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='35px' w={textW90} p={textP20} >
              What makes this different from all the other wisdom out there is its scope and depth.
              The approach of the book encapsulates the full context of software. It ventures beyond programming, crossing many professional boundaries
              to enable you to make decisions that take all significant effects into account.
            </Text>
            <Text textAlign='center' fontSize={introIconFs} color='black' mb='10px'>
              <Icon as={RiUserStarLine} />
            </Text>
            <Text textAlign='center' fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} minW='265px' >
              Better Tech Decisions = Better World
            </Text>
            <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='70px' w={textW90} p={textP20} >
              OK, this one is probably a little over-the-top marketing, but still, improving how you make tech decisions
              will immensely pay off for your career progress or IT business and benefit your users at the same time.
              It's an essential skill for every developer and a basic need for all software companies. Make sure you
              are at the top of the game!
            </Text>
          </Flex>

          <Flex direction='column' w='100%' overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#212020' mb='60px'>
            <IO>
              <RevealBox>
                <Flex w='100%' direction={bookRowDir} align='center'>
                  <Flex justify='center' align='center' m={bookRowM} direction='column' maxW='880px'>
                    <Text textAlign={isMobile ? 'start' : 'start'} fontSize={onlineBookFs} color='white' fontWeight='700' lineHeight='1.2' mb={onlineBookMb} w='100%' minW='305px' maxW={callToActionMaxW} padding={onlineBookP}>
                      With the Full Context Sofware Development <Text as='span' color='blue.500'>online book</Text> you can level up your
                      technical decision making skills and much more
                    </Text>
                    <Flex mb={checkToCMb} direction={startButtonsDir} w='100%' maxW={callToActionMaxW} justify='flex-start' align='center'>
                      <LinkButton
                        lh='40px'
                        variant='outline'
                        colorScheme='blue'
                        textAlign='center'
                        color='#fff'
                        fontWeight='500'
                        fontSize='1rem'
                        boxShadow='0px 5px 15px 0px #000'
                        bg='#3182cee0'
                        border='none'
                        w='200px'
                        minW='200px'
                        _hover={AlternateStartStyle}
                        _focus={AlternateStartStyle}
                      >
                        <Link href='/signup' as={NextLink}>START RIGHT NOW</Link>
                      </LinkButton>
                      <Text textAlign='center' fontSize='1.1rem' color='#fff' lineHeight='40px' w='100%' maxW='68px'>
                        or
                      </Text>
                      <LinkButton
                        lh='40px'
                        variant='outline'
                        colorScheme='blue'
                        textAlign='center'
                        color='#fff'
                        fontWeight='500'
                        fontSize={checkToCFs}
                        boxShadow='0px 5px 15px 0px #000'
                        w='240px'
                        minW='200px'
                        _hover={AlternateCheckStyle}
                        _focus={AlternateCheckStyle}
                      >
                        <Link href='/book' as={NextLink}>READ THE FREE CHAPTERS</Link>
                      </LinkButton>
                    </Flex>
                    <Text textAlign='start' fontSize={onlineBookDescFs} color='#fff' lineHeight='28px' mb='30px' w={onlineBookDescW} maxW={onlineBookDescMw} minW='285px' p={onlineBookDescP} >
                      The material will equip you with an invaluable mindset and practical tools to handle technical questions of any scale by teaching you:
                    </Text>
                  </Flex>
                  <Flex my='25px' justify='center' h='90%' position='relative' left={coverImageL}>
                    <Image width={445 * (isMobile ? 0.6 : 1)} height={583 * (isMobile ? 0.6 : 1)} src='/book.png' layout='intrinsic' />
                  </Flex>
                </Flex>
              </RevealBox>
            </IO>
          </Flex>
          
          <FlexGrid maxW='1100px' gap='15'>
            <IO
              direction='column'
              w={featuresW}
              justify='flex-start'
              align='center'
              m='0 15px 15px 0'
              pos='relative'
              right='-15px'
            >
              <RevealBox>
                <Flex
                  justify='flex-start'
                  align='center'
                  direction='column'
                  p='30px 0 0 0'
                  bg={isMobile ? null : '#f5f5f5'}
                  border={isMobile ? null : '1px solid #e0e0e0'}
                  borderRadius='6px'
                  minH='352px'
                >
                  <Text textAlign='center' fontSize='1.5rem' lineHeight='1.1' mb='10px' >
                    💳 + <Text as='span' fontSize='1.3rem' >👨‍💻</Text>
                  </Text>
                  <Text textAlign='center' fontSize='1.75rem' color='black' fontWeight='700' lineHeight='1.1' mb='25px' w='90%' maxW='330px'>
                    What is business value for a software engineer
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='15px' w='70%' minW='310px' >
                    How to define it for your project and what are the specific things only you can do to deliver it.
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='30px' w='70%' minW='310px' >
                    To help you improve the bottom line with your work and gain you recognition.
                  </Text>
                </Flex>
              </RevealBox>
            </IO>
            {isMobile && <Divider orientation='horizontal' borderColor='#c7c7c7' w={dividerW} />}
            <IO
              direction='column'
              w={featuresW}
              justify='flex-start'
              align='center'
              m='0 15px 15px 0'
              pos='relative'
              right='-15px'
            >
              <RevealBox>
                <Flex
                  justify='flex-start'
                  align='center'
                  direction='column'
                  p='30px 0 0 0'
                  bg={isMobile ? null : '#f5f5f5'}
                  border={isMobile ? null : '1px solid #e0e0e0'}
                  borderRadius='6px'
                  minH='352px'
                >
                  <Text textAlign='center' fontSize='1.3rem' lineHeight='1.1' mb='10px' >
                    🖥️ + 👨‍⚖️
                  </Text>
                  <Text textAlign='center' fontSize='1.75rem' color='black' fontWeight='700' lineHeight='1.1' mb='25px' w='85%'>
                    To become a technical decision maker
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='15px' w='70%' minW='310px' >
                    How to evaluate any programming related decisions like a PRO, keeping business goals and stakeholder values in mind.
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='30px' w='70%' minW='310px' >
                    So you can pursue the next steps in your career with confidence.
                  </Text>
                </Flex>
              </RevealBox>
            </IO>
            {isMobile && <Divider orientation='horizontal' borderColor='#c7c7c7' w={dividerW}/>}
            <IO
              direction='column'
              w={featuresW}
              justify='flex-start'
              align='center'
              m='0 15px 15px 0'
              pos='relative'
              right='-15px'
            >
              <RevealBox>
                <Flex
                  justify='flex-start'
                  align='center'
                  direction='column'
                  p='30px 0 0 0'
                  bg={isMobile ? null : '#f5f5f5'}
                  border={isMobile ? null : '1px solid #e0e0e0'}
                  borderRadius='6px'
                  minH='354px'
                >
                  <Text textAlign='center' fontSize='1.3rem' lineHeight='1.1' mb='10px' >
                    ⛩️ + 📊
                  </Text>
                  <Text textAlign='center' fontSize='1.75rem' color='black' fontWeight='700' lineHeight='1.1' mb='25px' w='85%'>
                    The 5 APIs to the business environment
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='15px' w='70%' minW='310px' >
                    Our gateways to influence the: Financial, User, Product, Organization and Developer aspects of the work.
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='30px' w='70%' minW='310px' >
                    So you will knowing all relevant factors in making tech decisions of any size.
                  </Text>
                </Flex>
              </RevealBox>
            </IO>
            {isMobile && <Divider orientation='horizontal' borderColor='#c7c7c7' w={dividerW}/>}
            <IO
              direction='column'
              w={featuresW}
              justify='flex-start'
              align='center'
              m='0 15px 15px 0'
              pos='relative'
              right='-15px'
            >
              <RevealBox>
                <Flex
                  justify='flex-start'
                  align='center'
                  direction='column'
                  p='30px 0 0 0'
                  bg={isMobile ? null : '#f5f5f5'}
                  border={isMobile ? null : '1px solid #e0e0e0'}
                  borderRadius='6px'
                  minH='354px'
                >
                  <Text textAlign='center' fontSize='1.3rem' lineHeight='1.1' mb='10px' >
                    ⌛ + 🛠️
                  </Text>
                  <Text textAlign='center' fontSize='1.75rem' color='black' fontWeight='700' lineHeight='1.1' mb='25px' w='95%'>
                    The timeless & technology independent
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='15px' w='70%' minW='310px' >
                    properties of any codebase, software product, system architecture and IT platform, plus their effects on the likelyhood of project success.
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='30px' w='70%' minW='310px' >
                    So you can become more productive regardless the tools you use now or in the future.
                  </Text>
                </Flex>
              </RevealBox>
            </IO>
            {isMobile && <Divider orientation='horizontal' borderColor='#c7c7c7' w={dividerW} />}
            <IO
              direction='column'
              w={featuresW}
              justify='flex-start'
              align='center'
              m='0 15px 15px 0'
              pos='relative'
              right='-15px'
            >
              <RevealBox>
                <Flex
                  justify='flex-start'
                  align='center'
                  direction='column'
                  p='30px 0 0 0'
                  bg={isMobile ? null : '#f5f5f5'}
                  border={isMobile ? null : '1px solid #e0e0e0'}
                  borderRadius='6px'
                  minH='348px'
                >
                  <Text textAlign='center' fontSize='1.3rem' lineHeight='1.1' mb='10px' >
                    🗺️ + 👨‍🔧
                  </Text>
                  <Text textAlign='center' fontSize='1.75rem' ccolor='black' fontWeight='700' lineHeight='1.1' mb='25px' w='85%'>
                    Practical ways to apply this knowledge
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='15px' w='70%' minW='310px' >
                    In the everyday programming work, high level decision making or when you need to convince a manager.
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='30px' w='70%' minW='310px' >
                    To ensure that whole projects can be executed while keeping a laser focus on the real value of our work.
                  </Text>
                </Flex>
              </RevealBox>
            </IO>
            {isMobile && <Divider orientation='horizontal' borderColor='#c7c7c7' w={dividerW}/>}
            <IO
              direction='column'
              w={featuresW}
              justify='flex-start'
              align='center'
              m='0 15px 15px 0'
              pos='relative'
              right='-15px'
            >
              <RevealBox>
                <Flex
                  justify='flex-start'
                  align='center'
                  direction='column'
                  p='30px 0 0 0'
                  bg={isMobile ? null : '#f5f5f5'}
                  border={isMobile ? null : '1px solid #e0e0e0'}
                  borderRadius='6px'
                  minH='348px'
                >
                  <Text textAlign='center' fontSize='1.8rem' lineHeight='1.1' mb='10px' >
                    📖
                  </Text>
                  <Text textAlign='center' fontSize='1.75rem' color='black' fontWeight='700' lineHeight='1.1' mb='25px' w='85%'>
                    In 150+ pages <br/> and 18 chapters
                  </Text>
                  <Text textAlign='start' fontSize='16px' color='rgb(55, 65, 81)' lineHeight='1.4' mb='30px' w='70%' minW='310px' >
                    Exploring these topics <Text as='span' fontStyle='italic'>(and more)</Text> in detail using a developer focused approach. Building up the Full Context Development system as we go,
                    laying down axioms and inventing new terms while teaching you how to master development itself.
                  </Text>
                </Flex>
              </RevealBox>
            </IO>
          </FlexGrid>
          
          <Flex direction='column' w='100%' overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#212020' pos='relative' mt='50px'>
            <Flex pos='absolute' top='0' w='0' h='0' borderLeft='12px solid transparent' borderRight='12px solid transparent' borderTop='12px solid white' />
            <Flex justify='center' align='center' m='50px 0 40px 0' direction='column'>
              <Text textAlign='center' fontSize='1rem' color='#fff' fontWeight='700' lineHeight='1.1' mb='15px'>
                Get the book
              </Text>
              <Text textAlign='center' fontSize='2rem' color='#fff' fontWeight='700' lineHeight='1.1' mb='15px'>
                Pricing
              </Text>
              <Text textAlign='center' fontSize='1.5rem' color='blue.500' fontWeight='700' lineHeight='1.1' mb='25px' w='82%' fontStyle='italic' >
                ~50% Early Access Discount until everything is ready
              </Text>
              <DragSlider>
                <Card
                  key='personal'
                  title='Personal'
                  features={personalFeatures}
                  first
                />
                <Card
                  key='team'
                  title='Team'
                  features={organizationFeatures}
                />
              </DragSlider>
            </Flex>
          </Flex>
          <Flex direction='column' w='100%' overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#fff' maxW='670px'>
            <Flex justify='center' align='center' mb='40px' direction='column'>
              <Text textAlign='center' fontSize='1.75rem' color='rgb(55, 65, 81)' fontWeight='700' lineHeight='1.1' mb='30px' w='90%' minW='260px' mt='30px'>
                About the author
              </Text>
              <Box mb='30px'>
                <Image width='190px' height='180px' priority src='/joe.jpg' alt='A Picture of Joe the author - he looks handsome and radiates of development expertiese, xD - nope'/>
              </Box>
              <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w='90%' minW='292px' p='0 20px' >
                Hi! I'm Joe, full name József Miskolczy, a former Lead Frontend Developer.
              </Text>
              <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w='90%' minW='292px' p='0 20px' >
                Since 2014, I have been delivering web based projects with various technolgies, in different roles. I loved frontend because
                of all the exciting technologies you can choose from for any given task. It was <Text as='span' fontFamily='Roboto' fontStyle='italic'>(and still is)</Text> my passion to find the best tools for the job.
              </Text>
              <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w='90%' minW='292px' p='0 20px' >
                When I first started to prepare for applying to a lead position,
                I realized there's a huge lack of available guidance for new technical leaders on how to choose the right technologies for
                given business expectations, so I decided to fill that gap.
                While on the task I also realized there's no established system in our industry to match the technical properties to their full
                range of effects on a project's success.
              </Text>
              <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w='90%' minW='292px' p='0 20px' >
                This book is the result of my work on solving these problems. I'm convinced that every developer, regardless of their level, has a lot to gain
                from it.
              </Text>
              <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w='90%' minW='292px' p='0 20px' >
                I despise dishonest marketing. So I decided to be upfront and tell you that, yes I'm not an industry veteran with decades of
                leadership experience and tons of successful projects behind my back where I used the Full Context Development approach. Everything here
                is fresh, a result of my work experience, previous exposure to this topic and more than 2 years of full time research (and work on the material).
                I read countless academic papers on the included subjects, some of the best literature of the related domains and pretty much everything else DuckDuckGo
                threw at me. I distilled all the knowledge through my lense of a developer for developers.
              </Text>
              <Text textAlign='start' fontSize={introTextFs} color='rgb(55, 65, 81)' lineHeight='28px' mb='15px' w='90%' minW='292px' p='0 20px' >
                So you should know these ideas are not battle-tested yet.
                However I'm confident enough about their relevance, value and practicality to put my name on it and bear the consequences. I created an online book
                with the express goal to be able to refine, correct or even rethink the material rapidly. I'm committed to improve it until I reach the best
                possible version of the book. Your feedback and experience could be invaluable in achieving that goal so please let me know what you think!
                I believe this approach can bring real, impactful benefits on every project
                so I hope to see you join this effort and become part of improving the sofware development industry together!
              </Text>
            </Flex>
          </Flex>
          <Flex direction='column' w='100%' overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#212020' pos='relative' color='#fff'>
            <Icon as={VscCalendar} fontSize='2.5rem' mt='60px'/>
            <Text textAlign='center' fontSize='1.75rem' fontWeight='700' mt='10px' lineHeight='1.1' w='90%' minW='260px' >
              What's coming next?
            </Text>
          </Flex>
          <Flex w='100%' bg='#212020' justify='center'>
            <Flex direction='column' justify='center' align='center' p='30px 0 15px 0' mt='10px' mb='100px' pos='relative' color='#fff' maxW='696px'>
              <Text textAlign='start' fontSize={introTextFs} lineHeight='28px' mb='30px' w='80%' minW='292px' >
                This site with all it's content is released in early access right now. It means the things are just heading towards the first stage of our plan.
                There might be some rough edges here and there, despite our best effort. Please let us know if you encounter problems.
              </Text>
              <Text
                textAlign='center'
                fontSize={introTextFs}
                lineHeight='28px'
                w='80%'
                minW='292px'
                
                fontWeight='bold'
              >
                Once the current situation is stable we will work on features like
              </Text>
              <List
                spacing={2.5}
                textAlign='start'
                m='30px 0'
                fontSize={introTextFs}
                w='auto'
              >
                <ListItem><ListIcon as={GiTechnoHeart} color='red.500' />New chapters with related topics</ListItem>
                <ListItem><ListIcon as={GiTechnoHeart} color='red.500' />More charts and diagrams</ListItem>
                <ListItem><ListIcon as={GiTechnoHeart} color='red.500' />More practical examples</ListItem>
                <ListItem><ListIcon as={GiTechnoHeart} color='red.500' />A more interactive learning experience</ListItem>
              </List>
              <Text textAlign='start' fontSize={introTextFs} lineHeight='28px' w='80%' minW='292px' >
                We would like to tune this list based on the needs of the community.
                Feel free to give suggestions, constructive criticism or simply tell us your opinion. We are listening!
                Most of the currenty planned updates will be released free of charge for the existing users.
                There's a lot more going on behind the scenes, so stay in the loop though our communities, the site and the newsletter.
              </Text>
            </Flex>
          </Flex>
          <Flex direction='column' w='100%' overflow='hidden' justify='center' align='center' p='15px 0 15px 0' bg='#fff' id='newsletter'>
            <NewsletterCard />
          </Flex>
        </Flex>
      )}
      {user.loggedIn && (
        <Flex
          h='auto'
          w='100%'
          mb='100px'
          bg='transparent'
          direction='column'
          align='center'
          fontFamily='Inter,"Trebuchet MS",Oxygen,Ubuntu,Cantarell,Fira Sans,Droid Sans,Helvetica Neue,sans-serif'
        >
          <Heading
            as='h1'
            mt={headingMts}
            color='transparent'
            textAlign='center'
            letterSpacing='1px'
            lineHeight={headingLh}
            fontSize={insideFontSizes}
            fontWeight='700'
            textDecoration='none'
            bg='linear-gradient(-70deg,#a2facf,#64acff)'
            bgClip='text'
            {...(headingTextStyles)}
          >
            Welcome inside
          </Heading>
          <Flex direction='column' w='100%' mt='50px' color='#64acff'>
            <Flex direction='row' w='100%' justify='center'>
              <Flex as='a' href='/book' justify='center' align='center' color='#64acff' border='3px solid #64acff' py='1' px='2' borderRadius='8' h='50px'>
                <Icon fontSize='2.5rem' as={HiBookOpen} mr='10px'/>
                <Text textAlign='center' fontSize='1.2rem'>
                  Go to the book ➞
                </Text>
              </Flex>
            </Flex>
            <Flex direction='row' w='100%' mt='30px' color='#7eb1ea' justify='center'>
              <Flex justify='center'><Text mt='25px'>CHECK THE LATEST FULL CONTEXT NEWS</Text></Flex>
            </Flex>
            <Flex direction='row' w='100%' mt='30px' color='#7eb1ea' justify='center'>
              <News />
            </Flex>
          </Flex>

        </Flex>
      )}
    </>
  )
}

const AlternateStyle = {
  bg: 'blue.500',
}

const Card = ({ first = false, title, features }) => {
  return (
    <Center py={6} pl={first ? '30px' : null} pr='30px'>
      <Box
        minW='290px'
        w='full'
        bg={useColorModeValue('white', 'gray.800')}
        boxShadow='2xl'
        rounded='md'
        overflow='hidden'>
        <Stack
          textAlign={'center'}
          p={6}
          color={useColorModeValue('gray.800', 'white')}
          align='center'>
          <Text
            fontSize='md'
            fontWeight={500}
            bg={useColorModeValue('blue.50', 'blue.900')}
            p={2}
            px={3}
            color='blue.500'
            rounded='full'>
            {title}
          </Text>
          {first
            ? <Stack direction='row' align='center' justify='center'>
                <Text fontSize='3xl'>$</Text>
                <Text fontSize='6xl' fontWeight='800'>
                  33
                </Text>
                <Text color='gray.500' decoration='line-through'>$65</Text>
              </Stack>
            : <Flex direction='column' align='center' justify='center'>
                <Text fontSize='4xl' fontWeight='bold' mt='5px'>15% - 30%</Text>
                <Text fontSize='lg' mb='5px'>off of the personal plan</Text>
              </Flex>
          }
        </Stack>

        <Box bg={useColorModeValue('gray.100', 'gray.900')} px={5} py={10}>
          <List spacing={3} pl={first ? null : 6}>
            {features.map((feature, i) => {
              return (
                <ListItem key={i}>
                  <ListIcon as={CheckIcon} color="blue.400" />
                  {feature}
                </ListItem>
              )
            })}
          </List>

          <LinkButton
            lh='40px'
            mt={10}
            w='full'
            bg='blue.400'
            color='white'
            rounded='xl'
            boxShadow='0 5px 20px 0px rgb(72 129 187 / 43%)'
            _hover={AlternateStyle}
            _focus={AlternateStyle}>
            <Link href={first ? '/signup?at=p' : '/signup?at=t'} as={NextLink}>{first ? 'Start Learning' : 'Create Your Team'}</Link>
          </LinkButton>
          <Text fontSize='sm' textAlign='center' color='#696969' mt='20px'>see <Text as='span' decoration='underline'><Link href='/features' as={NextLink}>Features</Link></Text> for details</Text>
        </Box>
      </Box>
    </Center>
  )
}

const Slider = styled(motion.div)`
  cursor: grab;
  display: flex;
`

const SliderWrapper = styled.div`
  overflow-x: hidden;
  pointer-events: auto;
  max-width: 100vw;
`

const DragSlider = ({
  children
}) => {
  const ref: Ref<HTMLDivElement> = useRef(null)
  const x = useMotionValue(0)

  const [sliderWidth, setSliderWidth] = useState(0)
  const [sliderChildrenWidth, setSliderChildrenWidth] = useState(0)
  const [sliderConstraints, setSliderConstraints] = useState(0)

  useEffect(() => {
    const calcSliderChildrenWidth = () => {
      setSliderChildrenWidth(
        Array.from(ref.current.childNodes).reduce(
          (acc: number, node: HTMLElement) => acc + node.clientWidth,
          0
        )
      )
    }

    const calcSliderWidth = () => {
      setSliderWidth(ref.current.clientWidth)
    }
    
    const calcSliderConstraints = () => {
      setSliderConstraints(sliderChildrenWidth - sliderWidth)
    }

    calcSliderChildrenWidth()
    calcSliderWidth()
    calcSliderConstraints()

    window.addEventListener('resize', calcSliderChildrenWidth)
    window.addEventListener('resize', calcSliderWidth)
    window.addEventListener('resize', calcSliderConstraints)

    return () => {
      window.removeEventListener('resize', calcSliderChildrenWidth)
      window.removeEventListener('resize', calcSliderWidth)
      window.removeEventListener('resize', calcSliderConstraints)
    }
  }, [ref, sliderChildrenWidth, sliderWidth])

  const SliderWrap = useCallback(({ children }) => {
    return (
      <SliderWrapper>
        <Slider
          ref={ref}
          drag='x'
          initial={{ x: 0 }}
          style={{ x }}
          dragConstraints={{
            left: -sliderConstraints,
            right: 0
          }}
          dragTransition={{ bounceStiffness: 200, bounceDamping: 20, power: 1 }}
        >
          {children}
        </Slider>
      </SliderWrapper>
    )
  }, [children, sliderConstraints])

  return <SliderWrap>{children}</SliderWrap>
}
