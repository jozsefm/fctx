import { ListItem, Flex, UnorderedList, Image as ChakraImage, Text } from '@chakra-ui/react'
import { Paragraph } from 'components/blog/PostElements'
import Image from 'next/image'
import { stage6score } from 'constants/scores/remix'
import { Code, ExternalLink, ImageContribution, ImageWrapper, SoftwareDescription, SubScore, ulMr } from 'components/reviews/common'
import { remixUpdates } from './updates'

export default function Software() {
  return (
    <>
      <ImageWrapper overlay='#00000087'>
        <Image priority layout='fill' src='/img/blog/remix/software1.jpg' objectFit='cover' objectPosition='0 51%'/>
        <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px' align='center'>
          <ChakraImage className='svg' width='90px' height='90px' src='/img/blog/remix/software.svg' />
        </Flex>
      </ImageWrapper>
      <ImageContribution><a href='https://www.freepik.com/photos/methodology' target='_blank'>Methodology photo created by rawpixel.com - www.freepik.com</a></ImageContribution>
      <SoftwareDescription />
      <Paragraph minorNext id='architectural-concerns'>
        <b>Architectural concerns</b>: Let's explore what are the architectural limitations or considerations that Next.js imposes on your software design.
        If you work on a large-scale project, chances are you run multiple applications from the same top-level domain and you need to
        support i18n. Well, that's a hard situation for Next.js!
        <Text mt='25px'>
          The first culprit is the router again, Dhanraj Padmashali <ExternalLink href='https://twitter.com/psygik'>
            @psygik
          </ExternalLink> wrote about it in
          detail <ExternalLink href='https://dhanrajsp.me/blog/the-troubles-with-nextjs#_next-and-cdn'>
          here
          </ExternalLink>.
          In summary it's currently <s>not possible</s> <i>hacky</i> to run multiple Next.js apps under the same domain if their url paths contain
          a language code prefix <i>(read: starts with site.com/en)</i>.
        </Text>
        <Text mt='25px'>
          The community created some workarounds to escape this limitation but you need to be mindful to
          either <ExternalLink href='https://github.com/vercel/next.js/discussions/25681#discussioncomment-2026813'
          >monkey patch
          </ExternalLink> the <Code>next/router</Code> or
          add an <ExternalLink href='https://github.com/vercel/next.js/discussions/25883#discussioncomment-2155780'>
            app wide middleware
          </ExternalLink> to rewrite the URL or use
          even more <ExternalLink href='https://github.com/vercel/next.js/discussions/17078#discussioncomment-387358'>
            drastic measures
          </ExternalLink>.
        </Text>
        <Text mt='25px'>
          Dhanraj also points out that if your whole application lives under a path of a larger site
          eg: <Code>site.com/cool-apps/next-app</Code> that gets internally proxied to another URL and the app uses dynamic route parameters for SSR'd pages
          eg: <Code>/next-app/users/beastmaster64</Code> it will die on <Code>_next/data</Code> requests as that folder
          doesn't respect the <Code>assetPrefix</Code> nor the <Code>basePath</Code> values. Yes, complicated but not uncommon.
          There's a workaround in the linked article, but it's again, rather <i>hacky</i>. Keep this in mind while planning your architecture.
        </Text>
      </Paragraph>
      <Paragraph minorNext id='scaling-concerns'>
        <b>Scaling concerns</b>: If you host Next.js yourself and do multi-instance scaling, ISR won't be
        your best friend. Each instance will have its own cache for the generated pages. If your load-balancer
        is not using <ExternalLink href='https://www.imperva.com/learn/availability/sticky-session-persistence-and-cookies/'>
          sticky sessions
        </ExternalLink> that means trouble. Depending on the status of the regenration process on each node the visitor can be served
        both stale and up-to-date content during the same sessions. Auch, that can lead to catastrophic user experiences.
        <Text mt='25px'>
          The <ExternalLink href='https://nextjs.org/blog/next-12-1#on-demand-incremental-static-regeneration-beta'>
            on-demand ISR
          </ExternalLink> that just got released in beta can help in minimizing this risk, but complicates both your codebase and your operational
          processes quite a lot.
          <br />
          <br />
          <b>TODO</b>: Describe Next Boost and how it can help if your cache to a common Redis instance. 
        </Text>
      </Paragraph>
      

      <Paragraph update={remixUpdates[1]} minorNext>
        <b>Migration</b>: Describe how to do migartion to Next.js
        
      </Paragraph>
      <SubScore data={stage6score}/>
    </>
  )
}