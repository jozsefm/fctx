import { NowRequest, NowResponse } from '@vercel/node'
import { query as q } from 'faunadb'
import { serverClient } from '../../../lib/faunaClient'

export default async (req: NowRequest, res: NowResponse) => {
  const confirmId = req.query?.confirmId
  console.log(confirmId)
  res.redirect('../../confirmed')
}