import { ListItem, Flex, UnorderedList, Image as ChakraImage, Text } from '@chakra-ui/react'
import { Paragraph, Quote } from 'components/blog/PostElements'
import Image from 'next/image'
import { stage7score } from 'constants/scores/remix'
import { Code, ExternalLink, ImageContribution, ImageWrapper, ImplementationDescription, SubScore, ulMr } from 'components/reviews/common'
import { remixUpdates } from './updates'

export default function Implementation() {
  return (
    <>
      <ImageWrapper >
        <Image priority layout='fill' src='/img/blog/remix/impl2.jpg' objectFit='cover' objectPosition='0 85%'/>
        <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px' align='center'>
          <ChakraImage className='svg' width='90px' height='90px' src='/img/blog/remix/implementation.svg' />
        </Flex>
      </ImageWrapper>
      <ImageContribution>Photo by <a href="https://unsplash.com/@israelandrxde?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Israel Andrade</a> on <a href="https://unsplash.com/?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target='_blank'>Unsplash</a></ImageContribution>
      <ImplementationDescription />
      <Paragraph minorNext>
        Next.js is the staple of an established frontend framework with huge focus on DX. It offers best-in-class support
        for nearly every aspect of software development. Let's see the details.
      </Paragraph>
      <Paragraph minorNext id='documentation'>
        <b>Documentation</b>: The <ExternalLink href='https://nextjs.org/docs/getting-started'>docs</ExternalLink> are very high quality.
        The information is categorized by features but also available in the form of API references.
        There's a standalone <ExternalLink href='https://nextjs.org/learn/foundations/about-nextjs'>tutorial</ExternalLink> section
        on their site that teaches using Next.js from the ground up.
        I really like this separation as when you become experienced and start to use the docs to simply look up how to do something
        the tutorial parts become "noise".
        <Text mt='25px'>
          There are less central topics covered in detail such as: migration, SEO, deployment, testing, security, internationalization, debugging,
          performance measurement, <ExternalLink href='https://nextjs.org/docs/going-to-production'>
            goin to production
          </ExternalLink>, upgrade guides and a lot more. <i>(Many of these are available under the <ExternalLink href='https://nextjs.org/docs/advanced-features/compiler'>
            Advanced Features
          </ExternalLink> menu point.)</i>
        </Text>
        <Text mt='25px'>
          A very handy functionality of their site is on the <ExternalLink href='https://nextjs.org/examples'>
            Examples
          </ExternalLink> page, where you can find official starter templates and exactly 301 example repositories showcasing how
          to integrate Next.js with most of the popular <i>(and many smaller)</i> tools and technologies used for JS/TS development.
          You can also browse them directly in their GitHub <ExternalLink href='https://github.com/vercel/next.js/tree/canary/examples'>
            repository
          </ExternalLink>.
        </Text>
      </Paragraph>
      <Paragraph minorNext id='community'>
        <b>Community</b>: You often need to find help for things not covered in the docs,
        or might want to learn from real life experience you don't yet have.
        This is the time to enter an online community.
        The best place to find other Next.js developers is either the
        official <ExternalLink href='https://github.com/vercel/next.js/discussions'>
          GitHub Discussions
        </ExternalLink> or the <ExternalLink href='http://nextjs.org/discord'>Discord channel</ExternalLink>.
        Both are packed with active and friendly people.
        <Text mt='25px'>
          As usual, StackOverflow has tons of questions tagged
          with <ExternalLink href='https://stackoverflow.com/questions/tagged/next.js'>[next.js]</ExternalLink>.
          The Reddit community over <ExternalLink href='https://www.reddit.com/r/nextjs'>r/nextjs</ExternalLink> is
          also a good place for finding information and news. Another great source of practical insights is
          the #nextjs <ExternalLink href='https://dev.to/t/nextjs'>dev.to topic</ExternalLink>.
        </Text>
      </Paragraph>
      <Paragraph minorNext id='learning'>
        <b>Learning material</b>: You have access to an enormous ammount of free and paid training material. For starters
        there are <ExternalLink href='https://www.youtube.com/results?search_query=nextjs&sp=CAM%253D'>
          YouTube series
        </ExternalLink> and standalone videos covering everything Next.js.
        Unsurprisingly Udemy is packed with <ExternalLink href='https://www.udemy.com/courses/search/?src=ukw&q=Next.js'>Next.js courses</ExternalLink> and
        if you prefer books <ExternalLink href='https://www.amazon.com/Next-js-Quick-Start-Guide-Server-side/dp/1788993667'>
          there
        </ExternalLink> <ExternalLink href='https://www.amazon.com/Real-World-Next-js-high-performance-applications-production/dp/180107349X'>
          are
        </ExternalLink> <ExternalLink href='https://leanpub.com/hands-on-nextjs'>
          some
        </ExternalLink> written about it. You can find good tutorials at <ExternalLink href='https://www.freecodecamp.org/news/search/?query=next.js'>
         FreeCodeCamp 
        </ExternalLink> as well. To sum it up, the available resources are some of the best for the frameworks of its kind.
        <Quote noMb>
          <>
            I just can't move on from here without mentioning <ExternalLink href='https://leerob.io/'>Lee Robinson's</ExternalLink> (- well known Next.js advocate I'm personally following for a few years -)
            own resource <ExternalLink href='https://github.com/vercel/next.js/discussions/29628'>
              collection
            </ExternalLink>.
          </>
        </Quote>
      </Paragraph>
      <Paragraph minorNext id='builtin-features'>
        <b>Built-in features</b>: What kind of pre-made functionalities does Next.js provide to help speeding up development?
        On the framework level you have support for optimizing image delivery
        with <ExternalLink href='https://nextjs.org/docs/api-reference/next/image'>next/imgage</ExternalLink> and for optimizing
        script loading behavior through <ExternalLink href='https://nextjs.org/docs/api-reference/next/script'>next/script</ExternalLink>.
        We already mentioned that you can easily build AMP pages
        using the <ExternalLink href='https://nextjs.org/docs/advanced-features/amp-support/introduction'>next/amp</ExternalLink> module.
        Then there are tools to support using <ExternalLink href='https://nextjs.org/docs/advanced-features/using-mdx'>MDX</ExternalLink> to create pages,
        to manually do <ExternalLink href='https://nextjs.org/docs/advanced-features/dynamic-import'>dynamic import</ExternalLink> of
        components, to create live updated <ExternalLink href='https://nextjs.org/docs/advanced-features/preview-mode'>previews</ExternalLink> of
        data coming from a headless CMS, <ExternalLink href='https://nextjs.org/docs/advanced-features/multi-zones'>
          deployment zones
        </ExternalLink>, <ExternalLink href='https://nextjs.org/docs/advanced-features/measuring-performance'>
          measuring web performance
        </ExternalLink>, <ExternalLink href='https://nextjs.org/docs/advanced-features/i18n-routing'>
          internationalized routing
        </ExternalLink>, automatic <ExternalLink href='https://nextjs.org/docs/advanced-features/codemods'>version upgrades</ExternalLink> using codemods
        and automatic <ExternalLink href='https://nextjs.org/docs/routing/introduction#linking-between-pages'>link prefetching</ExternalLink>.
        <Text mt='25px'>
          And by the way the core Next.js trio of Server, Compiler and CLI offers several benefits as well such as:
          compile time <ExternalLink href='https://nextjs.org/docs/basic-features/font-optimization'>
            font optimization
          </ExternalLink>, built-in support for <ExternalLink href='https://nextjs.org/docs/basic-features/environment-variables'>
            environment variables
          </ExternalLink>, injecting standard <ExternalLink href='https://nextjs.org/docs/basic-features/supported-browsers-features'>
            polyfills
          </ExternalLink>, page based <ExternalLink href='https://nextjs.org/docs/migrating/from-react-router#code-splitting'>
            code splitting
          </ExternalLink>, automatic <ExternalLink href='https://nextjs.org/docs/api-reference/next/link#disable-scrolling-to-the-top-of-the-page'>
            scroll restoration
          </ExternalLink>, code <ExternalLink href='https://nextjs.org/docs/advanced-features/compiler#minification'>
            minification
          </ExternalLink> alternatively by using SWC, an integrated <ExternalLink href='https://nextjs.org/docs/basic-features/eslint'>
            ESLint
          </ExternalLink> experience, <ExternalLink href='https://github.com/vercel/next.js/tree/canary/packages/next-bundle-analyzer'>
            bundle size
          </ExternalLink> analysis, replacing React with <ExternalLink href='https://github.com/vercel/next.js/tree/canary/examples/using-preact'>
            Preact
          </ExternalLink> and out-of-the-box support for <ExternalLink href='https://github.com/vercel/next.js/tree/canary/examples/with-web-worker'>
            WebWorkers
          </ExternalLink>.
        </Text>
        <Text mt='25px'>
          I don't exclude community provided features, they are there, waiting to be used, some even documented in the official docs,
          so they qualify to increase the impact of Next.js. There's a whole set
          of <ExternalLink href='https://nextjs.org/docs/authentication#authentication-providers'>
            authentication
          </ExternalLink> providers, a zero-congifuration plugin for turning any Next.js app into a <ExternalLink href='https://github.com/shadowwalker/next-pwa'>
            PWA
          </ExternalLink>. I found the <ExternalLink href='https://github.com/garmeeh/next-seo'>
            next/seo
          </ExternalLink> package extremely valuable and there are many libraries to help with <ExternalLink href='https://openbase.com/categories/js/best-next-js-sitemap-libraries'>
            sitemap generation
          </ExternalLink> for maximal SEO power. For your convenience there's support for universal <ExternalLink href='https://github.com/matthewmueller/next-cookies'>
            cookie handling
          </ExternalLink>, colocating your server side code with your UI similar to Remix.run with <ExternalLink href='https://next-runtime.meijer.ws/getting-started/1-introduction'>
            next-runtime
          </ExternalLink> by hijacking <Code>getServerSideProps</Code> and the list could go on for a while...
        </Text>
      </Paragraph>
      <Paragraph minorNext id='styling'>
        <b>Styling</b>: The recommended way of <ExternalLink href='https://remix.run/docs/en/v1/guides/styling#styling'>route based styling</ExternalLink> boils
        down to "managed" <Code>{'<link />'}</Code> tags generated by the route handler.
        This approach is a bit more tedious than the automatic CSS extraction and code-splitting some other frameworks provide
        but it still is a nice way to scope down your CSS to the minimum required for each view of your app. You also have greater control over the process.
        It's also in line with the web standards based design philosophy of Remix and has many technical benefits for site performance:
        <Flex justify='flex-start' my='10px'>
          <UnorderedList pl='0px' ml='30px' mr={ulMr}  spacing={2} lineHeight={1.3} >
            <ListItem>
              Stylesheets are cacheable in the browser and CDN and a style change doesn't break the cache of other resources nor the other way around.
            </ListItem>
            <ListItem>
              CSS can be downloaded in parallel with JS bundles and other assets.
            </ListItem>
            <ListItem>
              Styles can be selectively loaded/unloaded and prefetched based on the changing routes.
            </ListItem>
            <ListItem>
              You can use link media queries to deliver less CSS based on the client device type.
            </ListItem>
          </UnorderedList>
        </Flex>
        Support for CSS-in-JS tools is also there but in general they are less performant than the recommended way. <i>(Not because of Remix but their own nature.)</i> I
        would say this adds a minor overhead to the required implementation effort,
        especially if you go with one of the official convention
        of handling <ExternalLink href='https://remix.run/docs/en/v1/guides/styling#surfacing-styles'>shared styles</ExternalLink>, but has many benefits for the users.
        As Remix only supports native CSS in the framework, from a maintainability perspective, you are better off setting up a precompiler like Sass.
      </Paragraph>
      <Paragraph minorNext id='error-handling'>
        <b>Error handling</b>: The built-in support for <ExternalLink href='https://remix.run/docs/en/v1/guides/errors'>error handling</ExternalLink> makes it
        super easy to deal with both uncaught exceptions and expected errors.
        Remix automatically catches runtime exceptions for you on the server and in the browser and propagates them to the
        closest <ExternalLink href='https://remix.run/docs/en/v1/api/conventions#errorboundary'>ErrorBoundary</ExternalLink>.
        Whenever you throw a response, the app will go down the expected error path using the
        nearest <ExternalLink href='https://remix.run/docs/en/v1/api/conventions#catchboundary'>CatchBoundary</ExternalLink>.
        Both work as standard React error boundaries and the nicest thing Remix does with this pattern is scoping down the broken UI
        to the closest component that exported a Boundary. This is a great implementation of graceful degradation and helps
        to offer a better user experience with low development effort.
      </Paragraph>
      <Paragraph minorNext id='local-development'>
        <b>Local development</b>: Remix itself provides an efficient feedback loop with live-reloading both the server and client bundles
        but it comes with a few <ExternalLink href='https://remix.run/docs/en/v1/other-api/serve'>inconveniences</ExternalLink>, specifically
        about module-side effects remaining in place on the server after file changes. You might have to roll your own dev setup to restart the whole server
        when you need such side effects to rerun on code updates. Also notice that live reload is not HMR/fast refresh, all your in-browser state is
        lost after each update.
        To have live-reload with Sass, Less or any CSS precompiler, you need to manually set up a change watcher and direct the output into the project.
        Debugging the server code had some <ExternalLink href='https://gist.github.com/kiliman/a9d7c874af03369a1d105a92560d89e9'>quirks</ExternalLink> but
        seems to be working fine with the standard Node.js tools now.
        Based on the deployment target, however, your development experience can change considerably as you will depend on
        the quality of the tools they provide.
      </Paragraph>
      <Paragraph minorNext id='productivity'>
        <b>Productivity</b>: The much loved productivity booster TypeScript is also supported, but you need to <ExternalLink href='https://remix.run/docs/en/v1/guides/typescript'>manually</ExternalLink> add
        and run a type check step in your build process.
      </Paragraph>
      <Paragraph>
        Developer productivity will be initially set back thanks to the inevitable learning curve of a new framework,
        but for experienced React developers it will be quite minimal. There's a unique appeal of Remix for the non-react or even to
        non-js software engineers as it's usage and support of web standards makes it a <i>(somewhat)</i> easier switch than other SPA metaframeworks.
      </Paragraph>
      <Paragraph update={remixUpdates[2]}>
        Since publishing the article the development team released <ExternalLink href='https://remix.run/docs/en/v1/pages/stacks'>Remix Stacks</ExternalLink> a
        new feature of their CLI to automatically set up complete application stacks. It helps you get started super quick with new projects, saving time and effort
        on a usually boring and often error prone task. It's customizable to your own needs so the community will definitely put together many stacks, using popular tools.
      </Paragraph>
      <Paragraph minorNext>
        As a member of the React family, Remix gains a lot of productivity improvements for free.
        JSX, the nice declarative programming model for UI development, the out of the box performance of React.js and a rich ecosystem of complementary technologies
        such as the top-notch <ExternalLink href='https://github.com/facebook/react/tree/main/packages/react-devtools'>DevTools</ExternalLink>, excellent <ExternalLink href='https://reactjs.org/docs/test-utils.html'>unit testing</ExternalLink> support with Jest and React Testing Library (and more), <ExternalLink href='https://reactjs.org/docs/optimizing-performance.html#profiling-components-with-the-devtools-profiler'>performance profiler</ExternalLink> and <ExternalLink href='https://www.reactsight.com/'>UI composition visualization</ExternalLink>.
        The <ExternalLink href='https://reactcosmos.org/'>component driven development</ExternalLink> tools help to boost development efficiency at this stage as well.
        Any serious project benefits from documenting the codebase, React <ExternalLink href='https://www.docz.site/docs/introduction'>has</ExternalLink> <ExternalLink href='https://github.com/reactjs/react-docgen'>you</ExternalLink> <ExternalLink href='https://react-styleguidist.js.org/docs/documenting/'>covered</ExternalLink>.
        To enforce project standards, you can use the well established <ExternalLink href='https://eslint.org/'>ESLint</ExternalLink> and <ExternalLink href='https://prettier.io/'>Prettier</ExternalLink> or
        any solution compatible with your tooling.
      </Paragraph>
      <Paragraph minorNext>
        Depending on your choice of deployment infrastructure, the project can save a lot of development time utilizing the
        platform capabilities, like serverless functions to simplify BE code, highly automated CI/CD to remove the need of manual plumbing
        or automatic resource scaling according to traffic which is not cheap nor easy to implement, and the list goes on.
      </Paragraph>
      <Paragraph minorNext id='code-quality'>
        <b>Code quality</b>: Finally, from the code quality perspective, Remix only has minor but positive influence over a project thanks to its handling of
        code colocation across the client/server boundary. That makes it easier to see how the different parts of your app are connected and used.
      </Paragraph>
      <SubScore data={stage7score}/>
    </>
  )
}