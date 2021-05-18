import withSession, { SSRHandlerWithSession } from 'lib/session'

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

export default function TrainingDashboardPage() {
  return <h1>DASHBOARD</h1>
}