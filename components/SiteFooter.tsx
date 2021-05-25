import { Flex, Icon, Text } from '@chakra-ui/react'
import { footerHeight, footerTop } from 'constants/footer'
import { BiSupport } from 'react-icons/bi'
import { FaReddit } from 'react-icons/fa'
import { IoLogoReddit, IoLogoTwitter, IoLogoYoutube } from 'react-icons/io'

const wrapperDirection = ['column', 'column', 'row'] as any
const footerSectionWidth = ['100%', '100%', '33.3333%']

export const SiteFooter = () => {
  return <Flex
    w='100vw'
    h={footerHeight}
    position='fixed'
    zIndex='-1'
    background='linear-gradient(0deg,#d9d9d9ed,#bdbdbda1)'
    top={footerTop}
    justifyContent='center'
    alignItems='center'
  >
    <Flex flexDirection={wrapperDirection} w='100%' h='100%'>
      <Flex w={footerSectionWidth} h='100%' flexDir='column' justifyContent='center' alignItems='center' color='#515151'>
        <Text>© 2021 - All Rights Reserved</Text>
        <Text>József Miskolczy</Text>
      </Flex>
      <Flex w={footerSectionWidth} h='100%' flexDir='column' justifyContent='space-between' color='#515151'>
        <Flex w='100%' flexDir='column' justifyContent='center' alignItems='center' mt='40px' fontSize='0.8rem'>
          <Text fontSize='1.25rem'>Find us on</Text>
          <Flex w='100%' flexDir='row' justifyContent='center' mt='12px' fontSize='0.8rem'>
            <Text fontSize='1.25rem'>YouTube</Text>
            <Icon as={IoLogoYoutube} fontSize='1.75rem' mr='15px' ml='5px' pos='relative' top='3px'/>
            <Text fontSize='1.25rem'>Twitter</Text>
            <Icon as={IoLogoTwitter} fontSize='1.75rem' mr='15px' ml='5px' pos='relative' top='3px'/>
            <Text fontSize='1.25rem'>Reddit</Text>
            <Icon as={FaReddit} fontSize='1.75rem' ml='5px' pos='relative' top='3px'/>
          </Flex>
        </Flex>
        <Flex w='100%' flexDir='row' justifyContent='center' mb='12px' fontSize='0.8rem'>
          <Text>Terms of Use</Text>
          <Text p='0 10px'>|</Text>
          <Text>Privacy Policy</Text>
          <Text p='0 10px'>|</Text>
          <Text>GDPR</Text>
          <Text p='0 10px'>|</Text>
          <Text>Sitemap</Text>
          <Text p='0 10px'>|</Text>
          <Text>Copyright</Text>
        </Flex>
      </Flex>
      <Flex w={footerSectionWidth} h='100%' flexDir='row' justifyContent='center' alignItems='center' color='#515151'>
        <Icon as={BiSupport} fontSize='1.75rem' mr='5px'/><Text>CONTACT SUPPORT</Text>
      </Flex>
    </Flex>
  </Flex>
}