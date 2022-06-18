import { Flex, SkeletonText } from '@chakra-ui/react'
import { Paragraph, PostFooter, PostHeading } from 'components/blog/PostElements'
import { PostLayout } from 'components/blog/PostLayout'
import { IMG_DATA, POST_DATES, POST_TAGS, POST_VIEWS } from 'constants/blogPosts'
import { NextSeo } from 'next-seo'
import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

const postSEO = {
  title: "Remix vs Next.js - Full Context Comparison",
  description: "",
  canonical: 'https://www.fullcontextdevelopment.com/blog/remix-vs-next-full-context-comparison',
  openGraph: {
    url: 'https://www.fullcontextdevelopment.com/blog/remix-vs-next-full-context-comparison',
    title: '',
    description: "",
    site_name: 'Full Context Development Blog',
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

export default function RemixVsNext() {
  const [ BigPicture, setBigPicture ] = useState(null)
  const [ BreakDown, setBreakDown ] = useState(null)
  const [ WheresDelight, setWheresDelight ] = useState(null)
  const [ Summary, setSummary ] = useState(null)

  useEffect(() => {
    const BigPicture = dynamic(
      () => import('../../components/posts/delightful/BigPicture'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setBigPicture(() => <BigPicture />)

    const BreakDown = dynamic(
      () => import('../../components/posts/delightful/BreakDown'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setBreakDown(() => <BreakDown />)

    const WheresDelight = dynamic(
      () => import('../../components/posts/delightful/WheresDelight'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setWheresDelight(() => <WheresDelight />)

    const Summary = dynamic(
      () => import('../../components/posts/delightful/Summary'),
      { loading: () => <Flex w='100%' align='center' justify='center' mb='100px'>
          <SkeletonText mt='4' noOfLines={4} spacing='4' width='35%' />
        </Flex>,
        ssr: false
      },
    )

    setSummary(() => <Summary />)
  }, [])

  return (
    <PostLayout
      title='Remix vs Next.js - Full Context Comparison'
      tags={POST_TAGS.remixVsNext}
      svg={svg}
      imgSrc={IMG_DATA.remixVsNext.article.src}
      imgAlt={IMG_DATA.remixVsNext.article.alt}
      publishDate={POST_DATES.remixVsNext.published}
      updateDate={POST_DATES.remixVsNext.lastUpdated}
      views={POST_VIEWS.remixVsNext}
      emphasis
    >
      <NextSeo {...postSEO} />
      <>
        <PostHeading id='start'>
          The clash of titans starts right now!
        </PostHeading>
        <Paragraph minorNext>
          Comparing Remix with Next might be old at this point, but I can assure you, it has never been done this way before.
        </Paragraph>
        <PostFooter />
      </>
    </PostLayout>
  )
}

const svg = "PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMDAgMTY4Ij48ZGVmcy8+PHBhdGggZmlsbD0iIzJlNTM1YyIgZD0iTTAgMGgzMDB2MTY4SDB6Ii8+PGcgZmlsbC1vcGFjaXR5PSIuNSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLjYgLjYpIHNjYWxlKDEuMTcxODgpIj48Y2lyY2xlIGN4PSIyMSIgY3k9IjUyIiByPSIxMjAiIGZpbGw9IiNmZjc5MDAiLz48Y2lyY2xlIHI9IjEiIGZpbGw9IiNmZjY0MGUiIHRyYW5zZm9ybT0ibWF0cml4KC02Ny4wMjI4MiAtMTUuNjQyMzIgNDAuNDU3OTggLTE3My4zNTA3NSA2My4yIDY0LjIpIi8+PGNpcmNsZSByPSIxIiBmaWxsPSIjYWJmNmZmIiB0cmFuc2Zvcm09InJvdGF0ZSgtODguMyA2MS41IDguNykgc2NhbGUoMTAuMzIwNiA1NC40ODI0NykiLz48ZWxsaXBzZSBjeD0iMTgyIiBjeT0iNjkiIGZpbGw9IiM5OGFiYjUiIHJ4PSI2NiIgcnk9IjE4Ii8+PGVsbGlwc2UgY3g9IjIxNSIgY3k9IjExNyIgZmlsbD0iIzAwMTMyNCIgcng9Ijk0IiByeT0iMzMiLz48ZWxsaXBzZSBjeD0iMTk5IiBjeT0iMTQiIGZpbGw9IiMwMDBiMWIiIHJ4PSI1OSIgcnk9IjM4Ii8+PGNpcmNsZSBjeD0iOTAiIGN5PSI2IiByPSI1MyIgZmlsbD0iI2YzMCIvPjxlbGxpcHNlIGN4PSIxNDEiIGN5PSI1OCIgZmlsbD0iIzAwMGQzNCIgcng9IjEwIiByeT0iMzQiLz48ZWxsaXBzZSBjeD0iNTMiIGN5PSIxMjMiIGZpbGw9IiNmZjVjMDAiIHJ4PSI2MyIgcnk9IjQ1Ii8+PGNpcmNsZSByPSIxIiBmaWxsPSIjZjcwIiB0cmFuc2Zvcm09InJvdGF0ZSgyOS41IC0zMC4yIDcwLjgpIHNjYWxlKDU5LjQyNzI0IDMwLjY5OTE1KSIvPjxwYXRoIGZpbGw9IiM1Y2I2ZmYiIGQ9Ik0xMSA1M2gxOHYyOEgxMXoiLz48cGF0aCBmaWxsPSIjY2NkYWQ3IiBkPSJNMjA3LjUgNTkuM2w5LTIzLjMgMTIgNC43LTkgMjMuM3oiLz48L2c+PC9zdmc+"