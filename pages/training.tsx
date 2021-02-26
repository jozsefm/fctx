import { resolveNotionPage } from 'lib/notion/resolve-notion-page'
import { NotionPage } from 'components/notion/NotionPage'
import withSession, { SSRHandlerWithSession } from 'lib/session'
import { pageIds } from 'constants/pageIds'

export const getServerSideProps = withSession(async function (props) {
  const { req, res } = props
  const user = req.session.get('user')

  if (user === undefined) {
    res.setHeader('location', '/')
    res.statusCode = 302
    res.end()
  }
  
  return { props: {} }
  
} as SSRHandlerWithSession)

export default function TrainingDashboardPage(props) {
  return <h1>DASHBOARD</h1>
}