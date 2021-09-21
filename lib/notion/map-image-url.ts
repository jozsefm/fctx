import { imgIds } from 'constants/imageIds'
import { Block } from 'notion-types'

export const mapNotionImageUrl = (url: string, block: Block, pageId: string) => {
  if (!url) {
    return null
  }

  if (url.startsWith('data:')) {
    return url
  }

  if (url.includes('unsplash.com')) {
    return url
  }

  // console.log(url)

  const pageImages = imgIds[pageId]
  if (pageImages) {
    const originalImageNames = Object.keys(pageImages)
    const originalImage = originalImageNames.filter((name) => url.includes(name))
    return pageImages[originalImage]
  }
  
  return null
}