import {
  Box, Heading, LinkBox,
  LinkOverlay, Text
} from '@chakra-ui/react'
import styled from '@emotion/styled'

const StyledBox = styled(Box)`
  &:first-of-type {
    margin-top: 0;
  }
  &:last-of-type {
    margin-bottom: 100px;
  }
`

const qbJustify = {
  base: 'center',
  lg: 'flex-start'
}

const qbAlign = {
  base: 'center',
  lg: 'flex-start'
}

const qbMt = { base: '3', sm: '0' }

const linkHoverStyle = { textDecoration: 'none' }

export const QuickBit = ({ description, title, link, date }) => {
  return (
    <>
      <LinkBox 
        display='flex'
        flexDirection='column'
        justifyContent={qbJustify}
        alignItems={qbAlign}
        marginTop={qbMt}
        maxWidth='350px'
        boxShadow='lg'
        padding='3'
        borderRadius='md'
        border='1px solid #e9e9e9'
        borderLeftColor='#5686ff'
        borderLeftWidth='5px'
      >
        <Heading marginBottom='1' lineHeight='1.2' size='md' textAlign='start'>
          <LinkOverlay textDecoration='none' _hover={linkHoverStyle} href={link} color='black'>
            {title}
          </LinkOverlay>
        </Heading>
        <Text
          as='p'
          marginTop='2'
          marginBottom='2'
          color='black'
          fontSize='md'
          lineHeight='1.33'
        >
          {description}
        </Text>
        <Text fontStyle='italic' textAlign='end' w='100%' fontSize='sm' color='black'>
          On: {date.toLocaleDateString()}
        </Text>
      </LinkBox >
    </>
  )
}