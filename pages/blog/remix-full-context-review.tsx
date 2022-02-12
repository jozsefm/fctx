import { OrderedList, ListItem, Flex, Text, Box, Link, UnorderedList, Icon, Image as ChakraImage } from '@chakra-ui/react'
import { IMG_DATA, POST_DATES, POST_TAGS } from 'constants/blogPosts'
import { PostLayout } from 'components/blog/PostLayout'
import { Paragraph, PostHeading, Quote } from 'components/blog/PostElements'
import { NextSeo } from 'next-seo'
import { useContext, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import NextLink from 'next/link'
import { MobileContext } from 'contexts/MobileProvider'
import Image from 'next/image'

const postSEO = {
  title: "Remix - Full Context Review • Blog • Full Context Development",
  description: "Find out how good Remix can be for your project financially and how does it stand out from other React metaframeworks.",
  canonical: 'https://www.fullcontextdevelopment.com/blog/remix-full-context-review',
  openGraph: {
    url: 'https://www.fullcontextdevelopment.com/blog/remix-full-context-review',
    title: 'Remix - Full Context Review',
    description: "Are you curious how good Remix can be for your project? Let's find out together!",
    site_name: 'Full Context Development Blog',
    type: 'article',
    images: [
      {
        url: 'https://www.fullcontextdevelopment.com/blog/social/remix-review.png',
        width: 1600,
        height: 900,
        alt: 'Remix - Full Context Review',
        type: 'image/png',
      },
    ],
  }
}

const ToC = ({ children, target }) => {
  return target ? createPortal(children, target) : null
}

const withToCSectionW: any = {
  base: '90%',
  md: '100%'
}

const tocW: any = {
  base: '100%',
  sm: '255px'
}

const tocM: any = {
  base: '0',
  sm: '0 20px 20px 20px',
  md: '0 20px 10px 0'
}

const tocContainerDesktopDisplay: any = {
  base: 'none',
  md: 'inline-flex'
}

const tocContainerMobileDisplay: any = {
  base: 'inline-flex',
  md: 'none'
}

const linkHoverStyle = {
  color: 'rgb(86, 134, 255)',
  cursor: 'pointer',
}

const tocItemHoverStyle = {
  color: 'rgb(86, 134, 255)',
  fontWeight: '500'
}

const InternalLink = ({children, href, newTab = false}) => {
  return <Link
    href={href}
    as={NextLink}
    passHref
  ><Text
      as='a'
      target={newTab ? '_blank' : null}
      color='#000'
      textDecor='underline'
      _hover={linkHoverStyle}
      transition={linkTransition}
    >{children}
    </Text>
  </Link>
}

const ExternalLink = ({children, href}) => {
  return <Link
    href={href}
    target='_blank'
    color='#000'
    textDecor='underline'
    _hover={linkHoverStyle}
    transition={linkTransition}
  >{children}</Link>
}

const ToCItem = ({children, href}) => {
  return <ListItem _hover={tocItemHoverStyle} ml='12px'><a href={href}>{children}</a></ListItem>
}

const linkTransition = 'color 0.2s ease-out'

const ImageWrapper = ({ children, overlay = '#00000038', lessBlur = false }) => (
  <Flex w='100%' h='170px' pos='relative' mt='5px' borderRadius='md' sx={{ span: { 'borderRadius': '0.375rem' }, 'img:not(.svg)': { filter: lessBlur ? 'blur(1px)' : 'blur(2px)' } }}>
    {children}
    <Flex pos='absolute' top='0' bottom='0' left='0' right='0' bg={overlay} zIndex='1' borderRadius='md' />
  </Flex>
)

const ImageContribution = ({ children }) => <Text w='100%' mb='5px' mt='8px' fontSize='0.7rem' textAlign='center' color='#565656'>{children}</Text>

const SubScore = ({ data }) => {
  return (
    <Flex direction='row' mb='50px' mt='10px' w='100%' p='55px 20px 20px 20px' pos='relative' fontSize='0.9rem' bg='#f8f8f8'>
      {data.results.map((result, i) => { // index is fine as this is a static list
        return (
          <Flex key={i} w={data.results.length === 1 ? '100%' : '50%'}>
            <Flex mr='15px'>
              <ChakraImage w='40px' h='40px' src={`/blog/review/${result.type.toLocaleLowerCase()}-currency.svg`}/>
            </Flex>
            <Flex direction='column' w='100%'>
              <Text as='h4' pos='absolute' pl='10px' top='0' left='0' right='0' fontWeight='400' fontSize='1.05rem' color='#2246c7' lineHeight='38px' bg='#cbdaff'><ChakraImage w='24px' h='24px' src='/blog/review/score.svg' display='inline-block' mr='10px' pos='relative' top='5px' />{data.stage}. STAGE SCORES</Text>
                <Flex direction='row' wrap='wrap'  h='100%'vb >
                  <Flex direction='column' w='100%' borderBottom='1px solid rgb(55, 65, 81)' pb='10px'>
                    <Flex mb='6px'>
                      <Text fontWeight='800'>{stageNameMap[result.type]}</Text>
                    </Flex>
                    {result.scores.map((score, i) => {
                      return (
                        <Flex key={i} mb='6px'>
                          <Text minW='13px'  fontWeight={score.value < 0 ? '800' : null }>
                            {`${score.value >= 0 ? '+' : '-'}`}
                          </Text>
                          <Text minW='62px'>{`${Math.abs(score.value)}`}</Text>
                          <Text fontSize='0.8rem'>{score.desc}</Text>
                        </Flex>
                      )
                    })}
                  </Flex>
                </Flex>
                <Flex mt='6px' align='center'>
                  <Text minW='13px'>{result.total >= 0 ? '+' : '-'}</Text>
                  <Text minW='62px'>{result.total}</Text>
                  <Text fontWeight='bold'>{result.type} - Impact Point</Text>
                </Flex>
            </Flex>
          </Flex>
        )
      })}
    </Flex>
  )
}

const stageNameMap = {
  BO: 'BUSINESS OPPORTUNITY',
  CX: 'CUSTOMER EXPERIENCE',
}

const stage1score = {
  stage: 1,
  results: [
    {
      type: 'BO',
      scores: [
        {
          value: 1000,
          desc: 'Supporting any kind of web project'
        },
        {
          value: 100,
          desc: 'Optimal for working with highly dynamic or frequently updated data'
        },
        {
          value: -100,
          desc: 'Not ideal for static sites or very infrequently updated data'
        },
        {
          value: 100,
          desc: 'Good match for behind-authentication apps'
        },
        {
          value: 100,
          desc: 'Specific match for privacy focused sites'
        },
      ],
      total: 1300
    }
  ]
}

const stage2score = {
  stage: 2,
  results: [
    {
      type: 'BO',
      scores: [
        {
          value: 500,
          desc: 'Optimal for global or large scale operations'
        },
        {
          value: -500,
          desc: "Can't shine on internal tools and local / small nation projects"
        },
        {
          value: 100,
          desc: 'Optimal for loading speed sensitive products'
        },
        {
          value: 100,
          desc: 'Optimal in low connection quality areas'
        },
      ],
      total: 200
    },
    {
      type: 'CX',
      scores: [
        {
          value: 200,
          desc: 'Big plus for Usability on bad network connections'
        },
        {
          value: 100,
          desc: 'Big plus for Usability from loading speed'
        },
        {
          value: 100,
          desc: 'Better chances at the Awareness stage of the customer lifecycle'
        },
      ],
      total: 400
    }
  ]
}

export default function Post() {
  const [ rerender, forceRerender ] = useState(false)
  const { isMobile } = useContext(MobileContext)
  const desktopToc = useRef()
  const mobileToc = useRef()

  const tocTarget = useMemo(() => {
    return isMobile ? mobileToc.current : desktopToc.current
  }, [isMobile, mobileToc.current, desktopToc.current])

  useEffect(() => { // on back-navigation the ToC doesn't render because reasons, we need to force a rerender to make it appear.
    const desktopToC = desktopToc.current
    const mobileToC = mobileToc.current
    if (desktopToC || mobileToC) {
      forceRerender(true)
    }
  }, [])

  return (
    <PostLayout
      title='Remix - Full Context Review'
      tags={POST_TAGS.remix}
      svg={svg}
      imgAlt={IMG_DATA.remix.alt}
      imgSrc={IMG_DATA.remix.src}
      publishDate={POST_DATES.remix.published}
      emphasis
    >
      {rerender ? <Box pos='absolute' w='0' h='0' bg='transparent' top='-1px' left='-1px'></Box>: null}
      <NextSeo {...postSEO} />
      <>
        <Box w={withToCSectionW}>
          <Flex ref={desktopToc} display={tocContainerDesktopDisplay} w={tocW} h='365px' m={tocM} float='left' direction='column' p='8px' bg='whitesmoke' borderRadius='md' fontFamily='Rubik' color='#42555e' border='1px solid #cbcbcb'/>
          <PostHeading id='fullcontext' postStarter>
            What is a Full Context Review?
          </PostHeading>
          <Paragraph display='inline' postStarter>
            As this is the first Full Context Review™ out there and virtually nobody knows what does that mean,
            let me start with some introduction.
            It's not your regular tech review, this article is written using the Full Context method, which is a
            well defined system for analyzing programming tools and technologies.
            The unique strength of this approach comes from how it connects the technical concerns of software development to the whole range of effects they have
            over a project, including financial performance, customer experience, developer happiness among other important factors.
            This enables us to identify what kinds of projects can benefit from adopting Remix, on what ways and by how much.
            After reading this review you will be equipped with the detailed business and technical information to make a case for- or against using it.
            My goal is to help developers in convincing their managers about the real benefits Remix brings to the table
            and doing than on a much deeper level than even the official docs and blog.
            I also hope to throw the cold water on those who would refactor their whole tech-stack just because this is the hot new thing.
            We will follow the <InternalLink href='/roadmap' newTab>Code to Money Roadmap</InternalLink> to walk through the 
            10 stages of the product development lifecycle and explore how much value can Remix provide at each step.
            Are you interested? Then let's get started! <Text as='span' fontFamily='Roboto' fontStyle='italic'>
              (If you are not familiar with the Roadmap don't worry, I will briefly explain every
              relevant idea as we go.) </Text>
          </Paragraph>
          <Flex ref={mobileToc} display={tocContainerMobileDisplay} w={tocW} h='365px' m={tocM} float='left' direction='column' p='8px' bg='whitesmoke' borderRadius='md' fontFamily='Rubik' color='#42555e' border='1px solid #cbcbcb'/>
          <ToC target={tocTarget}>
            <>
              <Text w='100%' textAlign='center' fontSize='0.8rem' mt='3px' mb='10px'>TABLE OF CONTENTS</Text>
              <OrderedList fontSize='0.8rem' pointerEvents='all'>
                <ToCItem href='#fullcontext'>What is a Full Context Review?</ToCItem>
                <ToCItem href='#remix'>What is Remix?</ToCItem>
                <ToCItem href='#framework'>The core framework design</ToCItem>
                <ToCItem href='#review'>The review method</ToCItem>
                <ToCItem href='#idea'>Stage 1: Business Idea</ToCItem>
                <ToCItem href='#strategy'>Stage 2: Business Strategy</ToCItem>
                <ToCItem href='#orgproc'>Stage 3: Organization & Processes</ToCItem>
                <ToCItem href='#product'>Stage 4: Product Strategy</ToCItem>
                <ToCItem href='#design'>Stage 5: Product Design</ToCItem>
                <ToCItem href='#software'>Stage 6: Sofware Design</ToCItem>
                <ToCItem href='#implementation'>Stage 7: Implementation</ToCItem>
                <ToCItem href='#delivery'>Stage 8: Delivery</ToCItem>
                <ToCItem href='#operation'>Stage 9: Operation</ToCItem>
                <ToCItem href='#feedback'>Stage 10: Feedback</ToCItem>
                <ToCItem href='#summary'>Summary</ToCItem>
                <ToCItem href='#score'>Final Score</ToCItem>
              </OrderedList>
            </>
          </ToC>
        </Box>
        <Link href="https://imgflip.com/i/64gzcy" mb='35px'>
          <img src="https://i.imgflip.com/64gzcy.jpg" title="Brain before sleep meme adopted to Remix"
            alt="My brain: Was it fun to rewrite the app in Next.js? Me trying to rest in a bed: Yes, but now I have JS fatigue so shut up! My Brain: I saw an article about this new framework called Remix. Me: Eyes go suddenly wide open, I have to check it out RIGHT NOW!"
          />
        </Link>
        <PostHeading id='remix'>
          What is Remix?
        </PostHeading>
        <Paragraph>
          For those who need a little bit of background here, <ExternalLink href='https://remix.run'>Remix</ExternalLink> is a new React.js based meta-framework. If you are unfamiliar with metaframeworks in the frontend world, simply put they are
          technologies built on top of existing frameworks like React or Svelte, extending them with additonal functionality to improve developer productivity.
          Common examples are steamlined routing, data handling and deployment.
          In our case Remix joined the group of metaframeworks that expand the scope of React into the server side, the familiy of full-stack web
          frameworks like Next.js, Gatsby, Redwood, Blitz.js and others. It's initially developed by two reputable programmers in the React space: <ExternalLink href='https://twitter.com/ryanflorence'>Ryan Florence</ExternalLink> and <ExternalLink href='https://twitter.com/mjackson'>Michael Jackson</ExternalLink> but
          the team is expanding with other huge names such as <ExternalLink href='https://twitter.com/kentcdodds'>Kent C. Dodds</ExternalLink>.
          How is Remix different from the existing solutions? What are its biggest selling points?
          It has many novel technical properties that make it exciting to work with and we will walk through each of them,
          but the main focus of this article will be discovering how the design choices of this framework can influence your project's financial performance.
          Because in the end that's how we all make decisions, right? :)
          <Quote>The main focus of this article will be discovering how the design choices of Remix can influence your project's financial performance.</Quote>
        </Paragraph>
        <PostHeading id='framework'>
          The core framework design
        </PostHeading>
        <Paragraph>
          Let's take a look at the fine grained technical details first. What are the defining characteristics of Remix?
          It's important to know because those make the most significant business-impact-difference when compared
          to alternative soltuions. Here's the list:
          <Flex justify='flex-start'>
            <UnorderedList pl='10px' mx='30px' my='15px' spacing={2} lineHeight={1.4}>
              <ListItem>
                <Text as='span' fontWeight='bold'>URL & layout based nested routing</Text> à la React Router v6. (supports both
                filesystem defined and custom routes)
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'>Built using- and to encourage the use of web standards</Text> in the client and on the server as well.
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'>Request handler backend architecture</Text> works as an HTTP
                request handler instead of a full web server
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'>Embracing the client/server model</Text> it renders on the server and hydrates in the browser,
                it's also capable of handling data writes/mutations with the native &lt;form /&gt; functionality of the browser and enhancing it
                with JS for optimistic UI updates.
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'>UI based code colocation</Text> you can implement the loading, transforming, updating and displaying
                of data in the same file. This seems to be a natural extension of the <ExternalLink href='https://adactio.com/journal/14103'>separation of concerns by functionality</ExternalLink> as we progress to the full-stack world.
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'>Automatic route APIs</Text> the routes can automatically handle their data transport between client and
                server without any development effort. Special cases are handled out of the box like race conditions, request cancellation, overfetching
                and errors.
              </ListItem>
            </UnorderedList>
          </Flex>
          Here are the most significant benefits of these choices for the users and the developers:
          <Flex justify='flex-start'>
            <UnorderedList pl='10px' mx='30px' my='15px' spacing={2} lineHeight={1.4}>
              <ListItem>
                The server knows the full UI composition of a page before rendering. Based on that info it can load all the data of every nested
                route in parallel. (Fetch, Then Render strategy) It can automatically prefetch resources and pages before user interaction,
                and can selectively handle only the components that will differ after navigation. All this leads to drastically reduced network payload.
              </ListItem>
              <ListItem>
                Remix can automatically keep all of the nested routes' data in sync after mutations by knowing about their dependencies and when to revalidate
                them.
              </ListItem>
              <ListItem>
                Remix apps can offer meaningul but somewhat basic functionality without using any client side JavaScript. Users with JS
                disabled can still interact with the site.
              </ListItem>
              <ListItem>
                Remix can run at the Edge (no, not the U2 guy) in V8 and Node.js environments and there are plans to support even more.
                This way it's distributed globally, close to the users and can utilize the modern web infrastructure to its fullest.
                Also vendor-lockin is less of an issues until you start integrating platform specific features.
              </ListItem>
              <ListItem>
                Developers don't need to learn new ways for doing standard tasks. Form handling, accessibility, HTTP requests and responses
                all work as coverd at <ExternalLink href='https://developer.mozilla.org/en-US/'>MDN</ExternalLink>.
              </ListItem>
            </UnorderedList>
          </Flex>
        </Paragraph>
        <PostHeading id='review'>
          The review method
        </PostHeading>
        <Paragraph minorNext>
          We are going to give a score to Remix. What would be the point of using an analysis framework if it couldn't measure and quantify the "goodness" of something?
          It won't be some willy-nilly X/100 rating. <b>Objective</b> is the keyword around here. Following the Full Context method we will evalute the
          effects of Remix over the "Financial API" or the "5 currencies" using a metric called "Impact Points". Let me briefly explain what are these weird things if you are not familiar with the system.
          Hang in there! Soon it will be all about Remix I promise.
        </Paragraph>
        <Paragraph >
          <b>Financial API</b>: The developers' gateway to influencing the financial results of a project.
          It consists of 5 elements that define how well a product will do in terms of
          profit and can be influenced by the tools we use. On the roadmap, I call them "currencies" as we can "exchange" these for
          improved financial gains. One of the main goals of this review is to find out exactly how well can Remix deliver them.
          <Quote>One of the main goals of this review is to identify the influence of Remix over the Financial API</Quote>
          <Flex justify='flex-start'>
            <UnorderedList pl='0px' mx='30px'  spacing={2} lineHeight={1.3} >
              <ListItem>
                <Text as='span' fontWeight='bold'>Business Opportunity</Text>: The ability to realize the envisioned
                product/feature and getting it in front of the users.
                {/* In other words, how well the technology supports your use-case. */}
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'>Customer Experience</Text>: How much your (even just potential)
                customers like the product and your company/brand.
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'>Productivity</Text>: How efficiently can the developers work on your project.
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'>Utilization</Text>: What portion of the available resources (developer capacity, hardware, software, budget, etc...)
                is used.
              </ListItem>
              <ListItem>
                <Text as='span' fontWeight='bold'>Costs</Text>: Costs directly related to technologies/tools like any kind of service or licence fees.
                There are cost factors in the other elements too, but those are handled separately.
              </ListItem>
            </UnorderedList>
          </Flex>
        </Paragraph>
        <Paragraph minorNext>
          It might not be obvious from this very basic explanation, but the nice thing about the Financial API is that it's all encompassing.
          It covers every possible way how the technical aspects of software development influence business results. At the end of the
          review I will summarize all the related metrics and factors that Remix can affect.
          <Quote noMb>At the end of the review I will summarize every business metric and factor that Remix can influence.</Quote>
        </Paragraph>
        <Paragraph minorNext>
          <b>Impact points</b>: An exponential scale of 1, 10, 100, 1000 that signifies the relative impact of some technical property over
          the elements of the Financial API. I will define the baselines for every API component as we go. Even though it will help you
          to understand the strengths and weaknesses of Remix in a given context, these scores are most beneficial when used for comparing alternative
          solutions to your problems.
        </Paragraph>
        <Paragraph>
          <b>Code to Money Roadmap</b>: It's simply a tour around the software development lifecycle that
          highlights the connections between each stage and the elements of the Financial API. It also gives you
          a practical checklist for every step about the related sofware engineering concerns. That's why
          we can follow it to evaluate the impact of Remix over every aspect of software development and
          give it an as close-to-objective as possible final score.
          Thanks for sticking with me for all the introduction, now let's get started for real!
        </Paragraph>
        <PostHeading id='idea' mt='15px'>
          Stage 1: Business Idea
        </PostHeading>
        <ImageWrapper>
          <Image layout='fill' src='/blog/remix/idea2.jpg' objectFit='cover' objectPosition='0 -177px'/>
          <Flex pos='relative' zIndex='2' margin='0 auto'>
            <Image className='svg' width='90px' height='90px' src='/blog/remix/idea.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution>Photo by <a href="https://unsplash.com/@flo_?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Floriane Vita</a> on <a href="https://unsplash.com/?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Unsplash</a></ImageContribution>
        <Paragraph minorNext>
          <b>Description</b>: The main delivery goal of the project. On the most fundamental level it's a product idea,
          a solution to a real-world problem. In an established project it means new features and improvements.
          The most relevant technical question is: What are the software qualities our product should have to create
          the best solution out there? (Problem focus)
        </Paragraph>
        <Paragraph minorNext>
          <b>Remix</b>: By now, you all know that Remix is a tool to deliver
          full-stack web based sofware (apps or sites). You could definitely use it as "only" a server
          and there are some <ExternalLink href='https://remix.run/docs/en/v1/guides/resource-routes'>documented uses</ExternalLink> for
          that, but it's not the point of the framework. So stating the obvious, it's made to create online products.
          The interesting part is to find out which are the business cases Remix is most suited for. We will identify them
          as we walk down the road.
        </Paragraph>
        <Paragraph minorNext>
          From the point of view of this stage, Remix is capable of providing the basic business opportunity for any web based project.
          On a sidenote, this means it will be used for any kind of web based project, even those it's not the best match for.
          This is not necessarily a bad thing, often this leads to innovation within an ecosystem.
        </Paragraph>
        <Paragraph minorNext>
          Where Remix doesn't give you any specialized help are projects that focus on more than HTML content.
          Think in-browser games, data visualization or applications with lots of client-side logic like spreadsheet or rich text editors.
          Another out of focus area is purely backend products. Good examples are API-as-a-service businesses like Stripe, Cloudinary, etc... 
          This is not a criticism of the framework, it's just defining its scope. Plus this is in-line with the standard
          features of frameworks of this category.
        </Paragraph>
        <Paragraph minorNext>
          Thanks to fully supporting edge infrastructure and operating as a server it's a powerful tool to serve
          highly dynamic data to the users. This strength comes in handy for projects that do a lot of
          location-based customization like A/B testing, serving personalized ads or simply Internationalization,
          even if otherwise all the site is a landing page. It's archnitecture is also a good fit for apps mostly
          behind authenticaton where you have to ensure each pageview is done by a logged in user.
        </Paragraph>
        <Paragraph minorNext>
          But this approach makes Remix a not particularly good fit for public, mostly static and rarely updated content.
          (Rare means, the the frequency of deployments doesn't lead to costs comparable to operating a Remix based project.)
          It can serve these as well with no problem, and beacuse Remix is marketing for developers it will surely be used for these
          kinds of projects, but it's strengths can't really shine there. Alternative solutions can offset some of the
          downsides of Remix we will discover a few more stages further.
        </Paragraph>
        <Paragraph>
          As a minor plus for business opportunities, its capability to work without JS can make it desirable in
          the narrow domain of online privacy centered products where your users are more likely to visit you with JS disabled.
        </Paragraph>
        <SubScore data={stage1score}/>
        <PostHeading id='strategy' mt='15px'>
          Stage 2: Business Vision & Mission & Strategy
        </PostHeading>
        <ImageWrapper>
          <Image layout='fill' src='/blog/remix/strategy1.jpg' objectFit='cover' objectPosition='0 -215px'/>
          <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px'>
            <Image className='svg' width='90px' height='90px' src='/blog/remix/strategy.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution><a href='https://www.freepik.com/photos/people' target='_blank'>People photo created by tirachardz - www.freepik.com</a></ImageContribution>
        <Paragraph minorNext>
          <b>Description</b>: The long and middle-term goals of the company. Our interest is at the strategy level. The most important
          factors we should gather here are: The specific user types/groups we are targeting right now and what makes each of them happy?
          We should then further infer the necessary technical properties to reach and satisfy them. (Customer satisfaction focus)
          The other, usual components of IT strategy are specific goal to increase revenue or decrease costs.
          We should understand the high level technical factors that play into each.
        </Paragraph>
        <Paragraph minorNext>
          <b>Remix</b>:The relevant characteristics of Remix in this regard are that it's built to leverage edge technology
          and it's focus on providing as-fast-as-possible loading speeds. Why?
          Because your business should be able to benefit from these to realize the most significant benefits of using Remix. 
        </Paragraph>
        <Paragraph minorNext>
          If your customer base is strictly located in a geographical region that one or two data centers can typically cover,
          it doesn't make any sense to deploy your site around the world. This includes projects for any kind of local businesses and
          organizations, or even national corporations and governments in smaller countries but also company internal tools.
        </Paragraph>
        <Paragraph minorNext>
          So Remix really shines on projects that serve a geographically large area, the best if it's a global product.
          Ideally your business should be able to financially benefit from the fast loading speed of your site.
          While it's generally a good thing for any web product, there are businesses especially sensitive in this regard.
          Good examples are global e-commerce sites, primarily engagement based products (offering valuable information to
          the visitors while operating from ad-based revenue: news, social-media, blogs, reviews, etc...)
          or really any world-class brand that can't afford to lose face with a poor user experience.
        </Paragraph>
        <Paragraph minorNext>
          If some of your user base will be located in 3rd world countires or in general somewhere with low quality internet access
          the reduced network payload and reduced latency provided by Remix at the edge will support your customers very well.
        </Paragraph>
        <Paragraph minorNext>
          When the stategy involves improving customer experience, user engagement, of similar fine-grained metrics like conversion-rate,
          products can usually benefit from the snappy loading or optimistic UI updates Remix can help you deliver. 
        </Paragraph>
        <Paragraph minorNext>
          On the other hand when the strategic goals include optimizing production costs, Remix, simply because it's relatively
          new is a risky choice. We have no examples how it works out at scale in large organizations. However by the end of the review
          you will have a general sense about the likely outcomes.
        </Paragraph>
        <SubScore data={stage2score}/>
        <PostHeading id='orgproc'>
          Stage 3: Organization & Processes
        </PostHeading>
        <ImageWrapper>
          <Image layout='fill' src='/blog/remix/org1.jpg' objectFit='cover' objectPosition='0 -212px'/>
          <Flex pos='relative' zIndex='2' margin='0 auto'>
            <Image className='svg' width='90px' height='90px' src='/blog/remix/org.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution>Photo by <a href="https://unsplash.com/@hugorrocha?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Hugo Rocha</a> on <a href="https://unsplash.com/s/photos/sticky?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Unsplash</a></ImageContribution>
        <Paragraph>
          Until I became a lead developer - maybe in part thanks to my inexperience - I really liked these articles. I lacked the self-reflection and wider perspective
          that shines a different light on these reviews. They often end with the seemingly wise conclusions. "There's no best tool. They have different pros and cons
          and you need to pick the right one for the job." When I finally had the responsibility to pick the right one for a job with major money on the line, I started to wonder.
          How can I explain to the stakeholders which one is the right one <b>in our situation</b>? None of these articles hint at the <b>benefits</b> those
          technical properties bring to the table from the business point of view. How am I supposed to tell if React or Vue will offer a better user experience for our target audience?
          Or how would they affect our release performance? How much faster will we resolve production issues if we use AWS DynamoDB vs our own hosted PostgreSQL database?
          And how much would that improve our overall customer satisfaction?
          Nothing that interested the people I had to sell my ideas to was outlined directly in these articles.
        </Paragraph>
        <PostHeading id='product'>
          Stage 4: Product Strategy
        </PostHeading>
        <ImageWrapper>
          <Image layout='fill' src='/blog/remix/product11.jpg' objectFit='cover' objectPosition='0 -153px'/>
          <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px'>
            <Image className='svg' width='90px' height='90px' src='/blog/remix/product.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution><a href='https://www.freepik.com/vectors/infographic' target='_blank'>Infographic vector created by freepik - www.freepik.com</a></ImageContribution>
        <Paragraph>
          Until I became a lead developer - maybe in part thanks to my inexperience - I really liked these articles. I lacked the self-reflection and wider perspective
          that shines a different light on these reviews. They often end with the seemingly wise conclusions. "There's no best tool. They have different pros and cons
          and you need to pick the right one for the job." When I finally had the responsibility to pick the right one for a job with major money on the line, I started to wonder.
          How can I explain to the stakeholders which one is the right one <b>in our situation</b>? None of these articles hint at the <b>benefits</b> those
          technical properties bring to the table from the business point of view. How am I supposed to tell if React or Vue will offer a better user experience for our target audience?
          Or how would they affect our release performance? How much faster will we resolve production issues if we use AWS DynamoDB vs our own hosted PostgreSQL database?
          And how much would that improve our overall customer satisfaction?
          Nothing that interested the people I had to sell my ideas to was outlined directly in these articles.
        </Paragraph>
        <PostHeading id='design'>
          Stage 5: Product Design
        </PostHeading>
        <ImageWrapper overlay='#00000066'>
          <Image layout='fill' src='/blog/remix/design2.jpg' objectFit='cover' objectPosition='0 0'/>
          <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px'>
            <Image className='svg' width='90px' height='90px' src='/blog/remix/design.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution>Photo by <a href="https://unsplash.com/@themephotos?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Theme Photos</a> on <a href="https://unsplash.com/s/photos/design?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Unsplash</a></ImageContribution>
        <Paragraph>
          Until I became a lead developer - maybe in part thanks to my inexperience - I really liked these articles. I lacked the self-reflection and wider perspective
          that shines a different light on these reviews. They often end with the seemingly wise conclusions. "There's no best tool. They have different pros and cons
          and you need to pick the right one for the job." When I finally had the responsibility to pick the right one for a job with major money on the line, I started to wonder.
          How can I explain to the stakeholders which one is the right one <b>in our situation</b>? None of these articles hint at the <b>benefits</b> those
          technical properties bring to the table from the business point of view. How am I supposed to tell if React or Vue will offer a better user experience for our target audience?
          Or how would they affect our release performance? How much faster will we resolve production issues if we use AWS DynamoDB vs our own hosted PostgreSQL database?
          And how much would that improve our overall customer satisfaction?
          Nothing that interested the people I had to sell my ideas to was outlined directly in these articles.
        </Paragraph>
        <PostHeading id='software'>
          Stage 6: Sofware Design
        </PostHeading>
        <ImageWrapper overlay='#00000087'>
          <Image layout='fill' src='/blog/remix/software1.jpg' objectFit='cover' objectPosition='0 -164px'/>
          <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px'>
            <Image className='svg' width='90px' height='90px' src='/blog/remix/software.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution><a href='https://www.freepik.com/photos/methodology' target='_blank'>Methodology photo created by rawpixel.com - www.freepik.com</a></ImageContribution>
        <Paragraph>
          Until I became a lead developer - maybe in part thanks to my inexperience - I really liked these articles. I lacked the self-reflection and wider perspective
          that shines a different light on these reviews. They often end with the seemingly wise conclusions. "There's no best tool. They have different pros and cons
          and you need to pick the right one for the job." When I finally had the responsibility to pick the right one for a job with major money on the line, I started to wonder.
          How can I explain to the stakeholders which one is the right one <b>in our situation</b>? None of these articles hint at the <b>benefits</b> those
          technical properties bring to the table from the business point of view. How am I supposed to tell if React or Vue will offer a better user experience for our target audience?
          Or how would they affect our release performance? How much faster will we resolve production issues if we use AWS DynamoDB vs our own hosted PostgreSQL database?
          And how much would that improve our overall customer satisfaction?
          Nothing that interested the people I had to sell my ideas to was outlined directly in these articles.
        </Paragraph>
        <PostHeading id='implementation'>
          Stage 7: Implementation & QA
        </PostHeading>
        <ImageWrapper >
          <Image layout='fill' src='/blog/remix/impl2.jpg' objectFit='cover' objectPosition='0 -264px'/>
          <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px'>
            <Image className='svg' width='90px' height='90px' src='/blog/remix/implementation.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution>Photo by <a href="https://unsplash.com/@israelandrxde?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Israel Andrade</a> on <a href="https://unsplash.com/?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Unsplash</a></ImageContribution>
        <Paragraph>
          Until I became a lead developer - maybe in part thanks to my inexperience - I really liked these articles. I lacked the self-reflection and wider perspective
          that shines a different light on these reviews. They often end with the seemingly wise conclusions. "There's no best tool. They have different pros and cons
          and you need to pick the right one for the job." When I finally had the responsibility to pick the right one for a job with major money on the line, I started to wonder.
          How can I explain to the stakeholders which one is the right one <b>in our situation</b>? None of these articles hint at the <b>benefits</b> those
          technical properties bring to the table from the business point of view. How am I supposed to tell if React or Vue will offer a better user experience for our target audience?
          Or how would they affect our release performance? How much faster will we resolve production issues if we use AWS DynamoDB vs our own hosted PostgreSQL database?
          And how much would that improve our overall customer satisfaction?
          Nothing that interested the people I had to sell my ideas to was outlined directly in these articles.
        </Paragraph>
        <PostHeading id='delivery'>
          Stage 8: Delivery
        </PostHeading>
        <ImageWrapper lessBlur>
          <Image layout='fill' src='/blog/remix/dv18.jpg' objectFit='cover' objectPosition='0 -119px'/>
          <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px'>
            <Image className='svg' width='90px' height='90px' src='/blog/remix/delivery.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution><a href='https://pixabay.com/illustrations/monitor-binary-binary-system-1307227/' target='_blank'>Binary System image from pixabay.com</a></ImageContribution>
        <Paragraph>
          Until I became a lead developer - maybe in part thanks to my inexperience - I really liked these articles. I lacked the self-reflection and wider perspective
          that shines a different light on these reviews. They often end with the seemingly wise conclusions. "There's no best tool. They have different pros and cons
          and you need to pick the right one for the job." When I finally had the responsibility to pick the right one for a job with major money on the line, I started to wonder.
          How can I explain to the stakeholders which one is the right one <b>in our situation</b>? None of these articles hint at the <b>benefits</b> those
          technical properties bring to the table from the business point of view. How am I supposed to tell if React or Vue will offer a better user experience for our target audience?
          Or how would they affect our release performance? How much faster will we resolve production issues if we use AWS DynamoDB vs our own hosted PostgreSQL database?
          And how much would that improve our overall customer satisfaction?
          Nothing that interested the people I had to sell my ideas to was outlined directly in these articles.
        </Paragraph>
        <PostHeading id='operation'>
          Stage 9: Operation
        </PostHeading>
        <ImageWrapper >
          <Image layout='fill' src='/blog/remix/operation2.jpg' objectFit='cover' objectPosition='0 -156px'/>
          <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px'>
            <Image className='svg' width='90px' height='90px' src='/blog/remix/operation.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution><a href='https://www.freepik.com/vectors/internet' target='_blank'>Internet vector created by macrovector - www.freepik.com</a></ImageContribution>
        <Paragraph>
          Remix can act as it's own CDN which means it's you who has to operate a CDN. Of course most of it is automated by the infrastructure providers
          but nonetheless it's another consideration you have to handle.
          
          It's most powerful at serving high-traffic sites, as the benefits of the edge are diminishing if your user base is consistently small.

          Until I became a lead developer - maybe in part thanks to my inexperience - I really liked these articles. I lacked the self-reflection and wider perspective
          that shines a different light on these reviews. They often end with the seemingly wise conclusions. "There's no best tool. They have different pros and cons
          and you need to pick the right one for the job." When I finally had the responsibility to pick the right one for a job with major money on the line, I started to wonder.
          How can I explain to the stakeholders which one is the right one <b>in our situation</b>? None of these articles hint at the <b>benefits</b> those
          technical properties bring to the table from the business point of view. How am I supposed to tell if React or Vue will offer a better user experience for our target audience?
          Or how would they affect our release performance? How much faster will we resolve production issues if we use AWS DynamoDB vs our own hosted PostgreSQL database?
          And how much would that improve our overall customer satisfaction?
          Nothing that interested the people I had to sell my ideas to was outlined directly in these articles.
        </Paragraph>
        <PostHeading id='feedback'>
          Stage 10: Feedback
        </PostHeading>
        <ImageWrapper >
          <Image layout='fill' src='/blog/remix/feedback.jpg' objectFit='cover' objectPosition='0 -72px'/>
          <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px'>
            <Image className='svg' width='90px' height='90px' src='/blog/remix/feedback.svg' />
          </Flex>
        </ImageWrapper>
        <ImageContribution><a href='https://www.freepik.com/vectors/label' target='_blank'>Label vector created by freepik - www.freepik.com</a></ImageContribution>
        <Paragraph>
          Until I became a lead developer - maybe in part thanks to my inexperience - I really liked these articles. I lacked the self-reflection and wider perspective
          that shines a different light on these reviews. They often end with the seemingly wise conclusions. "There's no best tool. They have different pros and cons
          and you need to pick the right one for the job." When I finally had the responsibility to pick the right one for a job with major money on the line, I started to wonder.
          How can I explain to the stakeholders which one is the right one <b>in our situation</b>? None of these articles hint at the <b>benefits</b> those
          technical properties bring to the table from the business point of view. How am I supposed to tell if React or Vue will offer a better user experience for our target audience?
          Or how would they affect our release performance? How much faster will we resolve production issues if we use AWS DynamoDB vs our own hosted PostgreSQL database?
          And how much would that improve our overall customer satisfaction?
          Nothing that interested the people I had to sell my ideas to was outlined directly in these articles.
        </Paragraph>
        <Paragraph>
          Possible downsides
          <Flex justify='flex-start'>
            <UnorderedList pl='10px' mx='30px' my='15px' spacing={2} lineHeight={1.4}>
              <ListItem>
                Your data handling is now tightly coupled to your url structure if you want to take advantage of every
                optimization Remix provides. This might have consequences we did not fully explore yet.
              </ListItem>
              <ListItem>
                Costs: running at the edge and servig cached content from a DB creates execution costs. static resources served from a CDN doesn't.
              </ListItem>
              <ListItem>
                Fine grained client side logic: Using Redux is discouraged which is all right until most of your data
                lives on the server (CRUD et al) so the build-in loader/action functions can take care of them.
                I'm not sure how much you actually <ExternalLink href='https://remix.run/docs/en/v1/guides/data-loading#data-libraries'>lose out</ExternalLink> of
                the optimization Remix provides if you still add Redux or similiar solutions into "the mix".
                Because client-side logic heavy apps will need them, it's nice to organize even those state transitions around
                state management for easy understandability.
                Does this mean Remix is best suited for CRUD-like apps?
              </ListItem>
              <ListItem>
                Scalability of form based data handling. Forms can and ofthen get very complex. How does the automatic handling
                works out in that case?
              </ListItem>
            </UnorderedList>
          </Flex>
        </Paragraph>
        <Paragraph>
          Important Metircs
          <Flex justify='flex-start'>
            <UnorderedList pl='10px' mx='30px' my='15px' spacing={2} lineHeight={1.4}>
              <ListItem>
                Click through and conversion rate
              </ListItem>
              <ListItem>
                Usability
              </ListItem>
            </UnorderedList>
          </Flex>
        </Paragraph>
        <PostHeading id='summary'>
          Summary
        </PostHeading>
        <Paragraph>
          Best suited for global startups.
        </Paragraph>
        <Link href="https://imgflip.com/i/64e0m0" mb='35px'>
          <img src="https://i.imgflip.com/64e0m0.jpg" title="Brace yourselves meme adopted to Remix"/>
        </Link>
      </>
    </PostLayout>
  )
}

const svg = "PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMDAgMTY4Ij48ZGVmcy8+PHBhdGggZmlsbD0iIzMzNGMzNiIgZD0iTTAgMGgzMDB2MTY4SDB6Ii8+PGcgZmlsbC1vcGFjaXR5PSIuNSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLjYgLjYpIHNjYWxlKDEuMTcxODgpIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNzIuNyA1NGwxMTcgMi0uNCAyNi0xMTctMnoiLz48ZWxsaXBzZSBjeD0iMTUxIiBjeT0iMTE4IiBmaWxsPSIjMTkwMDE0IiByeD0iMjU1IiByeT0iMzgiLz48ZWxsaXBzZSBjeD0iMTI2IiBjeT0iMzEiIGZpbGw9IiMxZDAyMTkiIHJ4PSIyNTUiIHJ5PSIyOSIvPjxwYXRoIGZpbGw9IiNlOGYxZGUiIGQ9Ik0xODkgNzhMNjUgNDVsMjUgMzV6Ii8+PGNpcmNsZSByPSIxIiBmaWxsPSIjMTYwYjE1IiB0cmFuc2Zvcm09Im1hdHJpeCgtMTguNjAzMDUgMzkuMTc3OTIgLTMzLjkxNzE4IC0xNi4xMDUwNiAzMi43IDU0LjMpIi8+PHBhdGggZmlsbD0iI2ZmY2RkYiIgZD0iTTE4MC4yIDY3LjFsLTE4LjktMTYuMy0yNSAxNC41IDUzIDE2LjR6Ii8+PGVsbGlwc2UgY3g9IjIzMCIgY3k9IjcwIiBmaWxsPSIjMWQwMjE2IiByeD0iNDciIHJ5PSIxNyIvPjxwYXRoIGZpbGw9IiM5YWMxZmEiIGQ9Ik05NS44IDgwLjlsLTI0IDEuMi0xLjYtMzEgMjQtMS4yeiIvPjxlbGxpcHNlIGN4PSI1OSIgY3k9IjYxIiBmaWxsPSIjMDAwMTE1IiByeD0iMzAiIHJ5PSI0Ii8+PHBhdGggZmlsbD0iIzFlMWYxZCIgZD0iTTk2IDU4TDc2LTE2bDg0IDc0eiIvPjxwYXRoIGZpbGw9IiM1YzAwMjkiIGQ9Ik0xNzEuNyA3MC45bC01LjItMjIuNS0xLjcgMzMuNSA4LTl6Ii8+PHBhdGggZmlsbD0iIzNiMjQwMCIgZD0iTTE0OC42IDg4LjhsLTYgLjMtMS4yLTIyIDYtLjJ6Ii8+PC9nPjwvc3ZnPg=="