import { resolveNotionPage } from 'lib/notion/resolve-notion-page'
import { NotionPage } from 'components/notion/NotionPage'
import withSession, { SSRHandlerWithSession } from 'lib/server/withSession'
import { pageIds, footerConfig, freeUrls } from 'constants/pageIds'
import { getSession } from 'lib/db/getSession'

export const getServerSideProps = withSession(async function (props) {
  const { req, res } = props
  try {
    let page = (req.url as string).replace('/book/', '')
    // See: https://www.joshwcomeau.com/nextjs/refreshing-server-side-props/
    // It's for handling the client side refresh of SSR'ed pages
    if (page.includes('.json?page=')) {
      page = page.split('.json?page=')[1]
    }
  
    const sessionId = req.session?.get('session')
    if (sessionId === undefined  && !freeUrls.includes(page)) {
      return { props: { locked: true } }
    }

    if (sessionId) {
      const { exists } = await getSession({ sessionId })
      if (!exists) {
        return { props: { locked: true } }
      }
    }
  
    const footerData = footerConfig[page]
  
    const notionPageId = pageIds[page]
    if (!notionPageId) {
      res.setHeader('location', '/') // maybe a 404 redirect would be better
      res.statusCode = 302
      return { props: {} }
    } else {
      try {
        const clientProps = await resolveNotionPage(notionPageId)
        return {
          props: {
            ...clientProps,
            footerData: footerData || null
          }
        }
      } catch (error) {
        // TODO implement handling this on the client
        console.error('Failed to fetch from Notion: ', error)
        res.statusCode = 500
        return { props: { error: 'cms'} }
      }
    }
  } catch (error) {
    console.error('Global book rendering issue: ', error)
    res.statusCode = 500
    return { props: { error: 'cms'} }
  }
  
} as SSRHandlerWithSession)

export default function NotionDomainPage(props) {
  return <NotionPage {...props} />
}