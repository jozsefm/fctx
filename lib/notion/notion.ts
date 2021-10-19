import { getLogger } from 'lib/server/logger'
import { NotionAPI } from 'notion-client'
import { ExtendedRecordMap } from 'notion-types'
import intro from 'constants/chapters/intro.json'
import CH1 from 'constants/chapters/1.json'
import CH2 from 'constants/chapters/2.json'
// import fs from 'fs'

export const notion = new NotionAPI({
  authToken: process.env.NOTION_AUTH_TOKEN
})

export async function getPage(pageId: string): Promise<ExtendedRecordMap> {
  // return await notion.getPage(pageId)
  if (pageId === '1a63fef98bc4444aa459fe6df372d688') {
    // @ts-ignore
    return intro
  }
  if (pageId === '5f70e858fa7e490d885279012987ab8c') {
    // @ts-ignore
    return CH1
  }
  if (pageId === '2585cd41d3ea4ce8a6a78ac63d77ffe4') {
    // @ts-ignore
    return CH2
  }

  let recordMap = await notion.getPage(pageId)

  // const logger = getLogger({ worker: 'NOTION', action: 'cache' })
  // let response
  // try {
  //   response = await fetch(`https://fullcontextdevelopment.com/notion-cache`, {
  //     body: JSON.stringify({ pageId }), method: 'POST', headers: {
  //       'X-Function-Authorizer': process.env.CLOUDFLARE_AUTH_CODE
  //     },
  //     credentials: 'include'
  //   })
  // } catch (error) {
  //   logger.send({ message: 'Failed to check cache', error })
  // }

  // let recordMap
  // if (response.status === 204) {  // No content => it's not cached yet
  //   recordMap = await notion.getPage(pageId)
  //   try {
  //     fetch(`https://fullcontextdevelopment.com/notion-cache`, {
  //       body: JSON.stringify({ pageId, pageContent: recordMap }), method: 'POST', headers: {
  //         'X-Function-Authorizer': process.env.CLOUDFLARE_AUTH_CODE
  //       },
  //       credentials: 'include'
  //     })
  //   } catch (error) {
  //     logger.send({ message: 'Failed to update cache', error })
  //   }

  // } else if (response.status === 200) {
  //   try {
  //     recordMap = await response.json()
  //   } catch (error) {
  //     logger.send({ message: 'Failed to parse cache', error })
  //     recordMap = await notion.getPage(pageId)
  //   }
  // } else {
  //   logger.send({ message: 'CloudFlare cache is not working', severity: 'FATAL' })
  //   recordMap = await notion.getPage(pageId)
  // }

  // fs.writeFileSync('recordMap.json', JSON.stringify(recordMap))

  return recordMap
}