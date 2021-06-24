import { Flex, Icon, Text } from '@chakra-ui/react'
import { footerHeight, footerTop } from 'constants/footer'
import { MobileContext } from 'contexts/MobileProvider'
import { useContext } from 'react'
import { BiSupport } from 'react-icons/bi'
import { FaReddit } from 'react-icons/fa'
import { IoLogoTwitter, IoLogoYoutube } from 'react-icons/io'

const wrapperDirection = ['column', 'column', 'row'] as any
const footerSectionsHeight = ['100%', '100%', footerHeight[2], footerHeight[3]]
const footerSectionWidth1 = ['100%', '100%', '25%', '30%']
const footerSectionWidth2 = ['100%', '100%', '50%', '40%']
const footerSectionWidth3 = ['100%', '100%', '25%', '30%']
const midTopMarginTs = ['15px', '15px', '30px']
const midMarginTs = ['20px', '20px', '25px']
const midMarginBs = ['15px', '15px', null]
const linksP = ['0 20px', null]

export const SiteFooter = () => {
  const { isMobile } = useContext(MobileContext)

  return <Flex
    w='100vw'
    h={footerHeight}
    position={isMobile ? 'relative' : 'fixed'}
    zIndex='-1'
    background='linear-gradient(0deg,#ffffff,#e6e6e6)'
    top={footerTop}
    bottom='0'
    justifyContent='center'
    alignItems='center'
    fontFamily='Rubik, Helvetica Neue, Helvetica, Arial, sans-serif;'
  >
    <Flex flexDirection={wrapperDirection} w='100%' h='100%'>
      <Flex w={footerSectionWidth1} h={footerSectionsHeight} flexDir='column' justifyContent='center' alignItems='center' color='#515151' textAlign='center'>
        <Text>© 2021 - All Rights Reserved</Text>
        <Text>József Miskolczy</Text>
      </Flex>
      <Flex w={footerSectionWidth2} h={footerSectionsHeight} flexDir='column' justifyContent='space-between' color='#515151'>
        <Flex w='100%' flexDir='column' justifyContent='center' alignItems='center' mt={midTopMarginTs} fontSize='0.8rem'>
          <Text fontSize='1.25rem'>Find us on</Text>
          <Flex w='100%' flexDir='row' justifyContent='center' mt={midMarginTs} mb={midMarginBs} fontSize='0.8rem'>
            <Text fontSize='1.25rem'>YouTube</Text>
            <Icon as={IoLogoYoutube} color='#FF0000' fontSize='1.75rem' mr='15px' ml='5px' pos='relative' top='3px' filter='saturate(70%)'/>
            <Text fontSize='1.25rem'>Twitter</Text>
            <Icon as={IoLogoTwitter} color='rgb(29, 161, 242)' fontSize='1.75rem' mr='15px' ml='5px' pos='relative' top='3px' filter='saturate(70%)'/>
            <Text fontSize='1.25rem'>Reddit</Text>
            <Icon as={FaReddit} color='#FF4500' fontSize='1.75rem' ml='5px' pos='relative' top='3px' filter='saturate(70%)'/>
          </Flex>
        </Flex>
        <Flex w='100%' flexDir='row' justifyContent='center' mb='12px' fontSize='0.8rem' p={linksP} textAlign='center'>
          <Text>Terms of Use</Text>
          <Text p='0 10px'>|</Text>
          <Text>Privacy Policy</Text>
          <Text p='0 10px'>|</Text>
          <Text>GDPR</Text>
          <Text p='0 10px'>|</Text>
          <Text>Sitemap</Text>
          <Text p='0 10px'>|</Text>
          <Text>Attributions</Text>
        </Flex>
      </Flex>
      <Flex w={footerSectionWidth3} h={footerSectionsHeight} flexDir='row' justifyContent='center' alignItems='center' color='#515151'>
        <Icon as={BiSupport} fontSize='1.75rem' mr='5px'/><Text>CONTACT SUPPORT</Text>
      </Flex>
    </Flex>
  </Flex>
}