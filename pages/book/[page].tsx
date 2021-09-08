import { resolveNotionPage } from 'lib/notion/resolve-notion-page'
import { NotionPage } from 'components/notion/NotionPage'
import withSession, { SSRHandlerWithSession } from 'lib/session'
import { pageIds, footerConfig, freeUrls } from 'constants/pageIds'
import { isAuthorized } from 'lib/userAuthorizer'
import { SessionUser } from 'types/SessionUser'

export const getServerSideProps = withSession(async function (props) {
  const { req, res } = props
  try {
    let page = (req.url as string).replace('/book/', '')
    // See: https://www.joshwcomeau.com/nextjs/refreshing-server-side-props/
    // It's for handling the client side refresh of SSR'ed pages
    if (page.includes('.json?page=')) {
      page = page.split('.json?page=')[1]
    }
  
    const user: SessionUser = req.session.get('user')
    if (((user === undefined || user.orgData?.isOrgAdmin) && !freeUrls.includes(page))) {
      return { props: { locked: true } }
    } else if (!isAuthorized(user, 'BOOK')) { // TODO implement proper authorization check
      return {
        redirect: {
          destination: '/',
          permanent: false,
        }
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