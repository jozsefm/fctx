import { DynamoDBClient, PutItemCommand, GetItemCommand, DeleteItemCommand, QueryCommand } from '@aws-sdk/client-dynamodb'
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
  const accountId = Hex.stringify(hmacSHA256(digest, process.env.SALT)) + '@fc.tx'
  const command = new PutItemCommand({
    TableName: 'users',
    Item: {
      email: { S: email },
      name: { S: name },
      accountId: { S: accountId }
    },
    Expected: {
      email: { Exists: false }
    }
  })

  return Promise.all([db.send(command), Promise.resolve(accountId)])
}

export const dbGetUser = async (email) => {
  const command = new GetItemCommand({
    TableName: 'users',
    Key: {
      email: {
        S: email
      }
    }
  })

  return db.send(command)
}

export const dbQueryUserByAccountId = async (accountId) => {
  const command = new QueryCommand({
    TableName: 'users',
    IndexName: 'accountId-index',
    KeyConditionExpression : 'accountId = :id', 
    ExpressionAttributeValues : {
      ':id': { S: accountId }
    }
  })

  return db.send(command)
}

export const dbDeleteUser = async (email) => {
  const command = new DeleteItemCommand({
    TableName: 'users',
    Key: {
      email: {
        S: email
      }
    }
  })

  return db.send(command)
}