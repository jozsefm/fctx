import Link from 'next/link'
import dynamic from 'next/dynamic'
import cs from 'classnames'
import { useRouter } from 'next/router'
import { useSearchParam } from 'react-use'
import BodyClassName from 'react-body-classname'

import { PageBlock } from 'notion-types'

// core notion renderer
import { NotionRenderer } from 'react-notion-x'

// utils
import { getBlockTitle } from 'notion-utils'
import { mapPageUrl } from 'lib/notion/map-page-url'
import { mapNotionImageUrl } from 'lib/notion/map-image-url'
import * as types from 'lib/notion/types'
import * as config from 'lib/notion/config'

// components
import { CustomHtml } from './CustomHtml'
import { Loading } from './Loading'
import { Page404 } from './Page404'
import { Footer } from './Footer'
import Head from 'components/Head'

import styles from './styles.module.css'

const Collection = dynamic(() =>
  import('react-notion-x').then((notion) => notion.Collection)
)

const CollectionRow = dynamic(
  () => import('react-notion-x').then((notion) => notion.CollectionRow),
  {
    ssr: false
  }
)

export const NotionPage: React.FC<types.PageProps> = ({
  recordMap,
  error,
  pageId,
  html,
  footerData,
  darkMode
}) => {
  const router = useRouter()
  const lite = useSearchParam('lite')

  const params: any = {}
  if (lite) params.lite = lite

  const searchParams = new URLSearchParams(params)



  if (router.isFallback) {
    return <Loading />
  }

  const keys = Object.keys(recordMap?.block || {})
  const block = recordMap?.block?.[keys[0]]?.value

  if (error || !keys.length || !block) {
    return <Page404 pageId={pageId} error={error} />
  }

  const title = getBlockTitle(block, recordMap)

  if (!config.isServer && config.isDev) {
    // add important objects to the window global for easy debugging
    const g = window as any
    g.pageId = pageId
    g.recordMap = recordMap
    g.block = block
  }

  const siteMapPageUrl = mapPageUrl(recordMap, searchParams)

  return (
    <>
      <Head title={`${title} • Full Context Development`}/>

      <NotionRenderer
        bodyClassName={cs(
          styles.notion
        )}
        components={{
          pageLink: ({
            href,
            as,
            passHref,
            prefetch,
            replace,
            scroll,
            shallow,
            locale,
            ...props
          }) => (
            <Link
              href={href}
              as={as}
              passHref={passHref}
              prefetch={prefetch}
              replace={replace}
              scroll={scroll}
              shallow={shallow}
              locale={locale}
            >
              <a {...props} />
            </Link>
          ),
          collection: Collection,
          collectionRow: CollectionRow,
        }}
        recordMap={recordMap}
        fullPage={true}
        darkMode={darkMode}
        previewImages={false}
        showCollectionViewDropdown={true}
        showTableOfContents={false}
        defaultPageIcon={config.defaultPageIcon}
        defaultPageCover={config.defaultPageCover}
        defaultPageCoverPosition={config.defaultPageCoverPosition}
        mapPageUrl={siteMapPageUrl}
        mapImageUrl={mapNotionImageUrl}
        footer={
          <Footer
            navigation={footerData}
          />
        }
      />
    </>
  )
}