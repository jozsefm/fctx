import { dbDeleteUser, dbQueryUserByAccountId } from 'lib/server/dynamoDb'
import { faunaGetOrgByOrgId, faunaGetTeamsByTeamIds, faunaGetUserByAccountId, faunaGetUsersbyAccountIds, serverClient, sessionClient } from 'lib/server/faunaDb'
import { checkSessionUser } from '../general'
import { query as q } from 'faunadb'
import { SessionUser } from 'types/SessionUser'

export const handleDeleteProfileRequest = async (req, logger): Promise<any> => {
  const sessionUser: SessionUser = req.session?.get('user')
  const { sessionError, accountId } = checkSessionUser({ sessionUser, logger })

  if (sessionError) {
    return { status: 400, message: sessionError }
  }

  logger.config({
    by: accountId
  })

  if (sessionUser.type === 'team' && !sessionUser.orgData?.isOrgAdmin) {
    logger.send({ message: `The user to delete through the PROFILE API was a team user, which is not allowed on the UI`, db: 'fauna', severity: 'ATTACK' })
    return { status: 400, message: '091 -- Bad request' }
  }

  let userToRemove
  try {
    userToRemove = await faunaGetUserByAccountId(accountId)
  } catch (error) {
    if (error && error.name === 'NotFound') {
      logger.send({ message: `The user to delete was not found`, db: 'fauna', severity: 'FATAL' })
      return { status: 400, message: '091 -- Bad request' }
    } else {
      logger.send({ message: `Error while querying the user to delete`, error, db: 'fauna' })
      return { status: 500, message: '092 -- Database error while deleting the user' }
    }
  }

  const { OK, status, message } = await deleteUser({ req, sessionUser, userToRemove, logger })
  
  if (OK) {
    if (sessionUser.orgData?.isOrgAdmin) {
      const orgId = userToRemove.data.orgId
      let org

      try {
        org = await faunaGetOrgByOrgId(orgId)
      } catch (error) {
        logger.send({ message: `Error while fetching org data`, error, db: 'fauna' })
        return { status: 500, message: '092 -- Database error while deleting the user' }
      }

      try {
        await serverClient.query(
          q.Delete(org.ref)
        )
      } catch (error) {
        logger.send({ message: `Error while deleting org data`, error, db: 'fauna' })
        return { status: 500, message: '092 -- Database error while deleting the user' }
      }

      const teamIds = Object.keys(userToRemove.data.teams)
      let teams

      try {
        teams = await faunaGetTeamsByTeamIds(teamIds)
      } catch (error) {
        logger.send({ message: `Error while fetching teams`, error, db: 'fauna' })
        return { status: 500, message: '092 -- Database error while deleting the user' }
      }

      try {
        await Promise.all(teams.map((team) => {
          return serverClient.query(
            q.Delete(team.ref)
          )
        }))
      } catch (error) {
        logger.send({ message: `Error while deleting teams`, error, db: 'fauna' })
        return { status: 500, message: '092 -- Database error while deleting the user' }
      }
      
      const memberIds = teams.reduce((acc, team) => {
        acc = [...acc, ...Object.keys(team.data.members)]
        return acc
      }, [])

      if (memberIds.length) {   
        let members
    
        try {
          members = await faunaGetUsersbyAccountIds(memberIds)
        } catch (error) {
          logger.send({ message: `Error while fetching team members`, error, db: 'fauna' })
          return { status: 500, message: '092 -- Database error while deleting the user' }
        }
    
        try {
          await Promise.all(members.data.map(member => {
            return serverClient.query(
              q.Delete(member.ref)
            )
          }))
        } catch (error) {
          logger.send({ message: `Error while deleting team members`, error, db: 'fauna' })
          return { status: 500, message: '092 -- Database error while deleting the user' }
        }
    
        // now do the same in dynamo
        let users
    
        try {
          users = await Promise.all(memberIds.map(accountId => {
            console.log(accountId)
            return dbQueryUserByAccountId(accountId)
          }))
        } catch (error) {
          logger.send({ message: `Error while fetching team members`, error, db: 'dynamo' })
          return { status: 500, message: '092 -- Database error while deleting the user' }
        }
    
        try {
          await Promise.all(users.map((dynaUser: any) => {
            const user = dynaUser.Items[0]
            return dbDeleteUser(user.email.S, user.groupId.S)
          }))
        } catch (error) {
          logger.send({ message: `Error while deleting team members`, error, db: 'dynamo' })
          return { status: 500, message: '092 -- Database error while deleting the user' }
        }
      }
    }
    logger.send({ message: `Success` })
  }

  return { status, message }
}

async function deleteUser({ req, sessionUser, userToRemove, logger }) {
  if (sessionUser) {
    try {
      await sessionClient(sessionUser.secret).query(q.Logout(true))
      req.session.destroy()
    } catch (error) {
      logger.send({ message: `Failed to log out a user`, error, db: 'fauna' })
      return { status: 500, message: '092 -- Database error while deleting the user' }
    }
  }

  try {
    await serverClient.query(
      q.Delete(userToRemove.ref)
    )
  } catch (error) {
    logger.send({ message: `Database error while deleting the user`, error, db: 'fauna', severity: 'FATAL' })
    return { status: 500, message: '092 -- Database error while deleting the user' }
  }

  let dynaUser
  try {
    dynaUser = await dbQueryUserByAccountId(userToRemove.data.email)
    if (!dynaUser.Items[0]) {
      logger.send({ message: `The user to remove exists in FanuaDB but doesn't in Dynamo`, severity: 'FATAL' })
      return { status: 500, message: '092 -- Database error while deleting the user' }
    }
  } catch (error) {
    logger.send({ message: `Error while querying the user to be removed`, error, db: 'dynamo' })
    return { status: 500, message: '092 -- Database error while deleting the user' }
  }

  dynaUser = dynaUser.Items[0]

  try {
    await dbDeleteUser(dynaUser.email.S, dynaUser.groupId.S)
  } catch (error) {
    logger.send({ message: ` Database error while deleting the user`, error, db: 'dynamo', severity: 'FATAL' })
    return  { status: 500, message: '092 -- Database error while deleting the user' }
  }

  return { OK: true, status: 200, message: 'OK' }
}