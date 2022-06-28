import { Img } from '@chakra-ui/image'
import { Flex, Link } from '@chakra-ui/layout'
import { Paragraph, PostFooter, Quote } from 'components/blog/PostElements'
import { QbLayout } from 'components/qb/QbLayout'
import { ExternalLink } from 'components/reviews/common'
import { QB_DATES } from 'constants/blogPosts'
import { NextSeo } from 'next-seo'
import 'react-medium-image-zoom/dist/styles.css'

const postSEO = {
  title: "Leetcode Considered Harmful",
  description: "Using an industry wide perspective I will show you the unseen downsides of using leetcode for interviewing software engineers",
  canonical: 'https://www.fullcontextdevelopment.com/qb/leetcode-considered-harmful',
  openGraph: {
    url: 'https://www.fullcontextdevelopment.com/qb/leetcode-considered-harmful',
    title: 'Leetcode Considered Harmful',
    description: "Using an industry wide perspective I will show you the unseen downsides of using leetcode for interviewing software engineers",
    site_name: 'Full Context Development Quick Bits',
    type: 'article',
    images: [
      {
        url: 'https://www.fullcontextdevelopment.com/img/qb/hotlink-ok/leetcodeSocial.jpg',
        width: 1600,
        height: 900,
        alt: 'Leetcode Considered Harmful',
        type: 'image/jpeg',
      },
    ],
  }
}

const imgMt: any = {
  base: '35px',
  md: '0'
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
          in the <ExternalLink href='https://www.reddit.com/r/cscareerquestions/'>r/cscareerquestions</ExternalLink> subreddit that
          your leetcode skills are directly correlated with the total compensation you will earn. It's of course an exaggeration,
          but shows really well how important this topic is for many-many software engineers. There's a lot of debate going on about if
          this is a good way to do interviewing or not. Many pros and cons were covered by others, much better than I could do,
          so I will only focus on a single point I have never read before elsewhere.
        </Paragraph>
        <Quote smallM noMt>
          <>
            <b>What is leetcode?</b> If you are not familiar with the term, leetcode is a type of coding task,
            widely used by the word's largest software companies during live interviews that's exploring a candidate's knowledge of elementary computer science concepts:
            algorithms, data-structures and complexity analysis. This is in stark contrast with the regular job of most developers, where this knowledge
            is, at best, marginally relevant.
            
          </>
        </Quote>
        <Paragraph minorNext>
          <b>How to find a problem that others failed to recognize</b>? Are you familiar with the story of <ExternalLink href='https://en.wikipedia.org/wiki/Theranos'>
            Theranos
          </ExternalLink>? The company that was founded by <ExternalLink href='https://en.wikipedia.org/wiki/Elizabeth_Holmes'>
            Elizabeth Holmes
          </ExternalLink> a narcissistic lier, who scammed hundreds of millions out of investors and even the U.S. government with an imaginary product?
          Theranos on the outside looked like the next Apple, revolutionizing the healthcare industry until investigative journalist <ExternalLink href='https://en.wikipedia.org/wiki/John_Carreyrou'>
            John Carreyrou
          </ExternalLink> questioned the authenticity of the company's claims. I saw the movie where he explains what triggered his initial suspicion
          and I found his method absolutely crucial in understanding the effects of large-scale issues. 
        </Paragraph>
        <Paragraph minorNext>
          <b>How is this related to leetcode</b>? John's method is based on taking a very high level overview of the situation so no specific
          detail can deceive your judgement.
          In the case of Theranos, Elizabeth was a college drop-out who claimed to invent technology that the whole pharma industry failed to
          develop before her. That's possible in the real of software but for classical sciences, the world doesn't work this way.
          So he started digging, and the rest is history. Now how all this applies to leetcode? You might think I will say the claim that it
          selects the best candidates is false, but that's not my point. Let's take a look at leetcode from the highest level possible
          and examine its influence over the tech industry at large.
        </Paragraph>
        <Paragraph minorNext>
          <b>The unknown issue of leetcode</b>. Because the top tier, dream companies, where every developer wants to work at use this interviewing method,
          many programmers spend considerable effort and money on acquiring leetcode skills. There's an abundance of YouTubers, paid courses and
          books covering how to ace the leetcode interview. What do you think results from this in the grand scheme of things? A bad incentive.
        </Paragraph>
        <Quote smallM noMt>
          Leetcode is harmful to the tech industry!
        </Quote>
        <Paragraph minorNext>
          Most ambitious software engineers are incentivized to learn skills they won't ever use for actually getting their jobs done!
          What a waste of energy and resources. How much better professionals would we all become (or how quickly would we get there) if interviews
          were about real life skills? Even worse is the missed opportunity I want to emphasize with this article.
          Top tech companies, through their interviewing methods, have a way to influence the mentality and skill set of the whole industry.
          They could incentivize us to learn how to best write software that solves real-life problems, creates value for the
          companies and the customers while making the best impact on society that code can deliver.
        </Paragraph>
        <Paragraph minorNext>
          But no, what we need to know, according to the best software companies in the world, are algorithms and data structures.
          And because the dream job is a few LC interviews away, everybody is raving about solving LC hard On Reddit and Blindr all day, every day.
          Many entrepreneurs and companies have invested heavily in teaching these skills, so there's financial incentive as well to keep this trend up.
        </Paragraph>
        <Paragraph minorNext>
          <b>What's the conclusion</b>? In my perspective, the real goal of any software product, and in turn every software developer, is to solve human problems.
          I believe it would be a wonderful change if Big Tech aka M(<i>formerly F</i>)AANG and the Fortune 500 companies would look for ways how to test if
          a developer is capable of delivering the best solutions to the real-life problems their users face instead of the O(1) solution to
          binary tree maximum path sum.
        </Paragraph>
        <Paragraph minorNext>
          <b>A call to action</b>. Even if you disagree with me about the goal of interviewing, I believe it's time to rethink the way we conduct
          interviews as an industry. Not because what we currently do isn't working, but because it has huge unattended influence over the mindset of software engineers.
          What do you think? Are there other skills that, if interviewed for, would make developer more productive and help in creating better software
          for everyone? Thinking about this effect of industry wide hiring practices is something I not encountered before.
          Let's start a discussion! <i>#interviewimpact</i>
        </Paragraph>
        <Paragraph minorNext>
          <b>A big thank you for my sponsors</b>. I made a poor attempt with my <ExternalLink href='/book'>book</ExternalLink> in
          exploring all the tools and techniques, available only for software engineers
          to improve the impact of software in solving real-life problems, but it didn't take off at all,
          so I want to thank the awesome sponsors of this article:
        </Paragraph>
        <Flex direction={imgDir} justify='space-between' w='100%' mb='35px'>
          <Link href='https://leetcode.com' target='_blank'><Img src='/img/qb/leetcode/leetcode.png' borderRadius='6px' m='0 auto'/></Link>
          <Link href='https://www.techseries.dev' target='_blank'><Img src='/img/qb/leetcode/techinterview.png' borderRadius='6px' m='0 auto' mt={imgMt}/></Link>
        </Flex>
        <Paragraph minorNext>
          Without your support, I wouldn't have been able to create this post! If you want to ace those leetcode interviews at your dream company,
          make sure to check them out and use the code ... <i>oh, that would be nice, but there's no code, in reality, I don't have any sponsors</i>. 😭
        </Paragraph>
        <Paragraph minorNext>
          <i>(Please LeetCode and The TechLead don't sue me, this is a joke. You both have fantastic products! The article is aimed to critique the
          industry trends, not individuals or companies and expresses my own opinion.)</i>
        </Paragraph>
        <PostFooter />
      </>
    </QbLayout>
  )
}