import {
  Heading,
  Container,
} from '@chakra-ui/react'
import { BlogPost } from 'components/blog/BlogPost'

const launchTags = ['Announcement', 'Site']

const ArticleList = () => {
  return (
    <Container maxW={'7xl'} p='12'>
      <Heading as='h1' mb='50px'>Latest Full Context Development Posts & Announcements</Heading>
      <BlogPost
        attribution={<>
          Photo by <a target='_blank' href="https://unsplash.com/@spacex?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">SpaceX</a> on <a target='_blank' href="https://unsplash.com/s/photos/rocket?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Unsplash</a>
        </>}
        title='Launching Full Context Development'
        description='After more than 1.5 years in the making, the Full Context Development Online Book is ready to take
        developers to the next level! Read more to learn about the current status and our future plans.'
        link='/blog/launching-full-context-development'
        tags={launchTags}
        imageSrc='/blog/launching.jpg'
        imageAlt='rocket epicly launching into the night sky'
      />
    </Container>
  )
}

export default ArticleList