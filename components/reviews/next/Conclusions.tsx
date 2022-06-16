import { Paragraph } from 'components/blog/PostElements'
import 'react-medium-image-zoom/dist/styles.css'
import { ExternalLink } from '../common'

const endMb = {
  base: '25px',
  md: '0'
}

export default function Conclusions() {
  return (
    <>
      <Paragraph minorNext>
        In summary, Next.js is a buletproof choice for all web projects. It's hard to find any meaningful criticism of it. Of course
        it won't help with things it was not meant to do like data visualization, animation or other highly interactive stuff. It provides limited help
        on the backend side. Frameworks such as <ExternalLink href='https://blitzjs.com/'>Blitz.js</ExternalLink> offer way more tools to
        ease everyday development tasks of that part.
        It also has <ExternalLink href='https://github.com/vercel/next.js/issues?q=is%3Aissue+is%3Aopen+sort%3Acomments-desc'>
          more than 1k
        </ExternalLink> open issues on GitHub but that's a standard ammount for these type of tools. Finally there are certain limitations to its
        router that can only be solved by using SSR, as you might have learned from the SingleStore post in the Business Opportunity section,
        combine it with no real need for the rendering modes Next provides you might end up in a similar situation and decide against it.
        Besides these, I have no other complaints. Contrast it with the
        best-of-class support by Vercel and the wider community <i>(collaboration with teams at Google and Facebook...)</i>,
        constant innovation driving state-of-the-art frontend development practices and all the benefits we covered in the review and I believe my conclusion is clearly justified.
        It makes a lot of financial sense to use it for all but the smallest of projects.
        It's greatest strength is the level of developer productivity it provides together with significant customer experience improvements.
        If your product plans for the long run and will <i>(or already had)</i> scale<i>(d)</i> up organization wise it's one of the top frameworks to choose today.
      </Paragraph>
      <Paragraph>
        With this I conclude the second ever full context review! How was it? Let me know in the comments! I appreciate any and all feedback as I plan
        to improve the review format for delivering more insights in a more engaging way.
        If you would like to read a similar review of some other technology, let me know that as well. Thanks and keep safe Everyone!
      </Paragraph>
    </>
  )
}