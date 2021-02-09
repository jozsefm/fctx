import { query as q } from 'faunadb'
import { serverClient } from '../../../lib/faunaClient'

export default async (req, res) => {
  const confirmId = req.query?.confirmId
  console.log(confirmId)
  res.redirect('../../signin?action=confirmed')
}