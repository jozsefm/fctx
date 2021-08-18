import { getLogger } from 'lib/logger'
import { NotionAPI } from 'notion-client'
import { ExtendedRecordMap } from 'notion-types'

export const notion = new NotionAPI({
  authToken: process.env.NOTION_AUTH_TOKEN
})

export async function getPage(pageId: string): Promise<ExtendedRecordMap> {
  const logger = getLogger({ worker: 'NOTION', action: 'cache' })
  let response
  try {
    response = await fetch(`https://fullcontextdevelopment.com/notion-cache`, {
      body: JSON.stringify({ pageId }), method: 'POST', headers: {
        'X-Function-Authorizer': process.env.CLOUDFLARE_AUTH_CODE
      },
      credentials: 'include'
    })
  } catch (error) {
    await logger.send({ message: 'Failed to check cache', error })
  }

  let recordMap
  if (response.status === 204) {  // No content => it's not cached yet
    recordMap = await notion.getPage(pageId)
    try {
      fetch(`https://fullcontextdevelopment.com/notion-cache`, {
        body: JSON.stringify({ pageId, pageContent: recordMap }), method: 'POST', headers: {
          'X-Function-Authorizer': process.env.CLOUDFLARE_AUTH_CODE
        },
        credentials: 'include'
      })
    } catch (error) {
      await logger.send({ message: 'Failed to check cache', error })
    }

  } else if (response.status === 200) {
    try {
      recordMap = await response.json()
    } catch (error) {
      await logger.send({ message: 'Failed to parse cache', error })
      recordMap = await notion.getPage(pageId)
    }
  } else {
    recordMap = await notion.getPage(pageId)
  }

  return recordMap
}