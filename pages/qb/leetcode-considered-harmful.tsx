import { Img } from '@chakra-ui/image'
import { Code, Flex } from '@chakra-ui/layout'
import { Paragraph, PostFooter, Quote } from 'components/blog/PostElements'
import { QbLayout } from 'components/qb/QbLayout'
import { ExternalLink, InternalLink } from 'components/reviews/common'
import { QB_DATES } from 'constants/blogPosts'
import { NextSeo } from 'next-seo'
import 'react-medium-image-zoom/dist/styles.css'

const postSEO = {
  title: "Leetcode Considered Harmful",
  description: "Using an industry wide perspective I will show you the unseen downsides of using leet code for interviewing software engineers",
  canonical: 'https://www.fullcontextdevelopment.com/qb/leetcode-considered-harmful',
  openGraph: {
    url: 'https://www.fullcontextdevelopment.com/qb/leetcode-considered-harmful',
    title: 'Leetcode Considered Harmful',
    description: "Using an industry wide perspective I will show you the unseen downsides of using leet code for interviewing software engineers",
    site_name: 'Full Context Development Quick Bits',
    type: 'article',
    // images: [
    //   {
    //     url: 'https://www.fullcontextdevelopment.com/img/qb/hotlink-ok/interviewsSocial.jpg',
    //     width: 1600,
    //     height: 900,
    //     alt: 'Software Engineering Interviews Are Only Good For',
    //     type: 'image/jpeg',
    //   },
    // ],
  }
}

const imgWidth: any = {
  base: '80%',
  md: '50%'
}

const imgDir: any = {
  base: 'column',
  md: 'row'
}

export default function LeetCodeHarmful() {
  return (
    <QbLayout
      title='Leetcode Considered Harmful'
      publishDate={QB_DATES.leetHarmful.published}
      updateDate={QB_DATES.leetHarmful.lastUpdated}
      completed={false}
    >
      <NextSeo {...postSEO} />
      <>
        <Paragraph minorNext>
          <b>LC = TC</b>. There's this saying
          in <Code><ExternalLink href='https://www.reddit.com/r/cscareerquestions/'>r/cscareerquestions</ExternalLink></Code> that
          your leetcode skills are directly correlated with the total compensation you will earn. It's of course an exaggeration,
          but it shows just how important this topic is for many-many software engineers. There's a lot of debate going on about if
          this is a good way to do interviewing or not. Many pros and cons were covered by others, much better than I would be able to do,
          however there's a very interesting point I have never read before elsewhere.
        </Paragraph>
        <Quote smallM noMt>
          <>
            <b>What is leetcode?</b> If you are not familiar with the term, leetcode is a type of coding task,
            widely used by the word's larget software companies during live interviews that's exploring a candidate's knowledge of elementary computer science concepts:
            alogrithms and data-structures. This is in stark contrast with the regular job of common developers where this knowledge
            is, at best, marginally relevant.
            
          </>
        </Quote>
        <Paragraph minorNext>
          <b>How to find an problem that others failed to recognize</b>? Are you familiar with the story of <ExternalLink href='https://en.wikipedia.org/wiki/Theranos'>
            Theranos
          </ExternalLink>? The company that was founded by <ExternalLink href='https://en.wikipedia.org/wiki/Elizabeth_Holmes'>
            Elizabeth Holmes
          </ExternalLink> a narcissistic lier, who scammed millions and millions out of investors and even the U.S. government with an imaginery product?
          Theranos on the outside looked like the next Apple, revoulutionizing the healtcare industry until investigative journalist <ExternalLink href='https://en.wikipedia.org/wiki/John_Carreyrou'>
            John Carreyrou
          </ExternalLink> questioned the authenticity of the companie's claims. I saw the movie where he explains what triggered his initial suspicion
          and I found his method absolutely crucial in understanding the effects of large scale issues. 
        </Paragraph>
        <Paragraph minorNext>
          <b>How is this related to leetcode</b>? John's method is based on taking a very high level overview of the situation so no specific
          details can deceive your judgement.
          In the case of Theranos, Elizabeth was a college drop-out who claimed to invent technology that the whole pharma industry faield to
          develop before her. That might be possible with software but in the case of classical sciences, the world doesn't work this way.
          That's why he started digging. Now how all this applies to leet code? You might be tempted to think I will say its claim to
          select the best candidates is false, but that's not my point. We will go to the highest level possible and take a look at the effects of leetcode on
          the tech industry at large.
        </Paragraph>
        <Paragraph minorNext>
          <b>The unknown issue with leetcode</b>. Because the top-tier, dream companies where every developer want to work at use this method,
          most programmers spend considerable effort and money on acquiring leet code skills. There's an abundance of YouTubers, paid courses and
          books covereing how to ace the leet code interview. What do you think is the result of this? A bad incentive.
        </Paragraph>
        <Quote smallM noMt>
          Leetcode is a bad incentive!
        </Quote>
        <Paragraph minorNext>
          Many software engineers are incentivized to learn skills that they won't ever use for actually doing their jobs! What a waste of energy and resources.
          Top tech companies might instead incentivize us to learn how to create software that solves real problems, creates value for the
          companies and the customers, making the best impact on the society code can deliver. But no, because the dream job is a few LC interviews away,
          everybody is raving about solving LC hard all day, every day.
          Many entreprenours and companies have invested heavily in teaching these skills, so there's financial incentive as well to keep this trend up.
        </Paragraph>
        <Paragraph minorNext>
          <b>What's the conclusion</b>? In my perspective, that I tried to formulate in the <InternalLink href='/book'>
            Full Context Software Development Book
          </InternalLink>, the real goal of any software product, and in turn every software developer is to solve human problems.
          I belive it would be a wonderful change if Big Tech, M(formerly F)AANG and the Fortune 500 companies would look for ways how to test if
          a developer is capable of delivering the best solutions to the problems they face instead of the O(1) solution to
          binary tree maximum path sum.
        </Paragraph>
        <Paragraph minorNext>
          <b>A big thank you for my sponsors</b>. I made a poor attempt with my book in exploring all the unique ways software engineers have for contributing into the creation of
          real-life-problem solving products, but it didn't take off at all, so I want to thank the sponsors of this article:
        </Paragraph>
        <Flex direction={imgDir}>
          <Img src=''></Img>
          <Img src=''></Img>
        </Flex>
        <Paragraph minorNext>
          Without your support I wouldn't have been able to create this post! Make sure to check them out and use the
          code ... <i>wait, there's no code, in reality, I don't have any sponsors</i>. 😭
        </Paragraph>
        <Paragraph minorNext>
          <i>(Please LeetCode and The TechLead don't sue me, this is a joke. You both have fantastic products! The article is aimed to critique the
          industry trends not individuals or companies and is an expression of my own opinion not a depicition of facts.)</i>
        </Paragraph>
        <PostFooter />
      </>
    </QbLayout>
  )
}