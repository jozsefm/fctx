import { DynamoDBClient, PutItemCommand, GetItemCommand, DeleteItemCommand, QueryCommand, BatchGetItemCommand } from '@aws-sdk/client-dynamodb'
import { v4 as uuidv4 } from 'uuid'
import { sendLog } from './logger'
import { navConfig } from 'constants/pageIds';
import { DEFAULT_TEAM_PLACEHOLDER, USER_TYPES } from 'constants/generic';

const db = new DynamoDBClient({
  credentials: {
    accessKeyId: process.env.OWN_AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.OWN_AWS_SECRET_ACCESS_KEY
  },
  region: process.env.OWN_AWS_REGION
})
export const dbSignup = async (email, name, teamDisplayName, teamName, isMember, members) => {
  teamName = teamName || DEFAULT_TEAM_PLACEHOLDER

  const accountId = uuidv4() + '@fc.tx'
  const actions = []
  let teamId
  
  const userParams = {
    TableName: 'users',
    Item: {
      name: { S: name },
      email: { S: email },
      accountId: { S: accountId },
      accountType: { S: USER_TYPES.PERSONAL}
    },
    ConditionExpression: 'attribute_not_exists(email) AND attribute_not_exists(accountType)'
  }
  
  if (teamDisplayName) {
    teamId = `${teamName}#${Buffer.from(`${Date.now() + Math.random()}`, 'utf-8').toString('base64')}`
    userParams.Item['roles'] = { SS: isMember ? ['admin', 'member'] : ['admin'] }
    userParams.Item['teamId'] = { S: teamId }
    userParams.Item['teamName'] = { S: teamName }
    userParams.Item['accountType'] = { S: USER_TYPES.TEAM }

    const teamParams = {
      TableName: 'teams',
      Item: {
        teamId: { S: teamId },
        teamName: { S: teamName },
        teamDisplayName: { S: teamDisplayName },
        admins: { SS: [accountId] },
        members: { M: {} },
      },
      Expected: {
        teamId: { Exists: false }
      }
    }

    if (isMember) {
      teamParams.Item['members'] = {
        M: {
          [accountId]: {
            M: {
              name: { S: name },
              email: { S: email },
              status: { S: 'ACTIVE' }
            }
          }
        }
      }
    }

    actions.push(new PutItemCommand(teamParams))
  }
  
  actions.push(new PutItemCommand(userParams))

  const promises = [Promise.resolve(accountId), ...actions.map(action => db.send(action))]

  if (teamId) {
    promises.splice(1, 0, Promise.resolve(teamId))
  }
  // @ts-ignore
  return Promise.all(promises)
}

export const dbGetUser = async (email, teamName) => {
  teamName = teamName || DEFAULT_TEAM_PLACEHOLDER

  const command = new GetItemCommand({
    TableName: 'users',
    Key: {
      email: {
        S: email
      },
      teamName: {
        S: teamName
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

export const dbDeleteUser = async (email, teamName) => {
  teamName = teamName || DEFAULT_TEAM_PLACEHOLDER

  const command = new DeleteItemCommand({
    TableName: 'users',
    Key: {
      email: {
        S: email
      },
      teamName: {
        S: teamName
      }
    }
  })

  return db.send(command)
}

export const dbDeleteTeam = async(teamId) => {
  const command = new DeleteItemCommand({
    TableName: 'teams',
    Key: {
      teamId: {
        S: teamId
      }
    }
  })

  return db.send(command)
}

export const dbQueryTeamByEmail = async (email) => {
  const command = new QueryCommand({
    TableName: 'users',
    IndexName: 'email-index',
    FilterExpression: 'accountType = :team',
    KeyConditionExpression : 'email = :address', 
    ExpressionAttributeValues : {
      ':address': { S: email },
      ':team': { S: USER_TYPES.TEAM },
    }
  })

  return db.send(command)
}

export const dbGetTeam = async (teamId) => {
  const command = new GetItemCommand({
    TableName: 'teams',
    Key: {
      teamId: {
        S: teamId
      }
    }
  })

  return db.send(command)
}