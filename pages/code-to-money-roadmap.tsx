import { Flex, SkeletonText } from '@chakra-ui/react'
import { IMG_DATA, POST_DATES, POST_TAGS, POST_VIEWS } from 'constants/blogPosts'
import { PostLayout } from 'components/blog/PostLayout'
import { Paragraph, PostFooter, PostHeading, Quote } from 'components/blog/PostElements'
import { NextSeo } from 'next-seo'
import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { ExternalLink, InternalLink } from 'components/reviews/common'

const roadmapSEO = {
  title: "Code To Money Roadmap Tool • Full Context Development",
  description: "",
  canonical: 'https://www.fullcontextdevelopment.com/code-to-money',
  openGraph: {
    url: 'https://www.fullcontextdevelopment.com/code-to-money',
    title: '',
    description: "",
    site_name: 'Code To Money Roadmap Tool • Full Context Development',
    type: 'article',
    images: [
      {
        url: '',
        width: 1600,
        height: 900,
        alt: '',
        type: 'image/jpeg',
      },
    ],
  }
}

const marginTop = {
  base: '0 !important'
}
const paddingTops = ['176px !important', '120px !important', '82px !important', '91px !important']
const layoutMW: any = {
  base: '100%',
  md: '720px',
}
const layoutW: any = {
  base: '100%'
}
const layoutM: any = {
  base: '0 20px',
  md: '0 auto',
}

export default function CodeToMoneyTool() {
  return (
    <>
      <NextSeo {...roadmapSEO} />
      <Flex
        h='auto'
        w='100%'
        direction={'column'}
        align={'center'}
        fontFamily='Inter,"Trebuchet MS",Oxygen,Ubuntu,Cantarell,Fira Sans,Droid Sans,Helvetica Neue,sans-serif'
        mt={marginTop}
        pt={paddingTops}
      >
        <Flex maxW={layoutMW} w={layoutW} m={layoutM} minH='calc(600vh - 91px)' align='center' justify='center'>
          
        </Flex>
      </Flex>
    </>
  )
}