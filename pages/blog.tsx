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
import { getBase64Svg } from 'lib/server/getBase64Svg'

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
        title='Solo launching an online product as a Frontend developer - Part 1'
        description="Now nearly 2 years in the making, the Full Context Development Online Book is available in early access!
        I share my experience about creating an online product from scratch by myself.
        It's packed with the lessons learned I wish I had known before starting."
        link='/blog/solo-launching-online-product'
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
        title='What is Full Context Development and why do we need it?'
        description="
          Have you ever wondered how to choose a tech stack that matches with some project requirement?
          Did you feel lost when told to focus on delivering value for the users or to care more about the success of the company?
          Have you asked yourself: What does value even mean? How can I help a company or users?
          You might think there's no (easy) way for a developer to find the answers to these questions.
          It's time to change that!"
        link='/blog/what-is-full-context-development'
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
    encodedSvgs['author'] = getBase64Svg('/preview/joe2.svg')
  } catch (err) {
      console.error(err)
  }

  return {
    props: {
      encodedSvgs
    },
  }
}