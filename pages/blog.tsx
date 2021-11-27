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
import { NextSeo } from 'next-seo'

const mainP = { base: 6, md: 12}
const titleMb = { base: '25px', md: '40px' }

const blogSEO = {
  title: "Full Context Development Blog",
  description: "The best source of ideas about software development with a full context perspective",
  openGraph: {
    url: 'https://fullcontextdevelopment.com/blog',
    title: 'The Original Source of Software Development Ideas With a Full Context Perspective - Full Context Development Blog',
    description: 'The blog of the author of Full Context Software Development',
    site_name: 'Full Context Development Blog',
    type: 'website'
  },
  twitter: {
    handle: '@fullctxdev',
    site: '@fullctxdev',
    cardType: 'summary_large_image',
  }
}

const ArticleList = ({ encodedSvgs }) => {
  const { setBgView } = useContext(BackgroundContext)

  useEffect(() => {
    setBgView('blog')
  }, [])

  return (
    <Container maxW={'7xl'} p={mainP}>
      <Head title='Blog • Full Context Development' />
      <NextSeo {...blogSEO} />
      <Heading as='h1' mb={titleMb}>Full Context Development Blog</Heading>
      <BlogPost
        attribution={<>
          Photo by <a target='_blank' href="https://unsplash.com/@spacex?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">SpaceX</a> on <a target='_blank' href="https://unsplash.com/s/photos/rocket?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Unsplash</a>
        </>}
        title='Solo launching an online product as a Frontend developer - Part 1'
        description="After nearly 2 years in the making, the Full Context Development Online Book is available in early access!
        I share my experience about creating an online product from scratch by myself.
        The series will be packed with the lessons learned I wish I had known before starting."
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
        title='What is Full Context Development and why do you need it?'
        description="
          It's a new term for a (not really) new perspective on software development. Many of us have used it already,
          but nobody named and defined it yet. It's also an ambitious attempt to improve the way software engineers work
          across the industry. And much more! Read about the details and how it can benefit you in the article."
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