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
          It's a wild ride
        </PostHeading>
        <Paragraph>
          Today I'm releasing the Full Context Software Development online book in early access, after nearly 2 years in the making.
          This is a post about the journey that led me here, mostly from a technical perspective but I will share some personal aspects too.
          It was a trip with many ups and many downs, personal and professional growth through sweat and tears. 
        </Paragraph>
        <PostHeading>
          Some background
        </PostHeading>
        <Paragraph>
          Here's a little bit about me to give you some context:
          I worked as Lead Frontend Developer for more than a year when I quit my job to work on this material full time. Counting this day
          I have around 7 years of experience working in the frontend/web world. I did Wordpress, Java EE, Node.js, Angular.js, React, Angular 2+, Electron and
          a little Vue.js and ReactNative professionally for different companies in different industries like small-business real estate, global academic and law publishing,
          startup in the academic space and multiple mid size companies in the renewable energy domain.
          I only ever deployed a site to production myself on my first project. Can you guess which one was that? Yes, right, small-business Wordpress.
          I didn't plan to build a webapp in the first place.
          I wanted to make a video course on Udemy, but that's a topic for another post.
          The point is that, I was not experienced in every aspect of creating web applications. However, I sure had good insight into the parts I didn't do hands-down.
          I worked in full stack scrum teams, did a little full-stack MongoDB + Nodejs myself. I felt ready to do it alone.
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