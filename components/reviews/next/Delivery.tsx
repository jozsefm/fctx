import { Box, Flex, Image as ChakraImage, ListItem, Text } from '@chakra-ui/react'
import { Paragraph, PostList } from 'components/blog/PostElements'
import { DeliveryDescription, ExternalLink, ImageContribution, ImageWrapper, SubScore } from 'components/reviews/common'
import { stage8score } from 'constants/scores/remix'
import Image from 'next/image'

export default function Delivery() {
  return (
    <>
      <ImageWrapper lessBlur>
        <Image priority layout='fill' src='/img/blog/remix/dv18.jpg' objectFit='cover' objectPosition='0 35%'/>
        <Flex pos='relative' zIndex='2' margin='0 auto' right='-12px' align='center'>
          <ChakraImage className='svg' width='90px' height='90px' src='/img/blog/remix/delivery.svg' />
        </Flex>
      </ImageWrapper>
      <ImageContribution><a href='https://pixabay.com/illustrations/monitor-binary-binary-system-1307227/' target='_blank'>Binary System image from pixabay.com</a></ImageContribution>
      <DeliveryDescription />
      <Paragraph minorNext>
        The framework itself has very little direct influence over the performance of this stage, however the deployment targets it supports have, a lot.
        Let's take a look at the options:
      </Paragraph>
      <Paragraph minorNext id='delivery-methods'>
        <b>Delivery methods</b>: Next.js by itself supports 3 way of going to production.
        Static export, using the built-in, or a custom Node.js server. Then there are also specialized
        hosting providers that take a poor, helpless Next app, splice it open and rearrange its internals to make it work as a serverless application.
        <PostList minor noMb>
          <>
            <ListItem>
              <Box id='static' position='relative' top='-90px'/>
              <b>Static content</b>: If you can statically export your complete project then your hosting options are nearly unlimited.
              Check this <ExternalLink href='https://www.tnd.dev/tools/hosting-deployment/'>
                collection
              </ExternalLink> of JAMStack hosting providers by The New Dynamic if you need some ideas.
              This method has the lowest operational and maintenance costs, as well as the highest default security thanks to the
              low number of dynamic parts. However it simply can't fit every business case.
            </ListItem>
            <ListItem>
              <Box id='node' position='relative' top='-90px'/>
              <b>Node.js server</b>: You can use the production ready, official server that comes with the framework
              to server your app with the full feature set of Next.js. This is a safe approach considering long-time maintainability.
              You can also customize it and use your own Node.js backend framework which gives you more control over this part but also
              puts extra maintenance responsibility on you.
              <Text mt='10px'>
                Hosting them works the same and can be done as with any other Node.js server.
                Here are <ExternalLink href='https://www.codeinwp.com/blog/best-nodejs-hosting/'>
                  two
                </ExternalLink> <ExternalLink href='https://codeless.co/best-nodejs-hosting/'>
                  lists
                </ExternalLink> of providers, but you can always just containerize it using Docker and deploy to
                the <ExternalLink href='https://digital.com/best-web-hosting/docker/'>
                  countless
                </ExternalLink> services supporting that. I want to highlight two really cheap but high quality
                options: <ExternalLink href='https://dockerize.io/'>Dockerize</ExternalLink> which claims to be half the price of AWS while offering
                much faster deplyoment times and <ExternalLink href='https://dokku.com/'>Dokku</ExternalLink> your own, self hostable Heroku powered by Docker.
              </Text>
              <Text mt='10px'>
                There's a special case I really like, deploying on Render the zero DevOps cloud, CDN, CI/CD kind of beast <ExternalLink href='https://render.com/docs/deploy-nextjs-app'>
                  as a WebService
                </ExternalLink> that will host your Next.js app on the Node server way but with lots and lots of <ExternalLink href='https://render.com/docs/web-services'>
                  additional benefits
                </ExternalLink>.
              </Text>
              <Text mt='10px'>
                <i>Community guides</i>: I found quite a few insightful tutorials about deploying Next.js apps using Docker. If you are looking
                for help with that, or want to optimize your image I can recommend these articles: A <ExternalLink href='https://itnext.io/frontend-dockerized-build-artifacts-with-nextjs-9463f3da3362'>
                  basic tutorial
                </ExternalLink>, another with <ExternalLink href='https://blog.zack.computer/docker-containers-nodejs-nextjs#optimized'>
                  optimization techniques
                </ExternalLink> and finally one that also shows how to <ExternalLink href='https://steveholgado.com/nginx-for-nextjs/#nginx'>
                  set up NGINX
                </ExternalLink>.
              </Text>
            </ListItem>
            <ListItem>
              <Box id='serverless' position='relative' top='-90px'/>
              <b>Serverless</b>: This is the most interesting of all the possibilities. You can have "infinite" scalability and
              "zero" maintenance <i>(sometimes along with a large bill)</i> when adopting this approach.
              These are huge benefits and with the right providers Next.js can give you just that. We will dive deeper into the pros and cons
              of each option so let's do this a new paragraph.
            </ListItem>
          </>
        </PostList>
      </Paragraph>
      <Paragraph id='serverless-providers'>
        <b>Serverless providers</b>: There are 3 main contenders for hosting a Next.js app on a serverless way. Choosing between them
        is not necessarily easy so I will discuss what kinds of projects works best with each.
        <PostList minor noMb>
          <>
            <ListItem>
              <Box id='vercel' position='relative' top='-90px'/>
              <ExternalLink href='https://vercel.com/'>Vercel</ExternalLink>:
              The integrated service of the creators of Next.js to build, deploy and operate your web applications with first-class support for this framework.
              The strength of this platform is the tight integration of the whole CI/CD pipeline with hosting, scaling, serverless compute and CDN services.
              <Text mt='10px'>
                Using it with Next.js is frictionless, their CLI even integrates with local development to emulate some of their features on your machine.
              </Text>
              <Text mt='10px'>
                <Box id='save-money-on-vercel' position='relative' top='-90px'/>
                <b>Here are a few tips for fellow Vercel users to reduce usage costs by nearly 10x:</b> Let's start with minimizing the costs of the API handler serverless functions.
                First of all what influences their bill? It's measured in gigabyte-hours so obviusly 2 things. The running time of the handler and the memory it used. The first part is
                not something I can give general advice on but the second is a configuration away. The default memory allocated of every handler is 1024mb but you can change it!
                Use <ExternalLink href='https://vercel.com/docs/concepts/limits/overview#serverless-function-memory'>this</ExternalLink> config parameter to adjust it to a lower value,
                that will immediately cut back your bills. Be careful tough, the performance of the function is tied to the memory size. What I did to prevent issues was adding
                the Sematext Logs <ExternalLink href='https://vercel.com/integrations/sematext-logs'>integration</ExternalLink> and checking how much memory the functions really used.
                Then I also checked to see how do the different memory sizes affected their running times but I didn't see any difference in my case even for the size of 192mb.
              </Text>
              <Text mt='10px'>
                The Next step I took is something not recommended by Vercel. <i>(Even the previous step is not recommended if I remember correctly...)</i>
                I <ExternalLink href='https://ahmadawais.com/vercel-cloudflare-domain-setup/'>added CloudFlare</ExternalLink> in front of them.
                For me, the need to manually purge CloudFlare cache after a release is not a problem, but even if it is for you, the ammount of traffic you can save
                from counting towards your bandwith bill is tremendous. In my case the traffic to origin was cut by 2/3! There goes 2/3 of your traffic expense for free!
                That's something worth of considering. An especially useful piece of advice I found
                is <ExternalLink href='https://st4ng.medium.com/how-to-use-next-js-image-optimization-with-cloudflare-569da7b3ddc6'>
                  Caching webp images with a fallback
                </ExternalLink>. This article shows you how to cache the auto-generated, otimized images of Next.js in CloudFlare, but still enable a fallback when the cached image formats are not supported by the connecting client.
              </Text>
            </ListItem>
            <ListItem>
              <Box id='netlify' position='relative' top='-90px'/>
              <ExternalLink href='https://netlify.com/'>Netlify</ExternalLink>:
              If you can statically export your complete project then your hosting options are nearly unlimited.
              Check this <ExternalLink href='https://www.tnd.dev/tools/hosting-deployment/'>
                collection
              </ExternalLink> of JAMStack hosting providers by The New Dynamic if you need some ideas.
              This method has the lowest operational and maintenance costs, as well as the highest default security thanks to the
              low number of dynamic parts. However it simply can't fit every business case.
            </ListItem>
            <ListItem>
              <Box id='aws' position='relative' top='-90px'/>
              <ExternalLink href='https://aws.amazon.com/'>AWS</ExternalLink>:
              If you can statically export your complete project then your hosting options are nearly unlimited.
              Check this <ExternalLink href='https://www.tnd.dev/tools/hosting-deployment/'>
                collection
              </ExternalLink> of JAMStack hosting providers by The New Dynamic if you need some ideas.
              This method has the lowest operational and maintenance costs, as well as the highest default security thanks to the
              low number of dynamic parts. However it simply can't fit every business case.
            </ListItem>
          </>
        </PostList>
      </Paragraph>
      
      <Paragraph minorNext>
        Just looking at the list proves it without a shadow of a doubt that any project can find its ideal deployment target and -workflow
        when using Remix. This is great for the framework as it boosts adoption, which is great for the developers as it leads to
        better support and more innovation, which in turn is also great for the users as they will get a more mature and reliable product.
        A more in-depth look on the specific business implications of each platform is simply beyond the scope of this review. <i>
          (However, if you are interested in reading one about some of them let me know in the comments!)
        </i> 
      </Paragraph>
      <SubScore data={stage8score}/>
    </>
  )
}