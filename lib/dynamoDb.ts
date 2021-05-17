import { DynamoDBClient, PutItemCommand, GetItemCommand, DeleteItemCommand, QueryCommand, UpdateItemCommand } from '@aws-sdk/client-dynamodb'
import { v4 as uuidv4 } from 'uuid'
import { DEFAULT_GROUP_ID } from 'constants/generic';

const db = new DynamoDBClient({
  credentials: {
    accessKeyId: process.env.OWN_AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.OWN_AWS_SECRET_ACCESS_KEY
  },
  region: process.env.OWN_AWS_REGION
})
export const dbSignup = async (email, name, groupId) => {
  const accountId = uuidv4() + '@fc.tx'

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

  // no need to handle errors here, the caller will do that
  await db.send(new PutItemCommand(userParams))
  
  return Promise.resolve(accountId)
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

export const dbRollbackTeamMember = async (email, groupId, logger, action = 'rolling back') => {
  try {
    await dbDeleteUser(email, groupId)
  } catch (error) {
    logger.send({ message: `Failure in ${action} the team member in DynamoDB`, email, error, db: 'dynamo', severity: 'FATAL' })
    return { error: true }
  }
  return { } // otherwise the destructoring dies at the call site
}

export const dbQueryUsersByAccountIds = (accountIds) => {
  return Promise.all(accountIds.map(async (id) => {
    return dbQueryUserByAccountId(id)
  }))
}

export const dynamoRenameTeam = async (orgHandler, newTeamHandler, oldTeamHandler, logger, LastEvaluatedKey?) => {
  const queryCommand = new QueryCommand({
    TableName: 'users',
    IndexName: 'groupId-index',
    KeyConditionExpression: 'groupId = :id',
    ExpressionAttributeValues : {
      ':id': { S: `${orgHandler}/${oldTeamHandler}` }
    }
  })

  if (LastEvaluatedKey) {
    queryCommand['ExclusiveStartKey'] = LastEvaluatedKey
  }

  const users = await db.send(queryCommand)

  if (users?.Items?.length) {
    await Promise.all(users.Items.map((dynaUser: any) => {
      return dbDeleteUser(dynaUser.email.S, dynaUser.groupId.S)
    }))

    await Promise.all(users.Items.map((dynaUser: any) => {
      return db.send(new PutItemCommand({
        TableName: 'users',
        Item: {
          ...dynaUser,
          groupId: { S: `${orgHandler}/${newTeamHandler}` }
        },
      }))
    }))
  }
  
  if (users.LastEvaluatedKey) {
    logger.send({ message: 'More users are in a team while renaming it, than a single page', severity: 'INFO' })
    return await dynamoRenameTeam(orgHandler, newTeamHandler, oldTeamHandler, logger, LastEvaluatedKey)
  }
}