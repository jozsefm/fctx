import { dynamoRenameOrg } from 'lib/server/dynamoDb'
import { faunaRenameOrg, faunaGetOrgByOrgId, faunaGetTeamsByTeamIds } from 'lib/server/faunaDb'
import { normalize } from 'lib/normalizeString'
import { checkSessionUser, validateHandler, validateRequestData, authorizeOrgAdmin } from '../general'

export const handleRenameOrgRequest = async (req, logger) => {
  let vr //validation result
  const sessionUser = req.session?.get('user')
  const { sessionError, accountId, orgData } = checkSessionUser({ sessionUser, logger })

  if (sessionError) {
    return { status: 400, message: sessionError }
  }

  vr = validateRequestData(req, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  const { data } = vr
  const { orgDisplayName } = data
  const { orgId } = orgData
  const newHandler = normalize(orgDisplayName)

  vr = await authorizeOrgAdmin(accountId, orgId, logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  vr = validateHandler(newHandler, 'organization', logger)
  if (!vr.OK) return { status: vr.status, message: vr.message }

  logger.config({
    orgId,
    orgDisplayName,
    by: accountId
  })

  let org
  try {
    org = await faunaGetOrgByOrgId(orgId)
    await faunaRenameOrg(org, orgDisplayName, newHandler)
  } catch (error) {
    logger.send({ message: `Failed to get or update org data`, error, db: 'fauna' })
    return { status: 500, message: '074 -- Database error' }
  }
  
  let teams
  try {
    teams = await faunaGetTeamsByTeamIds(Object.keys(org.data.teams))
  } catch (error) {
    logger.send({ message: `Failed to get teams data`, error, db: 'fauna' })
    return { status: 500, message: '074 -- Database error' }
  }
  
  let members
  try {
    members = Object.keys(org.data.admins).reduce((acc, curr) => {
      return {
        ...acc,
        [curr]: true
      }
    }, {})

    members = teams.map(team => Object.keys(team.data.members)).reduce((acc, memberIds) => {
      const memberMap = memberIds.reduce((acc, memberId) => {
        return {
          ...acc,
          [memberId]: false
        }
      }, {})

      return {
        ...acc,
        ...memberMap
      }
    }, members)

  } catch (error) {
    logger.send({ message: `Failed to combine stored data`, error})
    return { status: 500, message: '073 -- Data corruption' }
  }

  try {
    await dynamoRenameOrg(members, newHandler)
  } catch (error) {
    logger.send({ message: `Failed to update`, error, db: 'dynamo' })

    try {
      await faunaRenameOrg(org, org.data.orgDisplayName, org.data.orgHandler)
    } catch (error) {
      logger.send({ message: `Failed roll back fauna org data after failed dynamo db update`, error, db: 'fauna', severity: 'FATAL' })
    }

    return { status: 500, message: '074 -- Database error' }
  }

  req.session.set('user', {
    ...sessionUser,
    orgData: {
      ...sessionUser.orgData,
      orgDisplayName,
      orgHandler: newHandler
    }
  })
  await req.session.save()

  logger.send({ message: `Success` })
  return { status: 200, message: 'OK' }
}