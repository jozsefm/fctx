import { Text, Box} from '@chakra-ui/react'
import styled from '@emotion/styled'

const textW80 = {base: '80%', md: '100%'}
const starterTextW = {base: '80%', sm: '100%'}
const textW90 = {base: '90%', md: '100%'}
const textP20 = {base: '0 20px', md: '0'}
const postHeadingFs = {base: '1.5rem', md: '1.8rem'}
const paragraphFs = { base: '0.9rem', md: '16px' }
const paragraphLh = { base: '22px',  md: '26px' }

// for some freakin' reason the normal, generated emotion css class randomly doesn't appear on some of these paragraps
// whatever I do, even though it's the exact same component as the others. This is workaround to apply the margin  
const FixCssBug: any = styled.section`
  display: ${({display} : any) => {
    return display ? display : 'flex' 
  }};
  justify-content: center;
`

export const Paragraph = ({children, display = null, postStarter}: {children: any, display?: any, postStarter?: boolean}) => {
  return (
    <FixCssBug display={display}>
      <Text textAlign='start' fontSize={paragraphFs} color='rgb(55, 65, 81)' lineHeight={paragraphLh} mb='35px' w={postStarter ? starterTextW : textW90} p={textP20}>{children}</Text>
    </FixCssBug>
  )
}

export const PostHeading = ({children, as = 'h2', display = null, id = null, postStarter}: {children: any, as?: any, display?: any, id?: any, postStarter?: boolean}) => {
  return (
    <Text textAlign='start' fontSize={postHeadingFs} color='black' fontWeight='700' lineHeight='1.05' mb='15px' w={postStarter ? starterTextW : textW80} as={as} display={display}>
      {id ? <Box id={id} position='relative' top='-90px'/> : null}
      {children}
    </Text>
  )
}