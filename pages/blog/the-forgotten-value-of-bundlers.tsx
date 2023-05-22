import { ListItem, UnorderedList } from '@chakra-ui/react'
import { Paragraph, PostFooter, PostHeading } from 'components/blog/PostElements'
import { PostLayout } from 'components/blog/PostLayout'
import { CustomLink } from 'components/CustomLink'
import { IMG_DATA, POST_DATES, POST_TAGS, POST_VIEWS } from 'constants/blogPosts'
import { NextSeo } from 'next-seo'

const postSEO = {
  title: "The Forgotten Value of Frontend Bundlers",
  description: "The new bundler free tools forget that bundlers offer organizational scalability",
  canonical: 'https://www.fullcontextdevelopment.com/blog/the-forgotten-value-of-bundlers',
  openGraph: {
    url: 'https://www.fullcontextdevelopment.com/blog/the-forgotten-value-of-bundlers',
    title: 'The Forgotten Value of Frontend Bundlers',
    description: 'The new bundler free tools forget that bundlers offer organizational scalability',
    site_name: 'Full Context Development Blog',
    type: 'article'
  }
}

export default function Post() {
  return (
    <PostLayout
      title='The Forgotten Value of Frontend Bundlers'
      tags={POST_TAGS.bundlers}
      svg={svg}
      imgAlt={IMG_DATA.bundlers.article.alt}
      imgSrc={IMG_DATA.bundlers.article.src}
      publishDate={POST_DATES.bundlers.published}
      updateDate={POST_DATES.bundlers.lastUpdated}
      views={POST_VIEWS.bundlers}
    >
      <NextSeo {...postSEO} />
      <>
        <PostHeading>
          Bundler free
        </PostHeading>
        <Paragraph>
          A new trend spurred by modern browser capabilities. It means eliminating the bundler step from the development process.
          I see it popping up with increasing frequency so
          I decided to show another side of story. One that centers around a vital role of bundlers that all the promoters of the idea seem to forget about.
        </Paragraph>
        <PostHeading>
          The goal
        </PostHeading>
        <Paragraph>
          I would like to show you what it's like to build a scalable, secure, cost-effective, basic but functionally complete production ready
          web application with user management and payment built-in, that also complies with all applicable legal regulations.
          I will show you the bigger challenges and the (hopefully) smart ways to
          solve them solo. It's not a technical tutorial. I won't be showing you dummy code that does "user sign-up" in 200 lines neglecting all
          the important non-functional aspects of the process like observability (logging, monitoring), security (rate-limiting, obsessive validation, handling
          every single possible user and runtime error with graceful degradation and meaningful error messages) and more. I also won't be showing you "production code"
          that does all this, because that's better done in some other format.
          What I will do is describing the problems, my solutions and some alternatives, sometimes my failed attempts too. It will be interesting!
        </Paragraph>
        <PostHeading>
          About me
        </PostHeading>
        <Paragraph>
          Here's a little bit about my technical background to give you context for the challenges I faced.
          Up to this day, I have around 7 years of experience working in the frontend/web world.
          I was in a lead frontend developer position for more than a year when I quit my job to work on this material full time.
          Before that I used React, Angular 2+ and Angular.js. Vue and a dozen other technolgoies professionally for companies of every size
          in different industries like small-business real estate, global academic and law publishing,
          and multiple mid-size companies in the renewable energy domain.
          I only ever deployed a site to production myself on my first project. That's also the only occasion when I designed something.
          Can you guess which one was that? Yes, right, small-business Wordpress.
          The point is that; I was not experienced in every aspect of creating web applications. However, I sure had good insight into the parts I didn't do hands-down.
          I felt ready to do it alone. And quite uncatharticly pulled it off for the most part. :)
        </Paragraph>
        <PostHeading>
          About the project
        </PostHeading>
        <Paragraph>
          To give you more context about the technical decisions I made, here are my initial goals about the capabilities of the system.
          I aimed high. My dream is to sell the book to 100.000 developers so I wanted to build a web app that can support that many users.
          That could have been done easily if I were to use solutions like Auth0 or AWS Amplify, AWS Lambda or Firebase, Sendgrid,
          and some logging provider, but even only for these the monthly price I estimated was above 8000$!
          That's nearly 100k in a year only for letting the app to be operational.
          This is not a product that generates monthly recurring revenue so that kind of money is simply unaffordable to me.
          I had to go for lower level & lower cost, but still low -if possible zero- maintenance solutions.
        </Paragraph>
        <PostHeading>
          The problems
        </PostHeading>
        <Paragraph>
          This is the list of the hardest challenges I had to overcome:
          <UnorderedList pl='10px' ml='10px' mt='10px' spacing={2}>
            <ListItem>
              <b>Authentication</b>. I have never built authentication myself and I was blissfully negligent of its details before.
              This might outrage you. How comes a lead developer doesn't know this? It partially outrages me.
              However, at least in my experience there are always more things to be done at work than you can handle
              and one of the strategies I developed to solve this issue is lazy-evaluation.
              If things are going smooth and most likely will stay that way, I defer understanding the aspects of the systems that don't directly involve me.
              Auth never involved me more than calling some client-side functions. That's one of the reasons why I wanted to learn it now.
            </ListItem>
            <ListItem>
              <b>Serverless architecture</b>. If you choose the right providers it simply doesn't make sense not to go serverless and cloud native in these days
              for a solo project. Finding the right ones, however, wasted 3 months of my work. Not the search itself, but realizing that I made the wrong choices
              and fixing the problems. The nice thing about most serverless solutions is that they either provide Node.js or Web API support meaning
              as a frontend developer I felt right at home. Especially with my job exposure to full-stack and BE. I think we are really living in the age of
              frontend engineers.
            </ListItem>
            <ListItem id='email'>
              <b>Email</b>. I have never thought I would add email to a list like this but I choose AWS SES for the by far lowest price you can get and I have to say
              I appreciate every single bit of work that has been done to make creating emails easy because if you go low-lever it's a real pain.
              No, as a frontend developer, it's a nightmare. A travel back in time into a world where even &lt;div&gt; is an unsupported futuristic concept!
              I consider myself much more lucky now to have entered the field in 2014!
            </ListItem>
            <ListItem>
              <b>Security</b>. I had the luck and luxury of being shielded from the malicious side of the internet at work by colleagues for 95% of my career.
              The rest at the very beginning was "solved" by Wordpress plugins. So I had no real experience in this area. It's also a topic
              I always wanted to get more familiar with and oh boy I did now.
            </ListItem>
            <ListItem>
              <b>GDPR, cookies and regulations</b>. Another part of the web-reality I was protected from so far.
              Not anymore! As the owner of a product, I also own the legal responsibilities coming along with it and it is a real burden.
              There's a lot to understand and a lot of things to comply with and no comprehensive guide.
            </ListItem>
            <ListItem>
              <b>Taxes</b>. It's simply crazy! I still don't understand how do all those Stripe users pay their due taxes all around the world?
              Did you not know? You are supposed to pay VAT/GST/Sales tax to the tax authority of the country which your customer is a resident of and in accordance with
              their local laws. There's a nice 1700+
              page <CustomLink to='https://www.ey.com/en_gl/tax-guides/worldwide-vat-gst-and-sales-tax-guide' target='_blank'>PDF</CustomLink> available
              that details what you should do around the world.
              Or you can use a similar solution to what I found.
            </ListItem>
            <ListItem>
              <b>Design</b>. I have to say, I'm not satisfied with the design of the site. I also have to admit it's much better than anything that I have ever made before.
              It will be refined later. Because building a proper web app, while writing a (hopefully) ground-braking book and also marketing it is
              a tremendous amount of work, I had to settle with a good-enough approach about all but the most essential aspects of the entire project.
              It kills me every day, but that's how it goes if I ever want to deliver it. Back to the point, I have no design skills or knowledge, yet I had to
              somehow create a visually OK site. It took me many failed attempts to arrive where it is today, and I sure have learnt a lot during the process.
              Including some very dumb lessons, like using design software is way more effective than building out the design... Even if that design software is Paint.net.
            </ListItem>
            <ListItem>
              <b>Marketing</b>. On a website, everything is marketing. Yes, everything. I had to acquire a new perspective about UI but that's far from it.
              I had to learn effective writing. Which honestly, I didn't manage to do. I'm bad with words and not a native English speaker, nor have I ever lived among native speakers.
              Nonetheless, I improved a lot and I hope it's most visible on the landing page text. But again, marketing doesn't stop there and
              most of what remains is still ahead of me.
            </ListItem>
          </UnorderedList>
        </Paragraph>
        <PostHeading>
          You have a say
        </PostHeading>
        <Paragraph>
          This is all I planned for this post. If you feel strongly about some of the challenges above let me know in the comments at the bottom or
          through <CustomLink to='https://twitter.com/fullctxdev' target='_blank'>Twitter</CustomLink> and I will prioritize writing about those.
        </Paragraph>
        <PostFooter />
      </>
    </PostLayout>
  )
}

const svg = "PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMDAgMTY4Ij48ZGVmcy8+PHBhdGggZmlsbD0iIzQyMzMyNCIgZD0iTTAgMGgzMDB2MTY4SDB6Ii8+PGcgZmlsbC1vcGFjaXR5PSIuNSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLjYgLjYpIHNjYWxlKDEuMTcxODgpIj48Y2lyY2xlIHI9IjEiIGZpbGw9IiNhMTc2NTQiIHRyYW5zZm9ybT0icm90YXRlKDkxLjggNDAgMTA5LjIpIHNjYWxlKDU3LjUzMjE3IDc4LjE1ODQzKSIvPjxjaXJjbGUgY3k9IjcwIiByPSI4MSIgZmlsbD0iIzBiMGQwYiIvPjxwYXRoIGZpbGw9IiNmZmEwMDAiIGQ9Ik0xNjYgOThsMjgtMiAyIDI4LTI4IDJ6Ii8+PGNpcmNsZSByPSIxIiBmaWxsPSIjMGMwZTA5IiB0cmFuc2Zvcm09Im1hdHJpeCg4LjI0NDUgLTMzLjU2NTYgMTA4LjcxNTA2IDI2LjcwMjk4IDI1MS43IDE3LjQpIi8+PGNpcmNsZSBjeD0iNjUiIGN5PSIxMDEiIHI9IjI3IiBmaWxsPSIjNWQ1NzQ5Ii8+PGNpcmNsZSBjeD0iMTY0IiBjeT0iNzAiIHI9IjI0IiBmaWxsPSIjYjE3NTUyIi8+PGNpcmNsZSByPSIxIiBmaWxsPSIjMDYwMjAwIiB0cmFuc2Zvcm09Im1hdHJpeCgyMS4yNTg3NCAtNC43NTY0IDMxLjUyNjQgMTQwLjkwNzYyIDEwLjkgOTQpIi8+PGVsbGlwc2UgY3g9Ijg4IiBjeT0iNyIgZmlsbD0iIzA3MDMwMiIgcng9IjM3IiByeT0iMTIiLz48ZWxsaXBzZSBjeD0iMTA4IiBjeT0iNTMiIGZpbGw9IiM0ZjU3NGYiIHJ4PSIyNiIgcnk9IjQxIi8+PGNpcmNsZSByPSIxIiBmaWxsPSIjMTIwOTAwIiB0cmFuc2Zvcm09Im1hdHJpeCgtMTIuNjAzNjggLS40NjIxOCAzLjcwMjAxIC0xMDAuOTU0MTcgMjQ4LjMgODMpIi8+PHBhdGggZmlsbD0iIzU2NTE0OCIgZD0iTTEyNyAyMGgxMTB2MzRIMTI3eiIvPjxjaXJjbGUgY3g9IjE4MCIgY3k9IjExMCIgcj0iMTQiIGZpbGw9IiNmZjk1MDciLz48L2c+PC9zdmc+"
