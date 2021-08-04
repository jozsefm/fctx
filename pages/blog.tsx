import {
  Heading,
  Container,
} from '@chakra-ui/react'
import { BlogPost } from 'components/blog/BlogPost'
import Head from 'components/Head'
import { POST_DATES, POST_TAGS, IMG_DATA } from 'constants/blogPosts'
import { BackgroundContext } from 'contexts/BackgroundProvider'
import { useContext, useEffect } from 'react'
import fs from 'fs'
import { join } from 'path'

const mainP = { base: 6, md: 12}
const titleMb = { base: '25px', md: '40px'}

const ArticleList = ({ encodedSvgs }) => {
  const { setBgView } = useContext(BackgroundContext)

  useEffect(() => {
    setBgView('blog')
  }, [])

  return (
    <Container maxW={'7xl'} p={mainP}>
      <Head title='Blog • Full Context Development' />
      <Heading as='h1' mb={titleMb}>Full Context Development Blog</Heading>
      <BlogPost
        attribution={<>
          Photo by <a target='_blank' href="https://unsplash.com/@spacex?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">SpaceX</a> on <a target='_blank' href="https://unsplash.com/s/photos/rocket?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Unsplash</a>
        </>}
        title='Launching The Book'
        description="After more than 1.5 years in the making, the Full Context Development Online Book is ready to take
        developers to the next level! Read more to learn about the road behind us, where we are today and what's ahead."
        link='/blog/launching-the-book'
        tags={POST_TAGS.launch}
        imageSrc={IMG_DATA.launch.src}
        imageAlt={IMG_DATA.launch.alt}
        svg={encodedSvgs.launching}
        authorSvg={encodedSvgs.author}
        date={POST_DATES.launch.published}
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
        link='/blog/why-full-context-development'
        tags={POST_TAGS.why}
        imageSrc={IMG_DATA.why.src}
        imageAlt={IMG_DATA.why.alt}
        svg={encodedSvgs.why}
        authorSvg={encodedSvgs.author}
        date={POST_DATES.why.published}
      />
    </Container>
  )
}

export default ArticleList

export async function getStaticProps() {
  const svgFolder = join(process.cwd(), '/preview/blog')
  const encodedSvgs = {}
  try {
    const files = fs.readdirSync(svgFolder)
    files.forEach(file => {
      const fileContents = fs.readFileSync(join(svgFolder, file), { encoding:'utf8' })
      const buffer = Buffer.from(fileContents, 'utf-8')
      encodedSvgs[file.replace('.svg', '')] = buffer.toString('base64')
    })
    const authorContent = fs.readFileSync(join(process.cwd(), '/preview/joe3.svg'), { encoding: 'utf8' })
    const buffer = Buffer.from(authorContent, 'utf-8')
    encodedSvgs['author'] = buffer.toString('base64')
  } catch (err) {
      console.log(err)
  }

  return {
    props: {
      encodedSvgs
    },
  }
}