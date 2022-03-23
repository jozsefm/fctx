import {
  Heading,
  Container,
} from '@chakra-ui/react'
import { BlogPost } from 'components/blog/BlogPost'
import { POST_DATES, POST_TAGS, IMG_DATA, POST_VIEWS } from 'constants/blogPosts'
import { BackgroundContext } from 'contexts/BackgroundProvider'
import { useContext, useEffect } from 'react'
import fs from 'fs'
import { join } from 'path'
import { getBase64Svg } from 'lib/server/getBase64Svg'
import { NextSeo } from 'next-seo'

const mainP = { base: 6, md: 12}
const titleMb = { base: '25px', md: '40px' }

const blogSEO = {
  title: "Blog • Full Context Development",
  description: "The best source of ideas about software development using a full context perspective",
  canonical: 'https://www.fullcontextdevelopment.com/blog',
  openGraph: {
    url: 'https://www.fullcontextdevelopment.com/blog',
    title: 'Full Context Development Blog',
    description: 'The original source of Full Context Development ideas',
    site_name: 'Full Context Development Blog'
  }
}

const marginTops = ['64px !important', '64px !important', '100px !important', '91px !important']

const ArticleList = ({ encodedSvgs }) => {
  const { setBgView } = useContext(BackgroundContext)

  useEffect(() => {
    setBgView('blog')
  }, [])

  return (
    <Container maxW={'7xl'} p={mainP} minH='100vh' mt={marginTops}>
      <NextSeo {...blogSEO} />
      <Heading as='h1' mb={titleMb}>Full Context Development Blog</Heading>
      {/* <BlogPost
        attribution={null}
        title='Remix vs Next - Who Is The King Of React Frameworks?'
        description="
          The only Remix vs Next article you ever needed. Let see how does the battle for the throne of React metaframeworks
          plays out from a Full Context perspective? Will Remix defeat the current champion?
          "
        link='/blog/remix-vs-next-full-context-comparison'
        tags={POST_TAGS.next}
        imageSrc={IMG_DATA.remixVsNext.preview.src}
        imageAlt={IMG_DATA.remixVsNext.preview.alt}
        svg={encodedSvgs.remixReview}
        authorSvg={encodedSvgs.author}
        date={POST_DATES.remixVsNext.published}
        views={POST_VIEWS.remixVsNext}
      />
      <BlogPost
        attribution={null}
        title='Next.js - Full Context Review'
        description="
          The highly requested review of Next.js, the currently reigning king of React metaframeworks. Let's see
          why is it the rightful holder if this title and find out when and why you might actually not want to use it.
          "
        link='/blog/next-full-context-review'
        tags={POST_TAGS.next}
        imageSrc={IMG_DATA.next.preview.src}
        imageAlt={IMG_DATA.next.preview.alt}
        svg={encodedSvgs.remixReview}
        authorSvg={encodedSvgs.author}
        date={POST_DATES.next.published}
        views={POST_VIEWS.next}
      /> */}
      <BlogPost
        attribution={null}
        title="Full Context Analysis Of Josh W. Comeau's React Project Structure"
        description="
          Many of you know Josh, he is famous for his CSS-for-JS-devs course and React educational background.
          Here I take a quick look at his latest blog post to analyse how his advice performs from a Full Context perspective
          and to teach some valuable lessons about the relationships between coding decisions and real world outcomes.
          "
        link='/blog/is-it-really-delightful-full-context-analysis'
        tags={POST_TAGS.delightful}
        imageSrc={IMG_DATA.delightful.preview.src}
        imageAlt={IMG_DATA.delightful.preview.alt}
        imgBorder='3px solid #24799e'
        svg={encodedSvgs.delightfulPreview}
        authorSvg={encodedSvgs.author}
        date={POST_DATES.delightful.published}
        views={POST_VIEWS.delightful}
      />
      <BlogPost
        attribution={<>
          <a target='_blank' href="https://remix.run/">The Remix logo and all associated rights are owned by the folks at remix.run</a>
        </>}
        title='Remix - Full Context Review'
        description="
          In early 2022, Remix is the hot, new React meta-framework everyone seems to be excited about.
          It's created by reputable developers, evangelized by famous open-source engineers and challenges
          the established players on the field. The full context review will show you how Remix can affect your project's
          financial performance through it's technical properties and help you to evaluate if adopting it is the right choice.
          "
        link='/blog/remix-full-context-review'
        tags={POST_TAGS.remix}
        imageSrc={IMG_DATA.remix.preview.src}
        imageAlt={IMG_DATA.remix.preview.alt}
        svg={encodedSvgs.remixReview}
        authorSvg={encodedSvgs.author}
        date={POST_DATES.remix.published}
        views={POST_VIEWS.remix}
      />
      {/* <BlogPost
        attribution={<>
          Photo by <a target='_blank' href="https://unsplash.com/@pakata?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Pakata Goh</a> on <a target='_blank' href="https://unsplash.com/?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Unsplash</a>
  
        </>}
        title='You are not paid to write code'
        description="
          What's the ultimate task of a software engineer? Our contracts are usually about programming and
          shipping software, but is that really it? Code is not poetry. The end users don't pay to read it.
          Software is more than a set of requirements. We can deliver everything that's asked and still ruin a project.
          Then how can we know we are really doing what we are supposed to do?
          "
        link='/blog/you-are-not-paid-to-write-code'
        tags={POST_TAGS.notCode}
        imageSrc={IMG_DATA.notCode.src}
        imageAlt={IMG_DATA.notCode.alt}
        svg={encodedSvgs.notCode}
        authorSvg={encodedSvgs.author}
        date={POST_DATES.notCode.published}
      /> */}
      {/* <BlogPost
        attribution={<>
          Photo by <a target='_blank' href="https://unsplash.com/@ikukevk?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Kevin Ku</a> on <a target='_blank' href="https://unsplash.com/?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Unsplash</a>
        </>}
        title='What is Full Context Development and why do you need it?'
        description="
          Nowadays it's harder than ever to make optimal tech decisions. We are constantly bombarded with newer
          and newer tools, be it programming languages, frameworks or libraries. Most of
          them are pushed with hype so finding their real benefits in your situation is challenging.
          That's why we need an easy to follow system to analyze the real impact of programming tools.
          Enter Full Context Software Development."
        link='/blog/what-is-full-context-development'
        tags={POST_TAGS.why}
        imageSrc={IMG_DATA.why.src}
        imageAlt={IMG_DATA.why.alt}
        svg={encodedSvgs.why}
        authorSvg={encodedSvgs.author}
        date={POST_DATES.why.published}
      /> */}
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
        views={POST_VIEWS.launch}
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