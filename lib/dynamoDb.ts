import { DynamoDBClient, PutItemCommand, GetItemCommand, DeleteItemCommand, QueryCommand, UpdateItemCommand } from '@aws-sdk/client-dynamodb'
import { v4 as uuidv4 } from 'uuid'
import { DEFAULT_GROUP_ID, DEFAULT_GROUP_NAME } from 'constants/generic';

const db = new DynamoDBClient({
  credentials: {
    accessKeyId: process.env.OWN_AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.OWN_AWS_SECRET_ACCESS_KEY
  },
  region: process.env.OWN_AWS_REGION
})

export const dbSignup = async (email, name, groupId, checkoutId) => {
  const accountId = uuidv4() + '@fc.tx'

  const userParams = {
    TableName: 'users',
    Item: {
      name: { S: name },
      email: { S: email },
      groupId: { S: groupId },
      accountId: { S: accountId },
      checkoutId: { S: checkoutId },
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

export const dynamoGetUser = async (email, groupId = DEFAULT_GROUP_ID) => {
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
    FilterExpression: 'NOT (groupId = :default) and NOT (groupId = :newsletter)',
    ExpressionAttributeValues : {
      ':address': { S: email },
      ':default': { S: DEFAULT_GROUP_ID },
      ':newsletter': { S: 'NEWSLETTER' }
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

export const dynamoRenameTeam = async (members, orgHandler, newTeamHandler) => {
  const users = await Promise.all(Object.keys(members).map(accountId => {
    return dbQueryUserByAccountId(accountId)
  }))

  if (users.length) {
    await Promise.all(users.map((dynaUser: any) => {
      const user = dynaUser.Items[0]
      return dbDeleteUser(user.email.S, user.groupId.S)
    }))

    await Promise.all(users.map((dynaUser: any) => {
      const user = dynaUser.Items[0]
      return db.send(new PutItemCommand({
        TableName: 'users',
        Item: {
          ...user,
          groupId: { S: `${orgHandler}/${newTeamHandler}` }
        },
      }))
    }))
  }
}

export const dynamoRenameOrg = async (members, newOrgHandler) => {
  const users = await Promise.all(Object.keys(members).map(accountId => {
    return dbQueryUserByAccountId(accountId)
  }))

  if (users.length) {
    await Promise.all(users.map((dynaUser: any) => {
      const user = dynaUser.Items[0]
      return dbDeleteUser(user.email.S, user.groupId.S)
    }))

    await Promise.all(users.map((dynaUser: any) => {
      const user = dynaUser.Items[0]
      const teamHandler = members[user.accountId.S] // orgAdmins are indicated in this map so we can know which handle to choose
        ? DEFAULT_GROUP_NAME
        : user.groupId.S.split('/')[1]
      
      return db.send(new PutItemCommand({
        TableName: 'users',
        Item: {
          ...user,
          groupId: { S: `${newOrgHandler}/${teamHandler}` }
        },
      }))
    }))
  }
}

export const dynamoUpdateUserName = async (name, dynaUser) => {
  return db.send(new UpdateItemCommand({
    TableName: 'users',
    Key: {
      email: {
        S: dynaUser.email.S
      },
      groupId: {
        S: dynaUser.groupId.S
      }
    },
    AttributeUpdates: {
      name: {
        Action: 'PUT',
        Value: { S: name }
      }
    }
  }))
}

export const dynamoSetNewEmail = async ({email, dynaUser, remove} : { email?, dynaUser, remove?}) => {
  const AttributeUpdates = remove
    ? {
        newEmail: {
          Action: 'DELETE'
        }
      }
    : {
      newEmail: {
        Action: 'PUT',
        Value: { S: email }
      }
    }
  return db.send(new UpdateItemCommand({
    TableName: 'users',
    Key: {
      email: {
        S: dynaUser.email.S
      },
      groupId: {
        S: dynaUser.groupId.S
      }
    },
    AttributeUpdates
  }))
}

export const dynamoUpdateEmailAddress = async (dynaUser, restoreEmail?) => {
  await dbDeleteUser(restoreEmail || dynaUser.email.S, dynaUser.groupId.S)
  
  const { newEmail, ...userData } = dynaUser
  let Item

  if (restoreEmail) {
    Item = {
      ...dynaUser
    }
  } else {
    Item = {
      ...userData,
      email: { S: newEmail.S }
    }
  }

  return db.send(new PutItemCommand({
    TableName: 'users',
    Item,
  }))
}

export const subscribeToNewsletter = async (email) => {
  const user = await dynamoGetUser(email, 'NEWSLETTER')
  if (user.Item) {
    return { status: 400, message: '083 -- Already subscribed' }
  }
  const confirmToken = uuidv4(), unsubToken = uuidv4()

  const userParams = {
    TableName: 'users',
    Item: {
      email: { S: email },
      groupId: { S: 'NEWSLETTER' },
      registeredAt: { S: `${Date.now()}` },
      unsubToken: { S: unsubToken },
      confirmToken: { S: confirmToken },
      confirmed: { BOOL: false }
    },
    Expected: {
      email: { Exists: false },
      groupId: { Exists: false },
    }
  }

  await db.send(new PutItemCommand(userParams))
  return { confirmToken, unsubToken }
}

export const dbQueryUserByUnsubToken = async (unsubToken) => {
  const command = new QueryCommand({
    TableName: 'users',
    IndexName: 'unsubToken-index',
    KeyConditionExpression: 'unsubToken = :token',
    ExpressionAttributeValues : {
      ':token': { S: unsubToken }
    }
  })

  return db.send(command)
}

export const dbQueryUserByConfirmToken = async (confirmToken) => {
  const command = new QueryCommand({
    TableName: 'users',
    IndexName: 'confirmToken-index',
    KeyConditionExpression: 'confirmToken = :token',
    ExpressionAttributeValues : {
      ':token': { S: confirmToken }
    }
  })

  return db.send(command)
}

export const confirmNewsletterSubscription = async (dynaUser) => {
  const AttributeUpdates = {
    confirmToken: {
      Action: 'DELETE'
    },
    confirmed: {
      Action: 'PUT',
      Value: { BOOL: true }
    }
  }
    
  return db.send(new UpdateItemCommand({
    TableName: 'users',
    Key: {
      email: {
        S: dynaUser.email.S
      },
      groupId: {
        S: dynaUser.groupId.S
      }
    },
    AttributeUpdates
  }))
}