import { NextApiRequest, NextApiResponse } from 'next'
import { query as q } from 'faunadb'
import { v4 as uuidv4 } from 'uuid'
import { isEmailBurner } from 'burner-email-providers'
import isAuthorized from 'lib/devAuthorizer'
import { getLogger } from 'lib/logger'
import { faunaSignUp, serverClient, faunaCheckIfOrgIsUnique, faunaGetOrgsbyOrgIds, faunaGetTeamsByTeamIds, faunaGetUsersbyAccountIds } from 'lib/faunaDb'
import { INVITED, UNCONFIRMED } from 'constants/registrationStatus'
import { sendPasswordReset, sendTeamReminder, getEmailActionData } from 'lib/sendEmail'
import br from 'lib/badRequest'
import { isValidByProEmailValidator } from 'lib/emailValidator'
import { validPassword } from 'lib/passwordValidator'
import { dynamoGetUser, dbSignup, dbDeleteUser, dbGetTeamUserByEmail } from 'lib/dynamoDb'
import { normalize } from 'lib/normalizeString'
import { DEFAULT_GROUP_ID, DEFAULT_GROUP_NAME, USER_TYPES } from 'constants/generic'
import { checkEmailParam } from 'lib/emailUtilsServerOnly'
import { createDiscordInvite } from 'lib/api/discord'
import { checkRateLimit } from 'lib/rateLimiter'
import { getServerFingerprint } from 'lib/serverFingerprint'
import { getUser } from 'lib/db/getUser'
import { signupUser } from 'lib/db/signup'

const actionTypes = ['signup', 'reminder', 'check']
const accountTypes = ['personal', 'team']

export default async (req: NextApiRequest, res: NextApiResponse) => {
  const action = req.query?.action as string // It can be a string[] as well per official type declaration
  const sessionId = req.cookies['fcd-session-id']  // the second option is for signup which is called from the client and doesn't follow the structure of the internal calls from the Captcha API
  const deviceId = req.cookies['fcd-device-id']
  // TODO check userType and sessionId are valid befor setting them
  const logger = getLogger({ worker: 'ACCOUNT-NEXT', sessionId, deviceId })
  const rateLimitConfig = {
    shortTermLimit: 15,
    longTermLimit: 20,
    shortTermTTL: 60,
    longTermTTL: 24 * 60 * 60,
    logger
  }

  if (req.method !== 'POST') {
    logger.send({ message: `Wrong method access attempt: ${req.method}`, severity: 'WARNING' })
    return res.end()
  }

  if (!action) {
    logger.send({ message: `Access attempt without action`, severity: 'WARNING' })
    return res.end()
  }

  if (!actionTypes.includes(action)) {
    logger.send({ message: `Bad request - wrong action. First 30 characters: ${action.slice(0, 30)}`, severity: 'WARNING' })
    return res.status(400).json({message: '004 -- Wrong action'})
  }

  logger.config({ action })

  if (!isAuthorized(req)) {
    logger.send({ message: `Unauthorized access attempt`, severity: 'ATTACK' })
    return res.end()
  }

  if (!sessionId) {
    logger.send({ message: `Access attempt without sessionId`, severity: 'ATTACK' })
    return res.end()
  }

  if (!deviceId) {
    logger.send({ message: `Access attempt without deviceId`, severity: 'ATTACK' })
    return res.end()
  }

  const serverFingerPrint = getServerFingerprint(req.headers)

  const id = deviceId + serverFingerPrint

  let data: any

  try {
    data = JSON.parse(req.body).data
  } catch (error) {
    logger.send({ message: 'Bad request - malformed action data', error, severity: 'WARNING' })
    return res.status(400).json({message: '018 -- Malformed action data'})
  }

  if (!data) {
    logger.send({ message: `Bad request - missing the data parameter`, severity: 'WARNING' })
    return res.status(400).json({message: '003 -- Missing parameters'})
  }

  if (action === 'signup') {
    const { email, name, type, team, size, checkoutId } = data
    const { allow } = await checkRateLimit({
      id,
      type: 'signup',
      ...rateLimitConfig
    })

    if (!allow) {
      return res.status(400).json({message: '027 -- Ratelimit exceeded'})
    }

    if (!email || !type) {
      logger.send({ message: `Bad request - address: ${!email} and/or account type: ${!type}`, severity: 'ATTACK' })
      return res.status(403).json({message: '015 -- Stop right there criminal scum!'})
    }
    
    if (!email.length || email.length > 100) {
      logger.send({ message: `Bad request - out of bounds email length. Length: ${email.length}. First 30 chars attached.`, email: `${email.slice(0, 30)}`, severity: 'ATTACK' })
      return res.status(403).json({message: '015 -- Stop right there criminal scum!'})
    }
    
    if (!isValidByProEmailValidator(email)) {
      logger.send({ message: `Invalid email address was use to check sign up data`, email, severity: 'ATTACK' })
      return res.status(403).json({message: '015 -- Stop right there criminal scum!'})
    }
    
    if (isEmailBurner(email)) {
      logger.send({ message: `One time email address was used to sign up`, email, severity: 'WARNING' })
      return res.status(403).json({message: '015 -- Stop right there criminal scum!'})
    }

    logger.config({
      email: email
    })
    
    if (!accountTypes.includes(type)) {
      logger.send({ message: `Bad request - invalid account type. First 30 chars: ${type?.slice(0, 30)}`, severity: 'ATTACK' })
      return res.status(400).json({message: '033 -- Wrong accountType'})
    }
    
    if (type === USER_TYPES.PERSONAL) {
      if (team) {
        logger.send({ message: `Bad request - team data sent with personal account type`, severity: 'ATTACK' })
        return res.status(400).json({message: '034 -- Wrong request'})
      }
      if (!name || !name.length || name.length > 100) {
        logger.send({ message: `Bad request - Name is missing or out of bounds. Length: ${name?.length}. First 30 chars: ${name?.slice(0, 30)}`, severity: 'ATTACK' })
        return res.status(400).json({message: '021 -- Wrong name'})
      }
      logger.config({
        accountType: USER_TYPES.PERSONAL
      })
    }

    if (type === USER_TYPES.TEAM) {
      if (name) {
        logger.send({ message: `Bad request - personal account data sent with team user type`, severity: 'ATTACK' })
        return res.status(400).json({message: '034 -- Wrong request'})
      }
      if (!size || typeof size !== 'number' || size < 3 || size > 100) {
        logger.send({ message: `Bad request - invalid team size`, severity: 'ATTACK' })
        return res.status(400).json({message: '036 -- Wrong request'})
      }

      if (!team || typeof team !== 'string' || team.length > 100) {
        logger.send({ message: `Bad request - invalid team name`, severity: 'ATTACK' })
        return res.status(400).json({message: '037 -- Wrong request'})
      }
    }
    
    const isTeam = type === USER_TYPES.TEAM

    if (isTeam) {
      logger.config({
        type: USER_TYPES.TEAM,
        team
      })
    }

    { // creating block scope to allow using const { user, error } multiple times in the file
      const { user, error } = await getUser({email})
    
      if (error) {
        return res.status(500).json({message: '014 -- Database error at signup.'})
      }
      if (user) {
        logger.send({ message: `Tried to re-register an email address` })
        return res.status(422).json({message: `${isTeam ? '038' : '011'} -- The email address is already in use`})
      }
    }

    let discordInvite
    try {
      discordInvite = await createDiscordInvite(size)
    } catch (error) {
      logger.send({ message: `Error while generating Discord invite for new user`, db: 'fauna', error })
      return res.status(500).json({message: '061 -- DB error while updating status'})
    }

    const params = { email, discordInvite, checkoutId, name: isTeam ? team : name, role: type, confirmed: false, sessionLimit: getMaxSessionsAllowed(size) }
  
    { // creating block scope to allow using const { user, error } multiple times in the file

      const { user, error } = await signupUser(params)
      if (error) {
        return res.status(500).json({message: '014 -- Database error at signup.'})
      }
      if (user) {
        logger.send({ message: `Success creating the new account` })
        return res.status(200).json({message: 'SUCCESS'}) // TODO return THE HASH so autologin can happen.
      }
    }
  } else if (action === 'check') {
    const { email } = data
    const { allow } = await checkRateLimit({
      id,
      type: 'check',
      ...rateLimitConfig
    })
    
    const errors = {}
    if (!allow) {
      errors['limited'] = true
      return res.status(400).json({message: `082 -- ${JSON.stringify(errors)}`})
    }

    if (!email) {
      logger.send({ message: `Bad request - address: ${!email} and/or account type:`, severity: 'ATTACK' })
      return res.status(403).json({message: '015 -- Stop right there criminal scum!'})
    }
    
    if (!email.length || email.length > 100) {
      logger.send({ message: `Bad request - out of bounds email length. Length: ${email.length}. First 30 chars attached.`, email: `${email.slice(0, 30)}`, severity: 'ATTACK' })
      return res.status(403).json({message: '015 -- Stop right there criminal scum!'})
    }
    
    if (!isValidByProEmailValidator(email)) {
      logger.send({ message: `Invalid email address was use to check sign up data`, email, severity: 'ATTACK' })
      return res.status(403).json({message: '015 -- Stop right there criminal scum!'})
    }
    
    if (isEmailBurner(email)) {
      errors['burner'] = true
    }

    logger.config({
      email: email
    })
    
    const { user, error } = await getUser({email})
  
    if (error) {
      return res.status(500).json({message: '014 -- Database error at signup.'})
    }
    if (user) {
      errors['email'] = true
    }

    const noIssues = !Object.keys(errors).length
    return res.status(noIssues ? 200 : 400).json({message: `${noIssues ? '' : '082 -- ' + JSON.stringify(errors)}`})
  }

  return res.end() // just to make sure it won't hang in some weird and mystical case
}

function getMaxSessionsAllowed(size) {
  return !size ? 4 :
    size * 2
}