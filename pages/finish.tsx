import { Flex } from '@chakra-ui/react'

export const getServerSideProps = async function (props) {
  const { req, res } = props
  const saleId = req.query?.sale_id
  const productId = req.query?.product_id
  const productPermalink = req.query?.product_permalink

  if (!saleId || !productId || !productPermalink) {
    res.setHeader('location', '/')
    res.statusCode = 302
    res.end()
  }
  
  return {
    props: {
      saleId,
      productId,
      productPermalink
    }
  }
}

export default function FinishPurchase(props) {
  const { saleId, productId, productPermalink } = props
  return <Flex w='100%' h='100%'>
    <ul>
      <li>{saleId}</li>
      <li>{productId}</li>
      <li>{productPermalink}</li>
    </ul>
  </Flex>
}