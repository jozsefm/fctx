import { Text } from '@chakra-ui/react'
import styled from '@emotion/styled'

const textW80 = {base: '80%', md: '100%'}
const textW90 = {base: '90%', md: '100%'}
const textP20 = {base: '0 20px', md: '0'}
const postHeadingFs = {base: '1.5rem', md: '1.8rem'}
const paragraphFs = { base: '0.9rem', md: '16px' }
const paragraphLh = { base: '24px', md: '28px' }

// for some freakin' reason the normal, generated emotion css class randomly doesn't appear on some of these paragraps
// whatever I do, even though it's the exact same component as the others. This is workaround to apply the margin  
const FixCssBug = styled.section`
  display: flex;
  justify-content: center;
`

export const Paragraph = ({children}) => {
  return (
    <FixCssBug>
      <Text textAlign='start' fontSize={paragraphFs} color='rgb(55, 65, 81)' lineHeight={paragraphLh} mb='35px' w={textW90} p={textP20}>{children}</Text>
    </FixCssBug>
  )
}

export const PostHeading = ({children}) => {
  return (
    <Text textAlign='start' fontSize={postHeadingFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={textW80} as='h2'>
      {children}
    </Text>
  )
}