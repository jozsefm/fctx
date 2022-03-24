import { useContext, useEffect, useState } from 'react'
import { Flex, Heading, Text, Box, SkeletonText } from '@chakra-ui/react'
import styled from '@emotion/styled'
import { UserContext } from 'contexts/UserProvider'
import { BackgroundContext } from 'contexts/BackgroundProvider'
import { Fade } from 'react-awesome-reveal'
import { NextSeo } from 'next-seo'
import TopBackground from 'components/TopBackground'
import { useRouter } from 'next/router'
import dynamic from 'next/dynamic'
import { bluText, carouselText, secondaryHeaderMb, sloganFontSize } from 'constants/styles/indexStyles'
import { darkTextColor } from 'constants/styles/commonStyles'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Navigation } from 'swiper'
import 'swiper/css'
import 'swiper/css/bundle'
import 'swiper/css/navigation'

const fontSizes = ['2.7rem', '2.9rem', '65px', '80px']
const secondaryHeaderFs = { base: '16px', md: '19px' }
const headingLh = ['2.8rem', '3.1rem', '68px', '83px']
const earlyAccessFs = { base: '16px' }
const earlyAccessLh = { base: '18px' }
const earlyAccessMt = { base: '20px', lg: '25px' }
const headingMts = {base: null, lg: '25px'}
const spacerHeights = ['80px', '125px', '110px']
const spacerMts = ['0', '30px', '0']
const featuresMaxW = { base: '100%', lg: '906px' }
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
  color: const(--color);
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

const iconSX = {
  '.transition': {
    width: '100%',
    marginBottom: '15px'
  }
}

const indexSEO = {
  title: "Full Context Development - The Next Level of Programming",
  description: `Learn to write code that makes money. A practical guide to hack profits as a sofware engineer.
  For those who want to lead successful projects or put real-world achievement on their CVs.`,
  canonical: 'https://www.fullcontextdevelopment.com',
  openGraph: {
    url: 'https://www.fullcontextdevelopment.com',
    title: 'Full Context Development - The Next Level of Programming',
    description: "Learn to write code that makes money - the software engineer's guide to hack profits.",
  },
}

const marginTop = ['87px !important', '87px !important', '100px !important', '91px !important']

const mobileDisplay = { base: 'flex', md: 'none' }
const desktopDisplay = { base: 'none', md: 'flex' }

const subHeadText = `I will show you the way to see further than code`
const iconOneText = `Optimize the tech stack`
const iconTwoText = `Unlock your product sense`
const iconThreeText = `Represent engineering`

const SliderText = ({ children }) => (
  <Text
    as='h2'
    textAlign='center'
    fontSize={sloganFontSize}
    fontWeight='700'
    color='white'
    lineHeight='1.2'
    letterSpacing='-1px'
    mb='30px'
    mx='50px'
  >
    {children}
  </Text>
)

const swiperModules = [Autoplay, Navigation]

export default function Index() {
  const [ Skills, setBelowFold2 ] = useState(null)
  const [ Benefits, setBelowFold4 ] = useState(null)
  const [ Pricing, setBelowFold5 ] = useState(null)
  const [ About, setBelowFold6 ] = useState(null)
  const [ prodSenseDelay, setProdSenseDelay ] = useState(2100)
  const { user } = useContext(UserContext)
  const { setBgView } = useContext(BackgroundContext)
  const router = useRouter()

  useEffect(() => {
    setBgView('index')
    if (user.loggedIn) {
      router.push('/home')
    } else if (!Skills || !Benefits || !Pricing || !About) {
      const myElement = document.getElementById('prod-sense')
      const bounding = myElement.getBoundingClientRect()
      const myElementHeight = myElement.offsetHeight
      const myElementWidth = myElement.offsetWidth

      if (!(bounding.top >= -myElementHeight 
        && bounding.left >= -myElementWidth
        && bounding.right <= (window.innerWidth || document.documentElement.clientWidth) + myElementWidth
        && bounding.bottom <= (window.innerHeight || document.documentElement.clientHeight) + myElementHeight)) {
          setProdSenseDelay(null) // not in viewport
      }
      

      const Component2 = dynamic(
        () => import('../components/indexParts/Skills'),
        { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
            <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
          </Flex>,
          ssr: false
        },
      )
      setBelowFold2(() => <Component2 />)

      const Component4 = dynamic(
        () => import('../components/indexParts/Benefits'),
        { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
            <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
          </Flex>,
          ssr: false
        },
      )
      setBelowFold4(() => <Component4 />)

      const Component5 = dynamic(
        () => import('../components/indexParts/Pricing'),
        { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
            <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
          </Flex>,
          ssr: false
        },
      )
      setBelowFold5(() => <Component5 />)

      const Component6 = dynamic(
        () => import('../components/indexParts/About'),
        { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
            <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
          </Flex>,
          ssr: false
        },
      )
      setBelowFold6(() => <Component6 />)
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
        <Text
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
        </Text>
        <Flex h={spacerHeights} mt={spacerMts} justify='center' align='flex-start' zIndex='1'></Flex>
        <Box
          m='0 auto 80px auto'
          w='80%'
          minW='270px'
        >
          <Flex w='100%' display={desktopDisplay} align='center' justify='center' direction='column'>
            <Text
              fontSize={secondaryHeaderFs}
              fontWeight='700'
              lineHeight='24px'
              letterSpacing='-0.2px'
              mb='100px'
              color={darkTextColor}
              textTransform='uppercase'
              textAlign='center'
              maxW='800px'
              px='18px'
              as='h2'
            >
              I teach developers essential skills to boost their programming career that you won't find covered elsewhere. You will learn to:
            </Text>
            <Fade direction='left' delay={100} triggerOnce>
              <Flex maxW='700px' mb='10px' pos='relative'>
                <Flex pos='absolute' w='795px' h='194px' bg='linear-gradient(-70deg,#a2facf,#64acff)' top='-50px' left='-46px' borderRadius='3xl' transform='skew(333deg, 178deg)' boxShadow='8px 7px 25px #00000033'/>
                <Swiper
                  navigation={true}
                  modules={swiperModules}
                  grabCursor={true}
                  autoplay={{
                    delay: 3500,
                    disableOnInteraction: true,
                  }}
                >
                  <SwiperSlide>
                    <SliderText>
                     <><span style={carouselText}>Think</span> like an <span style={carouselText}>enterprise architect</span> starting from today</>
                    </SliderText>
                  </SwiperSlide>
                  <SwiperSlide>
                    <SliderText>
                     <><span style={carouselText}>Evaluate technologies</span> like a <span style={carouselText}>CTO</span> regardless your experience</>
                    </SliderText>
                  </SwiperSlide>
                  <SwiperSlide>
                    <SliderText>
                     <><span style={carouselText}>Sell your ideas</span> like a <span style={carouselText}>Consultant</span> whenever needed</>
                    </SliderText>
                  </SwiperSlide>
                  <SwiperSlide>
                    <SliderText>
                     <><span style={carouselText}>Design software</span> like a <span style={carouselText}>Tech Lead</span> of a Fortune 1000 company</>
                    </SliderText>
                  </SwiperSlide>
                </Swiper>
              </Flex>
            </Fade>
          </Flex>
          <Flex w='100%' display={mobileDisplay} align='center' justify='center'>
            <Fade direction='up' delay={100} triggerOnce>
              <Text
                as='h2'
                mb='25px'
                textAlign='center'
                fontSize={sloganFontSize}
                fontWeight='700'
                color={darkTextColor}
                lineHeight='1.2'
                letterSpacing='-1px'
                overflow='hidden'
              >
                Learn to <span style={bluText}>think</span> like an <span style={bluText}>enterprise architect</span> starting from today
              </Text>
            </Fade>
          </Flex>
        </Box>
        <Flex w='100%' display={desktopDisplay} align='center' justify='center'>
          <Fade direction='left' delay={800} triggerOnce>
            <Text
              fontSize={secondaryHeaderFs}
              fontWeight='700'
              lineHeight='24px'
              mb={secondaryHeaderMb}
              color={darkTextColor}
              textTransform='uppercase'
              textAlign='center'
              maxW='600px'
              px='18px'
              as='h2'
            >
              {subHeadText}
            </Text>
          </Fade>
        </Flex>
        <Flex w='100%' display={mobileDisplay} align='center' justify='center'>
          <Fade direction='up' delay={800} triggerOnce>
            <Text
              fontSize={secondaryHeaderFs}
              fontWeight='700'
              lineHeight='24px'
              letterSpacing='-0.2px'
              mb={secondaryHeaderMb}
              color={darkTextColor}
              textTransform='uppercase'
              textAlign='center'
              maxW='500px'
              px='18px'
              as='h2'
            >
              {subHeadText}
            </Text>
          </Fade>
        </Flex>
        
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
            <Flex className='animation-content' display={desktopDisplay}>
              <Fade direction='up' triggerOnce duration={400} delay={1700}>
                <div>
                  <FirstCol>
                    <ColUpper>
                      <Box bg='#e4ffee' borderRadius='40px'>
                        <IconImage alt="The outline of a stylized stack" src={'/img/stack.svg'} />
                      </Box>
                    </ColUpper>
                    <ColLower>
                      <ColLowerHeader>{iconOneText}</ColLowerHeader>
                      <ColLowerText>Learn to identify the tools and techniques that will generate the highest profit on your project</ColLowerText>
                    </ColLower>
                  </FirstCol>
                </div>
              </Fade>
            </Flex>
            <Flex className='animation-content' display={mobileDisplay} sx={iconSX}>
              <Fade className='transition' direction='left' triggerOnce duration={400} delay={1700}>
                <div>
                  <FirstCol>
                    <ColUpper>
                      <Box bg='#e4ffee' borderRadius='40px'>
                        <IconImage alt="The outline of a stylized stack" src={'/img/stack.svg'} />
                      </Box>
                    </ColUpper>
                    <ColLower>
                      <ColLowerHeader>{iconOneText}</ColLowerHeader>
                      <ColLowerText>Learn to identify the tools and techniques that will generate the highest profit on your project</ColLowerText>
                    </ColLower>
                  </FirstCol>
                </div>
              </Fade>
            </Flex>

            <Flex className='animation-content' display={desktopDisplay}>
              <Fade direction='up' triggerOnce duration={400} delay={1700}>
                <div>
                  <SecondCol>
                    <ColUpper>
                      <Box bg='#ffecef' borderRadius='40px'>
                        <IconImage alt="A standard package box with a badge on it" src={'/img/product.svg'}/>
                      </Box>
                    </ColUpper>
                    <ColLower>
                      <ColLowerHeader>{iconTwoText}</ColLowerHeader>
                      <ColLowerText>Master how to choose the technical properties of code and software to optimize customer satisfaction</ColLowerText>
                    </ColLower>
                  </SecondCol>
                </div>
              </Fade>
            </Flex>
            <Flex id='prod-sense' className='animation-content' display={mobileDisplay} sx={iconSX}>
              <Fade className='transition' direction='left' triggerOnce duration={400} delay={prodSenseDelay}>
                <div>
                  <SecondCol>
                    <ColUpper>
                      <Box bg='#ffecef' borderRadius='40px'>
                        <IconImage alt="A standard package box with a badge on it" src={'/img/product.svg'}/>
                      </Box>
                    </ColUpper>
                    <ColLower>
                      <ColLowerHeader>{iconTwoText}</ColLowerHeader>
                      <ColLowerText>Master how to choose the technical properties of code and software to optimize customer satisfaction</ColLowerText>
                    </ColLower>
                  </SecondCol>
                </div>
              </Fade>
            </Flex>
            
            <Flex className='animation-content' display={desktopDisplay}>
              <Fade direction='up' triggerOnce duration={400} delay={1700}>
                <div>
                  <ThirdCol>
                    <ColUpper>
                      <Box bg='#ecf2ff' borderRadius='40px'>
                        <IconImage alt="A group of technical people and a handshake" src={'/img/represent.svg'}/>
                      </Box>
                    </ColUpper>
                    <ColLower>
                      <ColLowerHeader>{iconThreeText}</ColLowerHeader>
                      <ColLowerText>Learn to speak the language of the business so you can pave the way for the ideal technical changes</ColLowerText>
                    </ColLower>
                  </ThirdCol>
                </div>
              </Fade>
            </Flex>
            <Flex className='animation-content' display={mobileDisplay} sx={iconSX}>
              <Fade className='transition' direction='left' triggerOnce duration={400} delay={null}>
                <div>
                  <ThirdCol>
                    <ColUpper>
                      <Box bg='#ecf2ff' borderRadius='40px'>
                        <IconImage alt="A group of technical people and a handshake" src={'/img/represent.svg'}/>
                      </Box>
                    </ColUpper>
                    <ColLower>
                      <ColLowerHeader>{iconThreeText}</ColLowerHeader>
                      <ColLowerText>Learn to speak the language of the business so you can pave the way for the ideal technical changes</ColLowerText>
                    </ColLower>
                  </ThirdCol>
                </div>
              </Fade>
            </Flex>            
          </FeaturesWrapper>
        </Flex>
        {Skills}
        {Benefits}
        {Pricing}
        {About}
      </PageWrapper>
    </>
  )
}