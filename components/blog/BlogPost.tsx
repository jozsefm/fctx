import {
  Box,
  Heading,
  Link,
  Image,
  Text,
  useColorModeValue,
} from '@chakra-ui/react'
import { BlogTags } from 'components/blog/BlogTags'
import { BlogAuthor } from 'components/blog/BlogAuthor'

export const BlogPost = ({attribution, description, imageAlt, imageSrc, tags, title, link}) => {
  return (
    <Box
        marginTop={{ base: '1', sm: '5' }}
        display='flex'
        flexDirection={{ base: 'column', sm: 'row' }}
        justifyContent='space-between'>
        <Box
          display='flex'
          flex='1'
          marginRight='3'
          position='relative'
          alignItems='center'>
          <Box
            width={{ base: '100%', sm: '85%' }}
            zIndex='2'
            marginLeft={{ base: '0', sm: '5%' }}
            marginTop='5%'>
            <Link textDecoration='none' _hover={{ textDecoration: 'none' }} href={link}>
              <Image
                borderRadius='lg'
                src={imageSrc}
                alt={imageAlt}
                objectFit='contain'
              />
              <Text color='gray.400' mt='5px' fontSize='0.9rem' textAlign='center'>
                {attribution}
              </Text>
            </Link>
          </Box>
          <Box zIndex='1' width='100%' position='absolute' height='100%'>
            <Box
              bgGradient={useColorModeValue(
                'radial(blue.600 1px, transparent 1px)',
                'radial(blue.300 1px, transparent 1px)'
              )}
              backgroundSize='20px 20px'
              opacity='0.4'
              height='100%'
            />
          </Box>
        </Box>
        <Box
          display='flex'
          flex='1'
          flexDirection='column'
          justifyContent='center'
          marginTop={{ base: '3', sm: '0' }}>
          <BlogTags tags={tags} />
          <Heading marginTop='1'>
            <Link textDecoration='none' _hover={{ textDecoration: 'none' }} href={link}>
              {title}
            </Link>
          </Heading>
          <Text
            as='p'
            marginTop='2'
            color={useColorModeValue('gray.700', 'gray.200')}
            fontSize='lg'>
            {description}
          </Text>
          <BlogAuthor name='Joe' date={new Date('2021-04-06T19:01:27Z')} />
        </Box>
      </Box>
  )
}