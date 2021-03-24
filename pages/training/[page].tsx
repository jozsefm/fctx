import { resolveNotionPage } from 'lib/notion/resolve-notion-page'
import { NotionPage } from 'components/notion/NotionPage'
import withSession, { SSRHandlerWithSession } from 'lib/session'
import { pageIds, footerConfig } from 'constants/pageIds'
import { isAuthorized } from 'lib/userAuthorizer'

export const getServerSideProps = withSession(async function (props) {
  const { req, res } = props
  const user = req.session.get('user')
  if (user === undefined || !isAuthorized(user, 'TRAINING')) { // TODO implement proper authorization check
    res.setHeader('location', '/')
    res.statusCode = 302
    res.end()
    return { props: {} }
  }

  let page = (req.url as string).replace('/training/', '')
  // See: https://www.joshwcomeau.com/nextjs/refreshing-server-side-props/
  // It's for handling the client side refresh of SSR'ed pages
  if (page.includes('.json?page=')) {
    page = page.split('.json?page=')[1]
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

} as SSRHandlerWithSession)

export default function NotionDomainPage(props) {
  return <NotionPage {...props} />
}