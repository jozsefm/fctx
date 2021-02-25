import { NotionAPI } from 'notion-client'
import { ExtendedRecordMap, SearchParams, SearchResults } from 'notion-types'
import { mapNotionImageUrl } from './map-image-url'
import pMap from 'p-map'

export const notion = new NotionAPI({
  authToken: process.env.NOTION_AUTH_TOKEN
})

export async function getPage(pageId: string): Promise<ExtendedRecordMap> {
  const recordMap = await notion.getPage(pageId)

  // --------------- REPLACE wITH SELF HOSTED IMAGES FROM ELESWHERE ---------------
  // const blockIds = Object.keys(recordMap.block)
  // const imageUrls: string[] = blockIds
  //   .map((blockId) => {
  //     const block = recordMap.block[blockId]?.value

  //     if (block) {
  //       if (block.type === 'image') {
  //         const source = block.properties?.source?.[0]?.[0]

  //         if (source) {
  //           return {
  //             block,
  //             url: source
  //           }
  //         }
  //       }

  //       if ((block.format as any)?.page_cover) {
  //         const source = (block.format as any).page_cover

  //         return {
  //           block,
  //           url: source
  //         }
  //       }
  //     }

  //     return null
  //   })
  //   .filter(Boolean)
  //   .map(({ block, url }) => mapNotionImageUrl(url, block))
  //   .filter(Boolean)

  // const urls = Array.from(new Set(imageUrls))
  // const previewImageMap = await getPreviewImages(urls)
  // ;(recordMap as any).preview_images = previewImageMap

  return recordMap
}