import { DynamoDBClient, PutItemCommand, GetItemCommand, DeleteItemCommand, QueryCommand, BatchGetItemCommand } from '@aws-sdk/client-dynamodb'
import { v4 as uuidv4 } from 'uuid'
import { sendLog } from './logger'
import { navConfig } from 'constants/pageIds';
import { DEFAULT_GROUP_ID, USER_TYPES } from 'constants/generic';

const db = new DynamoDBClient({
  credentials: {
    accessKeyId: process.env.OWN_AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.OWN_AWS_SECRET_ACCESS_KEY
  },
  region: process.env.OWN_AWS_REGION
})
export const dbSignup = async (email, name, groupId) => {
  const isTeamUser = groupId !== DEFAULT_GROUP_ID
  const accountId = uuidv4() + '@fc.tx'
  let teamId, orgId

  const userParams = {
    TableName: 'users',
    Item: {
      name: { S: name },
      email: { S: email },
      groupId: { S: groupId },
      accountId: { S: accountId },
      registeredAt: { S: `${Date.now()}` }
    },
    Expected: {
      email: { Exists: false },
      groupId: { Exists: false },
    }
  }

  if (isTeamUser) {
    teamId = `tid:${uuidv4()}`
    orgId = `oid:${uuidv4()}`
    userParams.Item['orgId'] = { S: orgId }
    userParams.Item['teamId'] = { S: teamId }
  }

  // no need to handle errors here, the caller will do that
  await db.send(new PutItemCommand(userParams))

  const promises = [Promise.resolve(accountId)]
  
  if (teamId) {
    promises.push(Promise.resolve(teamId))
  }

  if (orgId) {
    promises.push(Promise.resolve(orgId))
  }
  
  return Promise.all(promises)
}

export const dbGetUser = async (email, groupId = DEFAULT_GROUP_ID) => {
  const params = {
    TableName: 'users',
    Key: {
      email: {
        S: email
      },
      groupId: {
        S: groupId
      }
    }
  }  

  return db.send(new GetItemCommand(params))
}

export const dbQueryUserByAccountId = async (accountId) => {
  const command = new QueryCommand({
    TableName: 'users',
    IndexName: 'accountId-index',
    KeyConditionExpression: 'accountId = :id',
    ExpressionAttributeValues : {
      ':id': { S: accountId }
    }
  })

  return db.send(command)
}

export const dbDeleteUser = async (email, groupId = DEFAULT_GROUP_ID) => {
  const params = {
    TableName: 'users',
    Key: {
      email: {
        S: email
      },
      groupId: {
        S: groupId
      }
    }
  }

  return db.send(new DeleteItemCommand(params))
}

export const dbDeleteTeam = async (teamId) => {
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

// this delete doesn't clean up after the organization in the related users and teams
export const dbDeleteOrganization = async (orgId) => {
  const command = new DeleteItemCommand({
    TableName: 'organizations',
    Key: {
      orgId: {
        S: orgId
      }
    }
  })

  return db.send(command)
}

export const dbDeleteRole = async (orgId) => {
  const command = new DeleteItemCommand({
    TableName: 'organizations',
    Key: {
      orgId: {
        S: orgId
      }
    }
  })

  return db.send(command)
}


export const dbGetTeamUserByEmail = async (email) => {
  const command = new QueryCommand({
    TableName: 'users',
    IndexName: 'email-index',
    KeyConditionExpression: 'email = :address',
    FilterExpression: 'NOT (groupId = :default)',
    ExpressionAttributeValues : {
      ':address': { S: email },
      ':default': { S: DEFAULT_GROUP_ID }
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

const rollBackOrg = async (orgId) => {
  try {
    await dbDeleteOrganization(orgId)
  } catch (error) {
    sendLog({
      worker: 'DYNAMO-DB',
      action: 'TEAM SIGNUP',
      message: 'Failed to roll back the organization after failed team creation',
      userType: 'anonimus',
      severity: 'FATAL',
      error
    })
    throw error
  }
}