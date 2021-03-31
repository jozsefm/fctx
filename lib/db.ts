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
export const dbSignup = async (email, name, teamId, teamName, isMember) => {
  const digest = sha256(email+teamId)
  const accountId = Hex.stringify(hmacSHA256(digest, process.env.SALT)) + '@fc.tx'
  const commandParams = {
    TableName: 'users',
    Item: {
      email: { S: email },
      name: { S: name },
      accountId: { S: accountId },
      recordId: { S: `${email}#${teamId}`}
    },
    Expected: {
      recordId: { Exists: false }
    }
  }
  if (teamName) {
    commandParams.Item['teamId'] = { S: teamId },
    commandParams.Item['teamName'] = { S: teamName }
    commandParams.Item['roles'] = { SS:  isMember ? ['admin', 'member'] : ['admin'] }
  }

  return Promise.all([db.send(new PutItemCommand(commandParams)), Promise.resolve(accountId)])
}

export const dbGetUser = async(email, teamId = '') => {
  const command = new GetItemCommand({
    TableName: 'users',
    Key: {
      recordId: {
        S: `${email}#${teamId}`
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

export const dbDeleteUser = async(email, teamId = '') => {
  const command = new DeleteItemCommand({
    TableName: 'users',
    Key: {
      recordId: {
        S: `${email}#${teamId}`
      }
    }
  })

  return db.send(command)
}

export const dbGetTeamsByEmail = async (email) => {
  const command = new QueryCommand({
    TableName: 'users',
    IndexName: 'email-index',
    FilterExpression: 'attribute_exists(teamName)',
    KeyConditionExpression : 'email = :address', 
    ExpressionAttributeValues : {
      ':address': { S: email }
    }
  })

  return db.send(command)
}