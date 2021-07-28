import {
  Heading,
  Container,
} from '@chakra-ui/react'
import { BlogPost } from 'components/blog/BlogPost'

const TAGS = {
  launch: ['Announcement', 'Book'],
  why: ['Full Context Development', 'Software Engineering']
}

const DATES = {
  launch: new Date('2021-09-01T00:01:01Z'),
  why: new Date('2021-09-01T00:01:01Z'),
}

const ArticleList = () => {
  return (
    <Container maxW={'7xl'} p='12'>
      <Heading as='h1' mb='50px'>Latest Full Context Development Posts & Announcements</Heading>
      <BlogPost
        attribution={<>
          Photo by <a target='_blank' href="https://unsplash.com/@spacex?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">SpaceX</a> on <a target='_blank' href="https://unsplash.com/s/photos/rocket?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Unsplash</a>
        </>}
        title='Launching The Book'
        description='After more than 1.5 years in the making, the Full Context Development Online Book is ready to take
        developers to the next level! Read more to learn about the current status and our future plans.'
        link='/blog/launching-the-book'
        tags={TAGS.launch}
        imageSrc='/blog/launching.jpg'
        imageAlt='rocket epicly launching into the night sky'
        date={DATES.launch}
      />
      <BlogPost
        attribution={<>
          Photo by <a target='_blank' href="https://unsplash.com/@ikukevk?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Kevin Ku</a> on <a target='_blank' href="https://unsplash.com/?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Unsplash</a>
  
        </>}
        title='Why Do We Need Full Context Development?'
        description="The perspective of a typical developer is focused on the technical details but 
          we are often told to care about the company and the users, to focus on delivering value. What does that even mean?
          It can seem like nobody knows that exactly. It's time to change that!"
        link='/blog/why-do-we-need-full-context-development'
        tags={TAGS.why}
        imageSrc='/blog/why.jpg'
        imageAlt='the stratospheric overview of a beautiful landscape'
        date={DATES.why}
      />
    </Container>
  )
}

export default ArticleList