import { chakra, Flex, Text, Button, Icon, Collapse } from '@chakra-ui/react'
import { useCallback, useContext } from 'react'
import { CustomLink } from './CustomLink'
import { ANNOUNCEMENT_HEIGHT } from 'constants/generic'
import { noBg } from 'elements/Button'
import { AiOutlineClose } from 'react-icons/ai'
import { AnnouncementContext } from 'contexts/AnnouncementProvider'
import { storeAnnouncementDismissal } from 'lib/client/localStorage'

const CollapseWrapper = chakra(Collapse, {
  baseStyle: {
    width: '100%',
    position: 'absolute',
  }
})

export function Announcement() {
  const { announcementVisible, setAnnouncementVisible } = useContext(AnnouncementContext)
  const onClose = useCallback(() => {
    setAnnouncementVisible(false)
    storeAnnouncementDismissal('1')
  }, [])

  return (
    <CollapseWrapper in={announcementVisible} animateOpacity className='comment-collapse' >
      <Flex
        direction='row'
        align='center'
        justify='center'
        pos='relative'
        zIndex='101'
        bg='blue.500'
        w='100%'
        h={ANNOUNCEMENT_HEIGHT}
        >
        <Flex
          direction='row'
          align='center'
          justify='center'
          zIndex='101'
          pos='relative'
          fontSize='.9rem'
          color='#f0f0f0'
          borderRadius='md'
          p='5px ​10px 0px 10p'
          w='100%'
          >
          <Text w='100%' textAlign='center'>🚀 We are launching in <Text as='span' ml='3px' fontWeight='bold'>Early Access</Text>.
            Check <CustomLink to='/features/#early-access' target='_blank' mx='3px' highlight='#fff'>Features</CustomLink> to learn more.
          </Text>
          <Button
            variant='ghost'
            _hover={noBg}
            _active={noBg}
            borderRadius='50%'
            bg='#e7f0f3'
            w='22px'
            minW='none'
            h='22px'
            p='0'
            ml='5px'
            pos='relative'
            right='10px'
            onClick={onClose}
          >
            <Icon color='#000' as={AiOutlineClose} />
          </Button>
        </Flex>
      </Flex>
    </CollapseWrapper>
  )
}