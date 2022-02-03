import { useCallback, useState } from 'react'
import { Flex, Text } from '@chakra-ui/react'
import { NextSeo } from 'next-seo'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { CustomLink } from 'components/CustomLink'

const ReactViewer = dynamic(
  () => import('react-viewer'),
  { ssr: false }
)

const titleM = { base: '60px auto 40px auto', md: '80px auto 40px auto' }
const sloganFontSize = { base: '1.2rem', md: '1.5rem' }
const textW80 = {base: '80%', md: '100%'}
const textP20 = {base: '0 20px', md: '0'}
const introHeaderFs = {base: '1.5rem', md: '2.5rem'}
const introTextFs = { base: '1.1rem', md: '16px' }
const marginTops = ['74px !important', '74px !important', '100px !important', '91px !important']

const roadmapSEO = {
  title: "Code To Money Roadmap • Full Context Development",
  description: "The map of the code to money road showing how to find the technical impact points at each stage of the sofware development lifecycle to improve revenue",
  canonical: 'https://www.fullcontextdevelopment.com/roadmap',
  openGraph: {
    url: 'https://www.fullcontextdevelopment.com/roadmap',
    title: 'Code To Money Roadmap - The visual guide to writing code with financial results in mind',
    description: 'Learn how to find the technical impact points at each stage of the sofware development lifecycle to improve revenue',
  }
}

const imgGridDir: any = {
  base: 'column',
  md: 'row'
}
const secondImgMl: any = {
  base: '0',
  md: '100px'
}
const layoutAlign: any = {
  base: 'center',
  md: 'flex-start'
}
const textAlign: any = {
  base: 'center',
  md: 'start'
}
const layout1ColM: any = {
  base: '0 100px 0 0',
  md: '0 0 0 100px'
}
const layout2ColM: any = {
  base: '0',
  md: '80px 0 0 0'
}

export default function Roadmap() {
  const [viewer1Open, setViewer1Open] = useState(false)
  const [viewer2Open, setViewer2Open] = useState(false)
  const [viewer3Open, setViewer3Open] = useState(false)
  const [viewer4Open, setViewer4Open] = useState(false)

  const openViewer1 = useCallback(() => {
    setViewer1Open(true)
  }, [])

  const closeViewer1 = useCallback(() => {
    setViewer1Open(false)
  }, [])

  const openViewer2 = useCallback(() => {
    setViewer2Open(true)
  }, [])

  const closeViewer2 = useCallback(() => {
    setViewer2Open(false)
  }, [])

  const openViewer3 = useCallback(() => {
    setViewer3Open(true)
  }, [])

  const closeViewer3 = useCallback(() => {
    setViewer3Open(false)
  }, [])

  const openViewer4 = useCallback(() => {
    setViewer4Open(true)
  }, [])

  const closeViewer4 = useCallback(() => {
    setViewer4Open(false)
  }, [])

  return (
    <>
      <NextSeo {...roadmapSEO} />
      <Flex
        h='auto'
        w='100%'
        direction={imgGridDir}
        align={layoutAlign}
        fontFamily='Inter,"Trebuchet MS",Oxygen,Ubuntu,Cantarell,Fira Sans,Droid Sans,Helvetica Neue,sans-serif'
        mt={marginTops}
        mb='100px'
      >
        {/* <Image layout='fill' src='/road-2.svg'/> */}
        <Flex maxW='520px' direction='column' align='center' m={layout1ColM}>
          <Text
            textAlign={textAlign}
            fontSize={sloganFontSize}
            color='black'
            lineHeight='1.2'
            m={titleM}
            w='100%'
            minW='270px'
            textTransform='uppercase'
            letterSpacing='0.08rem'
            textShadow='0px 0px 6px #00000038'
          >
            Code to Money Roadmap
          </Text>
          <Text textAlign={textAlign} fontSize={introHeaderFs} color='black' fontWeight='700' lineHeight='1.05' mb='30px' w={textW80} minW='265px' >
            The visual guide to writing code with financial results in mind
          </Text>
          <Text textAlign={textAlign} fontSize={introTextFs} fontWeight='bold' color='rgb(55, 65, 81)' lineHeight='22px' w={textW80} p={textP20} mb='20px' >
            You can learn how software makes money in general and also in detail, following the 10 relevant steps of the development lifecycle
            while identifying every technical factor that affects the generated revenue and costs.
            Each stage is explained in plain words but there's a practical check list of the engineering concerns and a developer focused summary as well.
          </Text>
          <Text textAlign={textAlign} fontSize={'0.8rem'} color='rgb(55, 65, 81)' lineHeight='18px' w={textW80} p={textP20} >
            There are instructions available at the bottom of each image about the elements of the roadmap and how to use it as a whole.
            Because of the huge file sizes it can be slow to handle them in the browsers, consider downloading in that case.
            (Available after opening the images in the viewer)
          </Text>
        </Flex>
        <Flex direction={imgGridDir} maxW='1200px' wrap='wrap' m={layout2ColM}>
          <Flex direction={imgGridDir} w='100%' justify='center' mb='80px'> 
            <Flex as='button' onClick={openViewer1} direction='column' align='center'>
              <Text><Text as='span' fontWeight='bold'>Desktop Layout</Text> - high quality</Text>
              <Text fontSize='0.9rem' mb='15px'>File size: 10.6M</Text>
              <Image width='250px' height='245px' src='/roadmap/desktop/preview.png'/>
            </Flex>
            <Flex as='button' onClick={openViewer2} ml={secondImgMl} direction='column' align='center'>
              <Text><Text as='span' fontWeight='bold'>Desktop Layout</Text> - lower quality</Text>
              <Text fontSize='0.9rem' mb='15px'>File size: 3.45M</Text>
              <Image width='250px' height='245px' src='/roadmap/desktop/preview.png'/>
            </Flex>
          </Flex>  
          <Flex direction={imgGridDir} w='100%' justify='center'> 
            <Flex minW='250px' justify='center' as='button' onClick={openViewer3} direction='column' align='center'>
              <Text><Text as='span' fontWeight='bold'>Mobile Layout</Text> - high quality</Text>
              <Text fontSize='0.9rem' mb='15px'>File size: 12.1M</Text>
              <Image width='125px' height='250px' src='/roadmap/mobile/preview.png'/>
            </Flex>
            <Flex minW='250px' justify='center' as='button' onClick={openViewer4} ml={secondImgMl} direction='column' align='center'>
              <Text><Text as='span' fontWeight='bold'>Mobile Layout</Text> - lower quality</Text>
              <Text fontSize='0.9rem' mb='15px'>File size: 2.78M</Text>
              <Image width='125px' height='250px' src='/roadmap/mobile/preview.png'/>
            </Flex>
          </Flex>  
        </Flex>
        <ReactViewer
          visible={viewer1Open}
          onClose={closeViewer1}
          images={[{ src: '/roadmap/desktop/code-to-money-roadmap-v.0.0.1.png', downloadUrl: '/roadmap/desktop/code-to-money-roadmap-v.0.0.1.png' }]}
          noNavbar
          changeable={false}
          zoomSpeed={0.7}
          defaultScale={1.25}
          loop={false}
          showTotal={false}
          downloadable
          rotatable={false}
          scalable={false}
        />
        <ReactViewer
          visible={viewer2Open}
          onClose={closeViewer2}
          images={[{ src: '/roadmap/desktop/code-to-money-roadmap-v.0.0.1-lq.png', downloadUrl: '/roadmap/mobile/code-to-money-roadmap-v.0.0.1-lq.png' }]}
          noNavbar
          changeable={false}
          zoomSpeed={0.7}
          defaultScale={1.25}
          loop={false}
          showTotal={false}
          downloadable
          rotatable={false}
          scalable={false}
        />
        <ReactViewer
          visible={viewer3Open}
          onClose={closeViewer3}
          images={[{ src: '/roadmap/mobile/code-to-money-roadmap-v.0.0.1-mobile.png', downloadUrl: '/roadmap/mobile/code-to-money-roadmap-v.0.0.1-mobile.png' }]}
          noNavbar
          changeable={false}
          zoomSpeed={0.7}
          defaultScale={1.25}
          loop={false}
          showTotal={false}
          downloadable
          rotatable={false}
          scalable={false}
        />
        <ReactViewer
          visible={viewer4Open}
          onClose={closeViewer4}
          images={[{ src: '/roadmap/mobile/code-to-money-roadmap-v.0.0.1-mobile-lq.png', downloadUrl: '/roadmap/desktop/code-to-money-roadmap-v.0.0.1-mobile-lq.png' }]}
          noNavbar
          changeable={false}
          zoomSpeed={0.7}
          defaultScale={1.25}
          loop={false}
          showTotal={false}
          downloadable
          rotatable={false}
          scalable={false}
        />
      </Flex>
    </>
  )
}