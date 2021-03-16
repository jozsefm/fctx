import { DynamoDBClient, PutItemCommand, PutItemInput, ExpectedAttributeValue } from '@aws-sdk/client-dynamodb'
import sha256 from 'crypto-js/sha256'
import hmacSHA256 from 'crypto-js/hmac-sha256';
import Hex from 'crypto-js/enc-hex';
import { sendLog } from './logger'
import { navConfig } from 'constants/pageIds';

const db = new DynamoDBClient({
  credentials: {
    accessKeyId: process.env.OWN_AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.OWN_AWS_SECRET_ACCESS_KEY
  },
  region: process.env.OWN_AWS_REGION
})
export const dbSignup = async (email, name) => {
  const digest = sha256(email)
  const id = Hex.stringify(hmacSHA256(digest, process.env.SALT))
  const command = new PutItemCommand({
    TableName: 'users',
    Item: {
      email: { S: email },
      name: { S: name },
      id: { S: id }
    },
    Expected: {
      email: { Exists: false }
    }
  })

  return Promise.all([db.send(command), Promise.resolve(id)])
}