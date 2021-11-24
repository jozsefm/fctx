import { Text, Code } from '@chakra-ui/react'
import { IMG_DATA, POST_DATES, POST_TAGS } from 'constants/blogPosts'
import { CustomLink } from 'components/CustomLink'
import { PostLayout } from 'components/blog/PostLayout'
import { Paragraph, PostHeading } from 'components/blog/PostElements'

import { getBase64Svg } from 'lib/server/getBase64Svg'

export default function Post({ svg }) {
  return (
    <PostLayout
      title='Solo launching an online product as a Frontend developer - Part 1'
      tags={POST_TAGS.launch}
      svg={svg}
      imgAlt={IMG_DATA.launch.alt}
      imgSrc={IMG_DATA.launch.src}
      publishDate={POST_DATES.launch.published}
    >
      <>
        <PostHeading>
          Everything is ready
        </PostHeading>
        <Paragraph>
          Today is the day when I'm releasing the results of more than 1.5 years of work. It's the real start of my
          mission: helping all developers to make better tech decisions every day. I'm full of excitement, hope and anxiety.
          This is my first online product as well as the first piece of professional content I ever published.
          In this post you can learn about how I created all this, how far I got and where I will take the things from now on.
          You will get to know me a little bit better as I'm also sharing some of my personal experiences.
          I'm sure, you don't need an introduction to what the Full Context Development book is about but in case you do,
          just check the <CustomLink to='/'>homepage</CustomLink> or the <CustomLink to='/book'>free sections</CustomLink> of the book.
          Let's get started!
        </Paragraph>
        <PostHeading>
          Right now
        </PostHeading>
        <Paragraph>
          The site is launching in early access. The released features are working, and you can access the full content of the book.
          But the design of the UI is not final, and there are some rough edges in the functionality. It's also my first time running a service on my own,
          so I don't dare to call the initial status a complete product.
        </Paragraph>
        <PostHeading>
          I owe you a confession
        </PostHeading>
        <Paragraph>
          Speaking about running a service on my own. Through the whole site the communication is done as <Code>"we"</Code>, but in all honesty <Code>"me"</Code> would be the correct term.
          I wrote the book alone, and I built this site myself. Then why the plural? Multiple reasons. First, it's in respect to
          all the people who supported me, my wife, family and friends and also my accountant. You wouldn't be able to read this without their efforts.
          Second is, if the initial reactions are positive I plan to hire help and I wanted to avoid reviewing all the texts once the site
          is operated by a team. Please forgive my lazyness! 🙇‍♂️
        </Paragraph>
        <PostHeading>
          Deadline
        </PostHeading>
        <Paragraph>
          I made this September the deadline to release this book. On a side note, I'm already 2 times over my initial estimation about the time this project would take,
          but the most crucial factor is that we expect our second children this November.
          I wanted to ensure when I will need to help my wife, I will be able to leave the book and the site in a state that meets everyones high expectations.
          I guess it's gona be a rough ride. Releasing a product is no smaller task than the arrival of a new baby and I want to give my best to every reader
          and also the little girl that's coming.
        </Paragraph>
        <PostHeading>
          What's missing
        </PostHeading>
        <Paragraph>
          There are a lot of things I plan to release, and some I planned to have in the intial version, but couldn't make it. It
          hurts my perfectionist feelings to leave them like this, but I know better.
          The biggest missing one is the contribution functionality. I hope I will have the time to finish that before the the idea gains traction.
          The contribution channels are open in the meantime and I will keep my promise about only using the submissions there once I
          can give the credit to the authors. Many smaller features didn't make it that has visible signes in the app, like deleting user accounts
          and teams, or creating new teams under and organization. Tags are purely decorational for the blog right now, I couldn't add comments yet,
          and there's not a lot of content on the social media platforms <Text as='span' fontFamily='Roboto' fontStyle='italic'>(not zero though)</Text>.
          These are top priority on my todo list for the first month, but your feedback can change anything so let me know what you would like to have!
        </Paragraph>
      </>
    </PostLayout>
  )
}

export async function getStaticProps() {
  const svg = getBase64Svg('/preview/blog/launching.svg')

  return {
    props: {
      svg
    },
  }
}