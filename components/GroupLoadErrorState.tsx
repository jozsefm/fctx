import {
  Button,
  Text,
  Flex,
  Icon,
  Link,
} from '@chakra-ui/react'
import NextLink from 'next/link'
import { LinkHoverStyle } from 'elements/Link'
import { IoSadOutline } from 'react-icons/io5'
import { VscRefresh } from 'react-icons/vsc'

export const GroupLoadErrorState = ({ onRetry, groupType }) => {
  return (
    <Flex maxW='800px' mt='100px' flexDirection='column' alignItems='center'>
      <Icon as={IoSadOutline} h='4rem' w='4rem' />
      <Text fontSize='2.6rem' textAlign='center'>We are extremly sorry but due to some technical problems we couldn't load your {groupType}'s data.</Text>
      <Text mt='30px' fontSize='1.5rem' color='gray'>
        Please try again and if the problem persists <Text color='#5a6faf' as='span' _hover={LinkHoverStyle}>
          <Link href='/support' as={NextLink}>contact support</Link>
        </Text>.
      </Text>
      <Button leftIcon={<VscRefresh fontSize='1.5rem' />} variant="outline" size='md' mt='30px' onClick={onRetry}>
        Refresh
      </Button>
    </Flex>
  )
}