import { query as q } from 'faunadb'
import { serverClient } from '../../lib/faunaClient'
import withSession from "../../lib/session";

export default withSession(async (req, res) => {
  const { username, password } = await req.body;

  try {
    if (!username || !password) {
      throw new Error('Email and password must be provided.')
    }

    const loginRes: { secret: string } = await serverClient.query(
      q.Login(q.Match(q.Index('users_by_email'), username), {
        password,
      })
    )

    if (!loginRes.secret) {
      throw new Error('No secret present in login query response.')
    }

    const user = { isLoggedIn: true, secret: loginRes.secret };
    req.session.set("user", user);
    await req.session.save();
    res.json(user);
  } catch (error) {
    const { response: fetchResponse } = error;
    res.status(fetchResponse?.status || 500).json(error.data || error);
  }
});