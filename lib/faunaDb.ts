import { DEFAULT_GROUP_ID, TEAM_STATUS } from 'constants/generic'
import { ACTIVE, CONFIRMED, INVITED, UNCONFIRMED } from 'constants/registrationStatus'
import faunadb, { query as q } from 'faunadb'
import { sendLog } from './logger'

export const serverClient = new faunadb.Client({
  secret: process.env.FAUNA_SERVER_KEY,
})

// Used for any authed requests.
export const sessionClient = (secret) => {
  return new faunadb.Client({
    secret,
  })
}

export const faunaSignUp = async ({
  password,
  userId,
  confirmToken,
  appEnvironment,
  groupId,
  orgId,
  orgHandler,
  orgDisplayName,
  teamId,
  teamHandler,
  teamDisplayName,
  members,
  identity
}) => {
  const isTeamUser = groupId !== DEFAULT_GROUP_ID
  let user, org, team, result
  if (isTeamUser) {
    const orgParams = {
      data: {
        orgId,
        orgHandler,
        orgDisplayName,
        admins:  { [userId]: ACTIVE },
        teams:  { [teamId]: TEAM_STATUS.ACTIVE }
      }
    }

    const teamParams = {
      data: {
        orgId,
        teamId,
        teamHandler,
        teamDisplayName,
        admins: { [userId]: ACTIVE },
        members: {},
        maxMembers: members,
        status: TEAM_STATUS.ACTIVE,
      }
    }

    try {
      org = await serverClient.query(
        q.Create(q.Collection('Organizations'), orgParams)
      )
    } catch (error) {
      sendLog({
        worker: 'FAUNA-DB',
        action: 'TEAM SIGNUP',
        message: 'Failed to create organization',
        db: 'fauna',
        identity
      })

      throw error //the caller handles it
    }
  
    try {
      team = await serverClient.query(
        q.Create(q.Collection('Teams'), teamParams)
      )
    } catch (error) {
      sendLog({
        worker: 'FAUNA-DB',
        action: 'TEAM SIGNUP',
        message: 'Failed to create team',
        db: 'fauna',
        identity
      })

      await rollback(org.ref, 'organization', 'team creation', identity)
  
      throw error //the caller handles it
    }
  }

  const userParams: any = {
    credentials: { password },
    data: {
      status: UNCONFIRMED,
      email: userId,
      confirmToken,
      confirmExpiryStart: Date.now(),
      appEnvironment
    },
  }

  if (isTeamUser) {
    userParams.data.isOrgAdmin = true
    userParams.data.orgId = orgId
    userParams.data.teams = {
      [teamId]: {
        teamId,
        admin: true
      }
    }
  }

  try {
    user = await serverClient.query(
      q.Create(q.Collection('Users'), userParams)
    )
  } catch (error) {
    sendLog({
      worker: 'FAUNA-DB',
      action: 'TEAM SIGNUP',
      message: 'Failed to create user',
      db: 'fauna',
      identity
    })

    await rollback(team.ref, 'team', 'user creation', identity)
    await rollback(org.ref, 'organization', 'user creation', identity)

    throw error
  }

  if (isTeamUser) {
    result = [Promise.resolve(user), Promise.resolve(org), Promise.resolve(team)]
  } else {
    result = [Promise.resolve(user)]
  }

  return Promise.all(result)
}

const rollback = async (ref, failure, entity, identity, throwError?) => {
  try {
    return await serverClient.query(
      q.Delete(ref)
    )
  } catch (error) {
    sendLog({
      worker: 'FAUNA-DB',
      action: 'TEAM SIGNUP',
      message: `Failed to roll back ${entity} after failed ${failure}`,
      severity: 'FATAL',
      db: 'fauna',
      identity,
      error
    })

    if (throwError) {
      throw error
    }
  }
}

export const faunaDeleteUserRecords = async (identity, failure, user, org, team) => {
  await rollback(user.ref, failure, 'user', identity, true)

  if (org) {
    await rollback(org.ref, failure, 'organization', identity, true)
  }
  
  if (team) {
    await rollback(team.ref, failure, 'team', identity, true)
  }
}

export const faunaCheckIfOrgIsUnique = async (orgHandler) => {
  try {
    await serverClient.query(q.Get(q.Match(q.Index('organization_by_orgHandler'), orgHandler)))
    return false
  } catch (error) {
    if (error && error.name === 'NotFound') {
      return true
    } else {
      throw error
    }
  }
}

export const faunaGetOrgsbyOrgIds = async (orgIds) => {
  return Promise.all(orgIds.map(async (id) => {
    return faunaGetOrgbyOrgId(id)
  }))
  // return await serverClient.query(q.Map(q.Paginate(q.Union(orgIds.map(id => q.Match(q.Index('organization_by_orgId'), id)))), q.Lambda('ref', q.Get(q.Var('ref')))))
}

export const faunaGetTeamsbyTeamIds = async (teamIds) => {
  return Promise.all(teamIds.map((id) => {
    return faunaGetTeamByTeamId(id)
  }))
}

export const faunaGetTeamByTeamId = async teamId => serverClient.query(q.Get(q.Match(q.Index('team_by_teamId'), teamId)))

export const faunaGetOrgbyOrgId = async orgId => serverClient.query(q.Get(q.Match(q.Index('organization_by_orgId'), orgId)))

export const faunaCreateInvitedUser = async ({
  orgId,
  teamId,
  accountId,
  inviteToken,
  appEnvironment
}) => {
  const team: any = await serverClient.query(q.Get(q.Match(q.Index('team_by_teamId'), teamId)))

  return Promise.all([
    serverClient.query(
      q.Create(
        q.Collection('Users'),
        {
          data: {
            status: INVITED,
            email: accountId,
            inviteToken,
            inviteExpiryStart: Date.now(),
            appEnvironment,
            orgId,
            teams: {
              [teamId]: {
                teamId,
                member: true
              }
            }
          },
        },
      )
    ),
    serverClient.query(
      q.Update(
        team.ref,
        {
          data: {
            members: {
              [accountId]: INVITED
            }
          }
        }
      )
    )
  ])
}

export const faunaRollbackTeamMember = async (user, team, logger, action = 'rolling back') => {
  const accountId = user.data.email
  try {
    await serverClient.query(
      q.Delete(user.ref)
    )
  } catch (error) {
    logger.send({ message: `Failure in ${action} the member user in FaunaDB`, accountId, error, db: 'fauna', severity: 'FATAL' })
    return { error: true }
  }
  logger.send({ message: `Success in ${action} the member user in FaunaDB`, accountId, db: 'fauna' })
  
  try {
    await serverClient.query(
      q.Update(
        team.ref,
        {
          data: {
            members: {
              [accountId]: null
            }
          }
        }
      )
    )
  } catch (error) {
    logger.send({ message: `Failure in ${action} membership from the team: ${team.data.teamHandler} `, accountId, error, db: 'fauna', severity: 'FATAL' })
    return { error: true }
  }
  logger.send({ message: `Success in ${action} membership from the team: ${team.data.teamHandler} in FaunaDB`, accountId, db: 'fauna' })
  return { } // otherwise the destructoring dies at the call site
}

export const faunaGetUserByInviteToken = async inviteToken => serverClient.query(q.Get(q.Match(q.Index('user_by_inviteToken'), inviteToken)))

export const faunaGetUserByAccountId = async accountId => serverClient.query(q.Get(q.Match(q.Index('user_by_email'), accountId)))

export const faunaGetUsersbyAccountIds = async (accountIds) => {
  // return Promise.all(userIds.map(async (id) => {
  //   return faunaGetUserbyUserId(id)
  // }))
  return await serverClient.query(q.Map(q.Paginate(q.Union(accountIds.map(id => q.Match(q.Index('user_by_email'), id)))), q.Lambda('ref', q.Get(q.Var('ref')))))
}

export const faunaPutTeamMemberBack = async ({
  orgId,
  teamId,
  accountId,
  confirmedAt,
  team
}) => {
  return Promise.all([
    serverClient.query(
      q.Create(
        q.Collection('Users'),
        {
          data: {
            status: CONFIRMED,
            confirmedAt,
            email: accountId,
            orgId,
            teams: {
              [teamId]: {
                teamId,
                member: true
              }
            },
            shouldResetPassword: true
          },
        },
      )
    ),
    serverClient.query(
      q.Update(
        team.ref,
        {
          data: {
            members: {
              [accountId]: CONFIRMED
            }
          }
        }
      )
    )
  ])
}