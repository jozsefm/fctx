import { Text } from '@chakra-ui/react'

export const ChapterSub = ({ children }) => {
  return (
    <Text h='24px' px='5px' pos='relative' top='7px' color='#fff' fontSize='1rem' fontWeight='bold' bg='#3182cecf'>{children}</Text>
  )
}