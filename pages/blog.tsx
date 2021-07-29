import {
  Heading,
  Container,
} from '@chakra-ui/react'
import { BlogPost } from 'components/blog/BlogPost'
import Head from 'components/Head'

const TAGS = {
  launch: ['Announcement', 'Book'],
  why: ['Full Context Development', 'Software Engineering', 'Introduction']
}

const DATES = {
  launch: new Date('2021-09-01T00:01:01Z'),
  why: new Date('2021-09-01T00:01:01Z'),
}

const mainP = { base: 6, md: 12}
const titleMt = { base: '-25px', md: '0'}
const titleMb = { base: '25px', md: '50px'}

const ArticleList = () => {
  return (
    <Container maxW={'7xl'} p={mainP}>
      <Head title='Blog • Full Context Development' />
      <Heading as='h1' mb={titleMb} mt={titleMt}>Full Context Development Blog</Heading>
      <BlogPost
        attribution={<>
          Photo by <a target='_blank' href="https://unsplash.com/@spacex?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">SpaceX</a> on <a target='_blank' href="https://unsplash.com/s/photos/rocket?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Unsplash</a>
        </>}
        title='Launching The Book'
        description="After more than 1.5 years in the making, the Full Context Development Online Book is ready to take
        developers to the next level! Read more to learn about the road behind us, where we are today and what's ahead."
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
        description="The perspective of developers is often focused on the technical details.
          When we are told to care about the company, the users and focus on delivering value many of us feel lost.
          What does value even mean? How can I help a company or users?
          You might think there's no way a developer can find the answers to these questions.
          It's time to change that!"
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