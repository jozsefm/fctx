import { NowRequest, NowResponse } from '@vercel/node'
import { query as q } from 'faunadb'
import { serverClient } from '../../../lib/faunaClient'
import withSession from "../../../lib/session";

export default withSession(async (req: NowRequest, res: NowResponse) => {
  const {
    query: { auth },
  } = req
  console.log(auth)
  res.redirect(200, '/confirmed')
});