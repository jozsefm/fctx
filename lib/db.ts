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
  const isTeamUser = Boolean(teamDisplayName)
  const table = isTeamUser ? 'team-users' : 'personal-users'

  const accountId = uuidv4() + '@fc.tx'
  let teamId
  
  const userParams = {
    TableName: table,
    Item: {
      name: { S: name },
      email: { S: email },
      accountId: { S: accountId },
      registeredAt: { S: `${Date.now()}` }
    },
    Expected: {
      email: { Exists: false }
    }
  }
  
  let teamParams
  if (isTeamUser) {
    teamId = `${teamName}:${Buffer.from(`${Date.now() + Math.random()}`, 'utf-8').toString('base64')}`
    userParams.Item['roles'] = { SS: isMember ? ['admin', 'member'] : ['admin'] }
    userParams.Item['teamId'] = { S: teamId }
    userParams.Item['teamName'] = { S: teamName }

    teamParams = {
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
  }

  try {
    // @ts-ignore
    await db.send(new PutItemCommand(userParams)) // Ignore is because compiler complains about setting a number field {N: ...}
  } catch (error) {
    throw error
  }
  
  if (isTeamUser) {
    try {
      await db.send(new PutItemCommand(teamParams))
    } catch (error) {
      sendLog({
        worker: 'DYNAMO-DB',
        action: 'TEAM SIGNUP',
        message: 'Failed to create team after sucessfully creating a user',
        userType: 'anonimus',
        error
      })

      try {
        await dbDeleteUser(email, teamName)
      } catch (error) {
        sendLog({
          worker: 'DYNAMO-DB',
          action: 'TEAM SIGNUP',
          message: 'Failed to roll back the user after failed team creation',
          userType: 'anonimus',
          severity: 'FATAL',
          error
        })
        throw error
      }

      throw error
    }
  }

  const promises = [Promise.resolve(accountId)]

  if (teamId) {
    promises.push(Promise.resolve(teamId))
  }

  return Promise.all(promises)
}

export const dbGetPersonalUser = async (email) => {
  const params = {
    TableName: 'personal-users',
    Key: {
      email: {
        S: email
      }
    }
  }  

  return db.send(new GetItemCommand(params))
}

export const dbGetTeamUser = async (email, teamName?) => {
  const shouldCheckTeam = Boolean(teamName)

  if (shouldCheckTeam) {
    const dynaUsers = await db.send(new QueryCommand({
      TableName: 'team-users',
      IndexName: 'teamName-email-index',
      KeyConditionExpression : 'teamName = :tn AND email = :em', 
      ExpressionAttributeValues : {
        ':tn': { S: teamName },
        ':em': { S: email },
      }
    }))

    const result = dynaUsers?.Count === 1
      ? { Item: dynaUsers.Items[0] }
      : { Item: null }

    return Promise.resolve(result)
  } else {
    return db.send(new GetItemCommand({
      TableName: 'team-users',
      Key: {
        email: {
          S: email
        }
      }
    }))
  }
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

export const dbDeleteUser = async (email, teamName?) => {
  const isTeamUser = Boolean(teamName)
  const table = isTeamUser ? 'team-users' : 'personal-users'

  const params = {
    TableName: table,
    Key: {
      email: {
        S: email
      }
    }
  }

  if (isTeamUser) {
    params['Key']['teamName'] = { S: teamName }
  }

  return db.send(new DeleteItemCommand(params))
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