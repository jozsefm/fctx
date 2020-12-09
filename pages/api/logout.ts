import withSession from "../../lib/session";
import { query as q } from 'faunadb'
import { sessionClient } from '../../lib/faunaClient'

export default withSession(async (req, res) => {
  const { secret } = req.session?.get("user");
  if (!secret) {
    // Already logged out.
    return res.status(200).end()
  }

  await sessionClient(secret).query(q.Logout(false))

  req.session.destroy();
  res.json({ isLoggedIn: false });
});