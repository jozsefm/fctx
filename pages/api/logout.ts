import withSession from "../../lib/session";
import { query as q } from 'faunadb'
import { sessionClient } from '../../lib/faunaClient'

export default withSession(async (req, res) => {
  const user = req.session?.get("user");
  console.log('user at logout:', user)
  if (!user?.secret) {
    // Already logged out.
    return res.status(200).end()
  }
  try {
    await sessionClient(user.secret).query(q.Logout(false))

    req.session.destroy();
    res.json({ isLoggedIn: false });
  } catch (error) {
    res.status(400).send(JSON.stringify(error))
  }

});