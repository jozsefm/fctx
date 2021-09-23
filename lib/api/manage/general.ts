import { dbQueryUsersByAccountIds } from "lib/server/dynamoDb"
import { faunaGetUsersbyAccountIds } from "lib/server/faunaDb"

export const getDetailedTeamData = async (memberIds, teamId, logger) => {
  let users
  try {
    users = await faunaGetUsersbyAccountIds(memberIds)
    if (!users?.data?.length) {
      logger.send({ message: `Didn't find any of the included members`, db: 'fauna', severity: 'FATAL' })
      return { status: 400, message: `062 -- Bad request` }
    }
  } catch (error) {
    if (error && error.name === 'NotFound') {
      logger.send({ message: `Didn't find some of the included members`, db: 'fauna', severity: 'ERROR' })
      return { status: 400, message: `062 -- Bad request` }
    } else {
      logger.send({ message: `Error while querying team member data`, error, db: 'fauna' })
      return { status: 500, message: `063 -- Database error while fetching team data` }
    }
  }

  let dynaUsers
  try {
    dynaUsers = await dbQueryUsersByAccountIds(users.data.map(user => user.data.email))
    if (!dynaUsers?.length) {
      logger.send({ message: `All of the team members exists in FanuaDB but doesn't in Dynamo`, severity: 'FATAL' })
      return { status: 500, message: `063 -- Database error while fetching team data` }
    }
  } catch (error) {
    logger.send({ message: `Error while querying team member data`, error, db: 'dynamo' })
    return { status: 500, message: `063 -- Database error while fetching team data` }
  }

  let team
  try {
    const memberStatusById = memberIds.reduce((acc, memberId) => {
      return {
        ...acc,
        [memberId]: {}
      }
    }, {})

    users.data.forEach(user => {
      memberStatusById[user.data.email].status = user.data.status
      memberStatusById[user.data.email].admin = Boolean(user.data.teams[teamId].admin)
      memberStatusById[user.data.email].time = user.data.status === 'invited' ? user.data.inviteExpiryStart : user.data.confirmedAt
    })

    team = dynaUsers.map(dynaUser => {
      const member = dynaUser.Items[0]
      return {
        email: member.email.S,
        name: member.name.S,
        accountId: member.accountId.S,
        status: memberStatusById[member.accountId.S].status,
        admin: memberStatusById[member.accountId.S].admin,
        time: memberStatusById[member.accountId.S].time
      }
    })
  } catch (error) {
    logger.send({ message: `Error while processing team member data`, error, severity: 'FATAL' })
    return { status: 500, message: `063 -- Data integrity error in stored team data` }
  }
  
  return { team }
}