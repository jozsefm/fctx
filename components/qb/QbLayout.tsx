import { Flex, Heading, Icon, Image, Text } from '@chakra-ui/react'
import { BackgroundContext } from 'contexts/BackgroundProvider'
import { useContext, useEffect } from 'react'
import { IoMdEye } from 'react-icons/io'

const metaPublishJustify = { base: 'center' }
const metaOtherJustify = { base: 'center' }
const metaWrapJustify = { base: 'center', md: 'space-between' }
const metaWrapMb = { base: '20px', md: '50px' }
const metaRowDir: any = { base: 'column'}
const metaOtherMt: any = { base: '5px', md: '40px' }

const marginTops = ['104px !important', '104px !important', '140px !important', '140px !important']

const contentMaxW: any = {
  base: '100%',
  md: '720px'
}

export const QbLayout = ({ title, publishDate, updateDate = null, children, views = null }) => {
  const { setBgView } = useContext(BackgroundContext)

  useEffect(() => {
    setBgView('blogPost')
    
    return () => {
      setBgView('generic')
    }
  }, []) 

  return (
    <>
      <Flex
        h='auto'
        mt={marginTops}
        w='100%'
        direction='column'
        align='center'
        fontFamily="Inter, sans-serif"
        fontWeight='400'
        color='rgb(55, 65, 81)'
      >
        <Flex
          maxW='720px'
          w='100%'
          justify={metaWrapJustify}
          mb={metaWrapMb}
          direction={metaRowDir}
        >
          <Heading textAlign='center'>{title}</Heading>
          <Flex
            w='100%'
            justify={metaOtherJustify}
            color='gray'
            align='center'
            fontSize='.75rem'
            mt={metaOtherMt}
          >
            {updateDate ? <>
              <Text mr='5px'>Last updated:</Text>
              <Text mr='10px'>{updateDate.toLocaleDateString()}</Text>
              {views ? <>
                <Text mr='10px'>—</Text>
                <Text lineHeight='0.5rem' mr='3px'><Icon fontSize='1.2rem' opacity='0.7' as={IoMdEye} /></Text>
                <Text mr='5px'>Views:</Text>
                <Text>{views}k</Text>
              </> : null}
            </> : null}
          </Flex>
          <Flex
            w='100%'
            justify={metaPublishJustify}
            color='gray'
            align='center'
            fontSize='.9rem'
          >
            <Text mr='5px'>Published on:</Text>
            <Text mr='10px'>{publishDate.toLocaleDateString()}</Text>
            <Text mr='5px'>by:</Text>
            <Image
              borderRadius='full'
              boxSize='40px'
              src='/img/joe2.jpg'
              alt={`Avatar of Joe`}
              mr='5px'
            />
            <Text>Joe</Text>
          </Flex>
        </Flex>
        <Flex maxW={contentMaxW} direction='column' align='flex-start'>
          {children}
        </Flex>
      </Flex>
    </>
  )
}