import { getLogger } from 'lib/logger'

export default async (req, res) => {
  const logger = getLogger({ worker: 'GUMROAD-PING' })
  logger.config({action: 'ping'})

  if (req.method !== 'POST') {
    logger.send({message: `Wrong method access attempt: ${req.method}`, severity: 'ATTACK' })
    return res.end()
  }

  let data: any

  try {
    data = JSON.parse(req.body)
  } catch (error) {
    logger.send({ message: 'Malformed ping body', error })
    return res.status(400).send('Bad request')
  }

  if (!data) {
    logger.send({message: `Missing ping body`, severity: 'error' })
    return res.status(400).send('Bad request')
  }
  
  const sellerId = data.seller_id

  if (!sellerId || sellerId !== process.env.GUMROAD_SELLER_ID) {
    logger.send({ message: `No or invalid sellerId`, severity: 'ATTACK'})
    return res.end()
  }
  
  const saleId = data.sale_id
  const saleTimestamp  = data.sale_timestamp
  const orderNumber = data.order_number
  const productId  = data.product_id
  const email = data.email
  const urlParams = data.url_params
  const price = data.price
  const test = data.test
  const customFields = data.custom_fields
  const quantity = data.quantity
  const refunded = data.refunded
  const discoverFeeCharged = data.discover_fee_charged
  const gumroadFee = data.gumroad_fee
  const card = data.card

  console.log({saleId, saleTimestamp, orderNumber, productId, email, urlParams, price, test, customFields, quantity, refunded, discoverFeeCharged, gumroadFee, card})
  logger.send({message: 'gumroad data', ...data})

  return res.status(200).end()
  
}