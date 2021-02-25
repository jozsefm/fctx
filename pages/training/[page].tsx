import { resolveNotionPage } from 'lib/notion/resolve-notion-page'
import { NotionPage } from 'components/notion/NotionPage'
import withSession, { SSRHandlerWithSession } from 'lib/session'
import { pageIds } from 'constants/pageIds'

export const getServerSideProps = withSession(async function (props) {
  const { req, res } = props
  const user = req.session.get('user')
  const page = (req.url as string).replace('/training/', '')
  console.log(`training page: ${JSON.stringify(page)}`)


  if (user === undefined) {
    res.setHeader('location', '/')
    res.statusCode = 302
    res.end()
    return { props: {} }
  }

  // TODO check if page exists and redirect user to a warning page or something
  
  const clientProps = await resolveNotionPage(pageIds[page])
  
  return { props: clientProps }
  
} as SSRHandlerWithSession)

export default function NotionDomainPage(props) {
  return <NotionPage {...props} />
}