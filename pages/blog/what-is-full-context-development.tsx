import { Container, OrderedList, ListItem } from '@chakra-ui/react'
import { IMG_DATA, POST_DATES, POST_TAGS } from 'constants/blogPosts'
import { CustomLink } from 'components/CustomLink'
import { PostLayout } from 'components/blog/PostLayout'
import { Paragraph, PostHeading } from 'components/blog/PostElements'
import { NextSeo } from 'next-seo'

export const getServerSideProps = async function () {
  return { props: {} }
}

const postSEO = {
  title: "What is Full Context Development and why do you need it? • Blog • Full Context Development",
  description: "The main ideas that define the Full Context Development method and all the benefits it provides.",
  canonical: 'https://www.fullcontextdevelopment.com/blog/what-is-full-context-development',
  openGraph: {
    url: 'https://www.fullcontextdevelopment.com/blog/what-is-full-context-development',
    title: 'What is Full Context Development and why do you need it?',
    description: 'The main ideas that define the Full Context Development method and all the benefits it provides.',
    site_name: 'Full Context Development Blog',
    type: 'article'
  }
}

export default function Post() {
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

const svg = "PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMDAgMjI1Ij48ZGVmcy8+PHBhdGggZmlsbD0iIzJhMzk1MCIgZD0iTTAgMGgzMDB2MjI1SDB6Ii8+PGcgZmlsbC1vcGFjaXR5PSIuNSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLjYgLjYpIHNjYWxlKDEuMTcxODgpIj48Y2lyY2xlIHI9IjEiIGZpbGw9IiNlN2ZmZmYiIHRyYW5zZm9ybT0ibWF0cml4KC0xNC4zMjM2OCAxNy42MjUyOSAtMTMuNjYwMjkgLTExLjEwMTQxIDEyMi41IDM4LjkpIi8+PHBhdGggZmlsbD0iIzcxYWQ4YiIgZD0iTTEyMiA4Mmg2MHY2MGgtNjB6Ii8+PGVsbGlwc2UgY3g9IjEyMiIgY3k9IjE4NCIgcng9IjI1NSIgcnk9IjkiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTQ0IDRoOTB2NWgtOTB6Ii8+PGVsbGlwc2UgY3g9IjIzMiIgY3k9IjcyIiBmaWxsPSIjMWIxYTA3IiByeD0iNDAiIHJ5PSI2NSIvPjxlbGxpcHNlIGN4PSIxNyIgY3k9IjU1IiBmaWxsPSIjMTUyMDE5IiByeD0iNjciIHJ5PSI4MiIvPjxlbGxpcHNlIGN4PSI5OCIgY3k9IjE0MCIgZmlsbD0iI2QzZDdkNCIgcng9IjIxNyIgcnk9IjMiLz48ZWxsaXBzZSBjeD0iMTY5IiBjeT0iNTQiIGZpbGw9IiM1ZGEyOTUiIHJ4PSIxMCIgcnk9IjUwIi8+PGVsbGlwc2UgY3g9IjgzIiBjeT0iMTY2IiBmaWxsPSIjN2E4YjdhIiByeD0iMTk0IiByeT0iNiIvPjxwYXRoIGZpbGw9IiM3OWZmZmYiIGQ9Ik0xMjMgMTExaDMxdjExaC0zMXoiLz48cGF0aCBmaWxsPSIjZDNmZWZmIiBkPSJNMTA2IDMyaDI0djI1aC0yNHoiLz48cGF0aCBkPSJNMjA5IDE0N2g0N3YxNmgtNDd6Ii8+PGVsbGlwc2UgY3g9IjIwMSIgY3k9IjExMSIgZmlsbD0iI2NhY2JjMCIgcng9IjU3IiByeT0iMiIvPjxwYXRoIGQ9Ik0wIDE0N2g0M3YxN0gweiIvPjxwYXRoIGZpbGw9IiMyOTlhYmIiIGQ9Ik05Mi44IDEyNy45bDMuOC00NSAxNy4yLTYuOC0zMy43IDEuNnoiLz48cGF0aCBmaWxsPSIjMTQxODA2IiBkPSJNMTAwIDE2NWwtNDUtMjYgMTIyIDEzeiIvPjxwYXRoIGZpbGw9IiM1ODVlNjgiIGQ9Ik02MyA4bDEyMCAxLTY3IDIweiIvPjxwYXRoIGZpbGw9IiMzYjM3MjQiIGQ9Ik0xNDMgMjZoMTd2ODRoLTE3eiIvPjxwYXRoIGZpbGw9IiMxMzFjMTciIGQ9Ik0xNjEgMTE0aDk1djIyaC05NXoiLz48cGF0aCBmaWxsPSIjMWIxYjE5IiBkPSJNMjIzIDE1NWwtMTEwLTM1IDM4IDM0eiIvPjxwYXRoIGZpbGw9IiM5NmE2YTYiIGQ9Ik0yMTAuOSA3Mi42bC00MiAzLjEtMTEuMS00LjYgMzYuNC02LjR6Ii8+PGNpcmNsZSByPSIxIiBmaWxsPSIjMTMwZDAwIiB0cmFuc2Zvcm09Im1hdHJpeCgtMS4xNTc5OCAtMjEuMjUzNTggODkuOTA1MTUgLTQuODk4MzggMjA5IDE5MSkiLz48ZWxsaXBzZSBjeD0iMjU1IiBjeT0iNiIgZmlsbD0iI2JmYzVjNiIgcng9IjEyMSIgcnk9IjMiLz48ZWxsaXBzZSBjeD0iMTc1IiBjeT0iMTYwIiBmaWxsPSIjYTRiNmFlIiByeD0iMjgiIHJ5PSIzIi8+PHBhdGggZmlsbD0iI2I4YjFhYyIgZD0iTTIxMyAxMzZoNDN2OWgtNDN6Ii8+PGNpcmNsZSByPSIxIiBmaWxsPSIjNzI3OTZiIiB0cmFuc2Zvcm09InJvdGF0ZSgtMTY4LjkgNTIuNCA3OSkgc2NhbGUoNDEuODA5NDkgOS4wMzg0OSkiLz48cGF0aCBmaWxsPSIjYTBjYWU2IiBkPSJNMCAxNDBoMzV2NUgweiIvPjxlbGxpcHNlIGN4PSIxMTYiIGN5PSIxMzkiIGZpbGw9IiNhMGFkYjEiIHJ4PSI3NyIgcnk9IjMiLz48cGF0aCBmaWxsPSIjNDlmZmYzIiBkPSJNMTQzIDEyNmgyNHY2aC0yNHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTEzIDE0M2gyNHYyaC0yNHoiLz48cGF0aCBmaWxsPSIjZTdlYWU0IiBkPSJNLTguNCAxMDBsMTUuOS0yIDEgOC0xNiAyeiIvPjxlbGxpcHNlIGN4PSIxNzkiIGN5PSI4MSIgZmlsbD0iIzEyMGQwNCIgcng9IjIwIiByeT0iNSIvPjxwYXRoIGZpbGw9IiNiOGFmYTMiIGQ9Ik0xOTIuOCA5NS4ybC03LjgtNC40LTIwLjYtNS4zLS45IDE1LjJ6Ii8+PGVsbGlwc2UgY3g9IjIxIiBjeT0iMTIxIiBmaWxsPSIjMGM4ZDk5IiByeD0iMjUiIHJ5PSI0Ii8+PHBhdGggZmlsbD0iI2I4ZDhmNSIgZD0iTTExOSA1NWwxNy0xNi05LTMzeiIvPjxwYXRoIGZpbGw9IiMxYTIxMmIiIGQ9Ik0xMiAxOGg5M3Y1OUgxMnoiLz48ZWxsaXBzZSBjeD0iMzgiIGN5PSIxOTEiIGZpbGw9IiMxYjEwMDUiIHJ4PSI3NyIgcnk9IjIyIi8+PHBhdGggZmlsbD0iIzFlN2I5NyIgZD0iTTE1OS4yIDM1LjRsNTQgNi43LTQ3IDE2LTcuOS0xNi4zeiIvPjxwYXRoIGZpbGw9IiM1M2NlZmYiIGQ9Ik03NSAxMmgyM3Y0SDc1eiIvPjxwYXRoIGZpbGw9IiMwMDEyMTUiIGQ9Ik0xMTIuMSAxMjguMmw0OS0xMC40LjggNC00OSAxMC40eiIvPjxlbGxpcHNlIGN4PSI3IiBjeT0iODAiIGZpbGw9IiM3ODdhN2MiIHJ4PSIyNCIgcnk9IjUiLz48cGF0aCBmaWxsPSIjMTgxZDBmIiBkPSJNMjYgMTI3bDIxIDMwIDMwLTR6Ii8+PHBhdGggZmlsbD0iaXZvcnkiIGQ9Ik0xODkgMTM0aDE4djJoLTE4eiIvPjxwYXRoIGZpbGw9IiM0MzNiMzkiIGQ9Ik0xNDEgMjdsLTQ4LTUgODUtMTR6Ii8+PHBhdGggZmlsbD0iIzQzNjc1OSIgZD0iTTExNSAxNDkuN2wtMTMuMy02Ny4yLTkgMjcuMyAxNC44IDMwLjV6Ii8+PHBhdGggZmlsbD0iIzAyMDcwMCIgZD0iTTIxOS42IDEyNy42bC0xOS40IDIwLjkgNzAuOC0zLjctNjcuMSAxOC4xeiIvPjxwYXRoIGZpbGw9IiMzNTQwM2QiIGQ9Ik0xNDcuNSAyNS40bC00NyA3MC42IDg2LjItNDAuMy0yNS44IDEuM3oiLz48cGF0aCBmaWxsPSIjY2NkZmVlIiBkPSJNNTggMTYxaDI3djRINTh6Ii8+PHBhdGggZmlsbD0iIzUyZmZkOSIgZD0iTTE2My42IDExNC45bC0yNy45IDkuNi0xMi4yLTQuMi0uOS0xMC41eiIvPjxlbGxpcHNlIGN4PSI3MSIgY3k9IjIzIiBmaWxsPSIjNDE0ODUwIiByeD0iNCIgcnk9IjExOCIvPjwvZz48L3N2Zz4="