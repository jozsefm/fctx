import { domain } from 'lib/notion/config'
import { resolveNotionPage } from 'lib/notion/resolve-notion-page'
import { NotionPage } from 'components/notion/NotionPage'
import withSession from 'lib/session'

export const getServerSideProps = withSession(async function (props) {
  const { req, res } = props
  const user = req.session.get('user')

  if (user === undefined) {
    res.setHeader('location', '/')
    res.statusCode = 302
    res.end()
    return { props: {} }
  }
  
  const clientProps = await resolveNotionPage(domain)
  return { props: clientProps }
  
} as SSRHandlerWithSession)

export default function NotionDomainPage(props) {
  return <NotionPage {...props} />
}