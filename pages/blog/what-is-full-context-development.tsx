import { Container, OrderedList, ListItem } from '@chakra-ui/react'
import { IMG_DATA, POST_DATES, POST_TAGS } from 'constants/blogPosts'
import { CustomLink } from 'components/CustomLink'
import { PostLayout } from 'components/blog/PostLayout'
import { Paragraph, PostHeading } from 'components/blog/PostElements'
import { NextSeo } from 'next-seo'

import { getBase64Svg } from 'lib/server/getBase64Svg'

const postSEO = {
  title: "What is Full Context Development and why do you need it? • Blog • Full Context Development",
  description: "A short summary of the main ideas that define the Full Context Development method alongside all the benefits it provides.",
  canonical: 'https://www.fullcontextdevelopment.com/blog/what-is-full-context-development',
  openGraph: {
    url: 'https://www.fullcontextdevelopment.com/blog/what-is-full-context-development',
    title: 'What is Full Context Development and why do you need it?',
    description: 'A short summary of the main ideas that define the Full Context Development method alongside all the benefits it provides.',
    site_name: 'Full Context Development Blog',
    type: 'article'
  },
  twitter: {
    handle: '@fullctxdev',
    site: '@fullctxdev',
    cardType: 'summary_large_image',
  }
}

export default function Post({ svg }) {
  return (
    <PostLayout
      title='What is Full Context Development and why do you need it?'
      tags={POST_TAGS.why}
      svg={svg}
      imgAlt={IMG_DATA.why.alt}
      imgSrc={IMG_DATA.why.src}
      publishDate={POST_DATES.why.published}
      emphasis
    >
      <NextSeo {...postSEO} />
      <>
        <PostHeading>
          It's a mentality and a way of working
        </PostHeading>
        <Paragraph>
          Full Context Development is a set of principles about the role of software developers that the best of us
          have always lived by, but we never gave it a name and definition before. It's also a set of practices that translate the principles
          into everyday application. It has 3 "axioms" at its heart:
          <Container>
            <OrderedList pl='10px' ml='10px' mt='10px' spacing={2}>
              <ListItem>
                Software is a solution to human problems. A developer's task is to solve those problems through code.
              </ListItem>
              <ListItem>
                Developers should have ownership of the full impact of their work.
              </ListItem>
              <ListItem>
                Software and Code are different views of the same thing, with distinct concerns and interests. It's our job to care about both.
              </ListItem>
            </OrderedList>
          </Container>
        </Paragraph>
        <PostHeading>
          It's an attempt to improve the industry
        </PostHeading>
        <Paragraph>
          I will generalize here, so I acknowledge there are (many) exceptions, that might include you. That's fine. My goal is to paint the big picture,
          and I believe the following points apply in general. (If you disagree, let me know in the comments.)
          Most developers go to their first job with either computer science focused studies behind their back or with typical bootcamp/self-taught
          knowledge that's purely about how to build things. Of course, by that time, many of us have developed side projects or even full sized applications.
          What we didn't do is (obviously) fine-tuning software products to achieve better financial results. Nor did we try to improve large-scale organizational
          processes for better efficiency and effectiveness. (eg.: software development) We also didn't care a bit about how to do these.
          Full Context Development is an acknowledgement of the reality that nonetheless
          our ultimate task will be to write software that sells and to do it in a way that optimizes the operation of the company as much as possible
          all the while taking care of our own needs and fulfillment. I guess you haven't been taught how to do that right?
        </Paragraph>
        <PostHeading>
          It's technical and developer focused
        </PostHeading>
        <Paragraph>
          The practices of Full Context Development are all about making tech decisions because choosing the tools to use and the way to use them
          are the most impactful decisions software developers can make. Its goal is to show the connections between our actions and
          their effects on the customer's experience, the performance of the organization and through these the financial performance of the product.
          It's core belief is that by connecting developers to the final results of their work, they get more motivated, empowered and invested in
          creating great products, not simply great code.
        </Paragraph>
        <PostHeading>
          It's already widely used
        </PostHeading>
        <Paragraph>
          Not by the developers, but by the people we work for. On the highest level, software is an exploration of ways to create value for
          the users and the businesses. In that sense nobody is paying for the code we write, they pay for the outcomes it produces. That's
          what matters for the 'business people' and they are desperately trying to discover the connections Full Context Development describes.
          The only issue is that they are not equipped with the technical knowledge necessary to find them. The results? At best, missed opportunities.
          At worst, failing projects and lost investments. None of them are good.
        </Paragraph>
        <PostHeading>
          It's a bridge
        </PostHeading>
        <Paragraph>
          It fills the gap between tech and business. It might also fill the one between a senior and a lead position. It benefits everyone.
          The company gets software which sells better. The users get software that solves their problems more effectively.
          The developers get confidence in their decisions and recognition for the success of the product. At least that's the idea.
          Life is never that simple, but the Full Context Development system has the potential to deliver these, if used properly.
          It helps to get our real tasks done.
        </Paragraph>
        <PostHeading>
          How does it work?
        </PostHeading>
        <Paragraph>
          The backbone of this system is twofold: First is a way to identify every aspect of the: business model, user base, organization and project
          that should influence tech decisions. The second is a method to evaluate the impact of any technology related change over the 4 main areas that drive business value.
          Namely: Customer Experience, Productivity, Utilization and Business Opportunities. Their potential financial effects are defined in the system
          so you can use these to reach the outcomes of any tech choice.
          The only real task is to find the affected quality attributes of 3 things: code, software and processes. Their influence over the other
          elements of the Full Context are documented an can be traced back all the way to the final measures: R.I.P. CAR. Which is an acronym for:
          Revenue - Increase, Protect. Costs - Avoid, Reduce. The Full Context definition of business value.
        </Paragraph>
        <PostHeading>
          Are you interested in learning more?
        </PostHeading>
        <Paragraph>
          For more in-depth introduction check out the <CustomLink to='/'>landing page</CustomLink> or the <CustomLink to='/book/intro'>Intro chapter</CustomLink>.
          The book <CustomLink to='/book'>overview</CustomLink> describes the entire system,
          just as the first 2 <CustomLink to='/book/chapter-1'>free chapters</CustomLink>. For the complete experience, you can already <CustomLink to='/signup'>sign up</CustomLink>.
          And there's an interactive <CustomLink to='/explorer'>graph</CustomLink> that shows some of the basic elements and connections of the Full Context.
        </Paragraph>
      </>
    </PostLayout>
  )
}

export async function getStaticProps() {
  const svg = getBase64Svg('/preview/blog/why.svg')

  return {
    props: {
      svg
    },
  }
}