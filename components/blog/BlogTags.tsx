import {
  Tag,
} from '@chakra-ui/react'
import { FlexGrid } from 'components/FlexGrid'

interface IBlogTags {
  tags: Array<string>
}

export const BlogTags: React.FC<IBlogTags> = (props) => {
  return (
    <FlexGrid maxW='90%' gap='10' justify='flex-start'>
      {props.tags.map((tag) => {
        return (
          <Tag size={'md'} variant='solid' colorScheme='blue' key={tag}>
            {tag}
          </Tag>
        )
      })}
    </FlexGrid>
  )
}