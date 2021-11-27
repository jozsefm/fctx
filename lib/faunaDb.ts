import { DEFAULT_GROUP_ID, TEAM_STATUS } from 'constants/generic'
import { ACTIVE, CONFIRMED, INVITED, UNCONFIRMED, BLOCKED } from 'constants/registrationStatus'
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
  groupId,
  orgId,
  orgHandler,
  orgDisplayName,
  teamId,
  teamHandler,
  teamDisplayName,
  members,
  sessionId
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
        sessionId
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
        sessionId
      })

      await rollback(org.ref, 'organization', 'team creation', sessionId)
  
      throw error //the caller handles it
    }
  }

  const userParams: any = {
    credentials: { password },
    data: {
      status: UNCONFIRMED,
      email: userId,
      confirmToken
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
      sessionId
    })

    await rollback(team.ref, 'team', 'user creation', sessionId)
    await rollback(org.ref, 'organization', 'user creation', sessionId)

    throw error
  }

  if (isTeamUser) {
    result = [Promise.resolve(user), Promise.resolve(org), Promise.resolve(team)]
  } else {
    result = [Promise.resolve(user)]
  }

  return Promise.all(result)
}

const rollback = async (ref, failure, entity, sessionId, throwError?) => {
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
      sessionId,
      error
    })

    if (throwError) {
      throw error
    }
  }
}

export const faunaDeleteUserRecords = async (sessionId, failure, user, org, team) => {
  await rollback(user.ref, failure, 'user', sessionId, true)

  if (org) {
    await rollback(org.ref, failure, 'organization', sessionId, true)
  }
  
  if (team) {
    await rollback(team.ref, failure, 'team', sessionId, true)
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

export const faunaCheckIfTeamHandlerIsUnique = async (orgId, teamHandler) => {
  try {
    await serverClient.query(q.Get(q.Match(q.Index('team_by_orgId_and_teamHandler'), orgId, teamHandler)))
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
    return faunaGetOrgByOrgId(id)
  }))
  // return await serverClient.query(q.Map(q.Paginate(q.Union(orgIds.map(id => q.Match(q.Index('organization_by_orgId'), id)))), q.Lambda('ref', q.Get(q.Var('ref')))))
}

export const faunaGetTeamsByTeamIds = async (teamIds) => {
  return Promise.all(teamIds.map((id) => {
    return faunaGetTeamByTeamId(id)
  }))
}

export const faunaGetTeamByTeamId = async teamId => serverClient.query(q.Get(q.Match(q.Index('team_by_teamId'), teamId)))

export const faunaGetOrgByOrgId = async orgId => serverClient.query(q.Get(q.Match(q.Index('organization_by_orgId'), orgId)))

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
            status: BLOCKED,
            confirmedAt,
            email: accountId,
            orgId,
            teams: {
              [teamId]: {
                teamId,
                member: true
              }
            },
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

export const faunaUpdateInvitedUser = async ({
  user,
  inviteToken,
  appEnvironment,
}) => {

  return serverClient.query(
    q.Update(
      user.ref,
      {
        data: {
          status: INVITED,
          inviteToken,
          inviteExpiryStart: Date.now(),
          appEnvironment
        },
      },
    )
  )
}

export const faunaChangeTeamAdminStatus = async ({
  user,
  teamId,
  isAdmin
}) => {
  return serverClient.query(
    q.Update(
      user.ref,
      {
        data: {
          teams: {
            [teamId]: {
              admin: isAdmin
            }
          },
        },
      },
    )
  )
}

export const faunaRenameTeam = async ( team, teamDisplayName, teamHandler ) => {
  return serverClient.query(
    q.Update(
      team.ref,
      {
        data: {
          teamDisplayName,
          teamHandler
        }
      },
    )
  )
}

export const faunaRenameOrg = async ( org, orgDisplayName, orgHandler ) => {
  return serverClient.query(
    q.Update(
      org.ref,
      {
        data: {
          orgDisplayName,
          orgHandler
        }
      },
    )
  )
}

export const faunaGetSessionsByRef = async (ref) => {
  return serverClient.query(q.Paginate(q.Match(q.Index('tokens_by_instance'), ref)))
}

export const faunaGetUserByRef = async ( ref ) => {
  return serverClient.query(
    q.Get(ref)
  )
}

export const faunaStoreEmailUpdateData = async ({
  user,
  updateEmailToken,
  appEnvironment,
}) => {

  return serverClient.query(
    q.Update(
      user.ref,
      {
        data: {
          updateEmailToken,
          updateEmailExpiryStart: Date.now(),
          appEnvironment
        },
      },
    )
  )
}

export const faunaRemoveEmailUpdateData = async (user) => {
  return serverClient.query(
    q.Update(
      user.ref,
      {
        data: {
          appEnvironment: null,
          updateEmailToken: null,
          updateEmailExpiryStart: null
        }
      }
    )
  )
}