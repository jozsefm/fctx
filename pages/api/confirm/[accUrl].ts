import { NowRequest, NowResponse } from '@vercel/node'
import { query as q } from 'faunadb'
import { serverClient } from '../../../lib/faunaClient'
import withSession from "../../../lib/session";

export default withSession(async (req: NowRequest, res: NowResponse) => {
  const confirmId = req.query?.confirmId
  console.log(confirmId)
  res.redirect('../../confirmed')
});