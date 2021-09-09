import Redis from 'ioredis'

// This whole limiting only works for limiting repeated attempts made for the same input,
// but it's defenseless against random payloads because the lack of client identification as of now.
const MIN_IN_MS = 60000
const maxAttempts = {
  signup: 30,
  login: 6,
  logout: 20,
  confirm: 4,
  invite: 5,
  reset: 5,
  resend: 5,
  forgot: 5,
  team: 5,
  updateEmail: 4,
}
const limitMap = {
  signup: {
    1: 1 * MIN_IN_MS,
    2: 60 * MIN_IN_MS,
    3: 24 * 60 * MIN_IN_MS
  },
  login: {
    1: 1 * MIN_IN_MS,
    2: 60 * MIN_IN_MS,
    3: 24 * 60 * MIN_IN_MS
  },
  logout: {
    1: 1 * MIN_IN_MS,
    2: 60 * MIN_IN_MS,
    3: 24 * 60 * MIN_IN_MS
  },
  confirm: {
    1: 1 * MIN_IN_MS,
    2: 60 * MIN_IN_MS,
    3: 24 * 60 * MIN_IN_MS
  },
  reset: {
    1: 1 * MIN_IN_MS,
    2: 60 * MIN_IN_MS,
    3: 24 * 60 * MIN_IN_MS
  },
  resend: {
    1: 5 * MIN_IN_MS,
    2: 60 * MIN_IN_MS,
    3: 24 * 60 * MIN_IN_MS
  },
  forgot: {
    1: 5 * MIN_IN_MS,
    2: 60 * MIN_IN_MS,
    3: 24 * 60 * MIN_IN_MS
  },
  team: {
    1: 5 * MIN_IN_MS,
    2: 60 * MIN_IN_MS,
    3: 24 * 60 * MIN_IN_MS
  },
  invite: {
    1: 1 * MIN_IN_MS,
    2: 60 * MIN_IN_MS,
    3: 24 * 60 * MIN_IN_MS
  },
  updateEmail: {
    1: 1 * MIN_IN_MS,
    2: 60 * MIN_IN_MS,
    3: 24 * 60 * MIN_IN_MS
  },
    
}
const TTL = 24 * 60 * 60
const blockPeriods = {
  1: '1 minute',
  2: '1 hour',
  3: '24 hours'
}

export const isAllowed = async (id, type, logger): Promise<{ allow: boolean; case: string; remaining?: number; period?: string }> => {
  // await clearRedis(logger)
  // return { allow: true, case: 'normal'}
  const result = await (async () => {
    let redis
    try {
      redis = new Redis(parseInt(process.env.REDIS_PORT), process.env.REDIS_HOST, {
        username: process.env.REDIS_USER,
        password: process.env.REDIS_PW,
        showFriendlyErrorStack: true
      })
  
      let limitRecord
      const key = `type:${type}-id:${id}`
      try {
        limitRecord = await redis.hgetall(key)
      } catch (error) {
        logger.send({ message: `Redis failure to get record for: ${id}`, error })
        redis.disconnect()
        return { allow: true, case: 'error' }  // if redis is down, risk higher traffic than to block the site
      }
  
      if (limitRecord?.start) {
        let { start, attempts, level, banned } = limitRecord
        // Redis stores these as strings
        start = parseInt(start)
        attempts = parseInt(attempts)
        level = parseInt(level)
        banned = banned === 'true'
        if (banned) {
          redis.disconnect()
          return { allow: false, case: 'is-banned'}
        }
        const MAX_ATTEMPTS = maxAttempts[type]
        if ((!attempts && attempts !== 0) || attempts > MAX_ATTEMPTS) {
          redis.disconnect()
          logger.send({ message: `Rate limit attempt number of ${type} type is out of bounds somehow for account: ${id} - number: ${attempts}`, severity: 'ERROR' })
          return { allow: true, case: 'error' } // probably a programmer error let them forward
        }
        if (attempts === MAX_ATTEMPTS) {
          try {
            if (level === 3) {
              await redis.multi()
                .hset(key, 'banned', true)
                .expire(key, TTL) // reset the 24 hour TTL to cover the banning period
                .exec()
              logger.send({ message: `Rate limit ${type} banned the account: ${id}`, severity: 'WARNING' })
              redis.disconnect()
              return { allow: false, case: 'got-banned', period: blockPeriods[level]}
            }
            const nextLevel = level + 1
            await redis.hset(key, 'start', Date.now(), 'attempts', 0, 'level', nextLevel)
            redis.disconnect()
            logger.send({ message: `Rate limited user`, type, level: nextLevel })
            return { allow: false, case: 'limit-exceeded', period: blockPeriods[nextLevel]}
          } catch (error) {
            redis.disconnect()
            logger.send({ message: `Redis error while updating ${type} limits for user: ${id}. It should have been banned: ${level === 3}`, error })
            return { allow: true, case: 'error' }  // if redis is down, risk higher traffic than to block the site
          }
        } else if (attempts === 0 && level > 0) {
          const timeSinceLastAttempt = Date.now() - start
          const timeLimit = limitMap[type][level]
  
          if (timeSinceLastAttempt < timeLimit) {
            // TODO: display on UI
            redis.disconnect()
            return { allow: false, case: 'on-delay', period: blockPeriods[level]}
          }
        }
  
        try {
          const next = attempts + 1 // at the time of this code running the user is actually making the (attempts + 1)-nth attempt
          await redis.hset(key, 'start', Date.now(), 'attempts', next)
          redis.disconnect()
          const answer: { allow: boolean; case: string; remaining?: number; period?: string} = { allow: true, case: 'normal' }
          if (type === 'login' && attempts >= 3) {
            answer.remaining = 6 - attempts
            answer.period = blockPeriods[level + 1]
          }
          return answer
        } catch (error) {
          logger.send({ message: `Redis error while updating ${type} access number for user: ${id}`, error })
          redis.disconnect()
          return { allow: true, case: 'error' }  // if redis is down, risk higher traffic than to block the site
        }
      } else {
        try {
          await redis.multi()
            .hset(key, 'start', Date.now(), 'attempts', 2, 'level', 0, 'banned', false) // by the time this data will be read and checked it will be the second try already
            .expire(key, TTL)
            .exec()
          redis.disconnect()
          return { allow: true, case: 'normal'}
        } catch (error) {
          redis.disconnect()
          logger.send({ message: `Redis failure to set record for: ${id}`, error })
          return { allow: true, case: 'error' } // if redis is down, risk higher traffic than to block the site
        }
      }
    } finally {
      redis?.disconnect()
    }
  })()

  // console.log(result)
  return result
}


export const resetLimit = async (id, type, logger) => {
  let redis
  try {
    redis = new Redis(parseInt(process.env.REDIS_PORT), process.env.REDIS_HOST, {
      username: process.env.REDIS_USER,
      password: process.env.REDIS_PW,
      showFriendlyErrorStack: true
    })
    const key = `type:${type}-id:${id}`
    try {
      await redis.del(key)
    } catch (error) {
      logger.send({ message: `Redis failure to delete ${type} record for: ${id}`, error })
    }
  } finally {
    redis?.disconnect()
  }
}

export const clearRedis = async (logger) => {
  let redis
  try {
    redis = new Redis(parseInt(process.env.REDIS_PORT), process.env.REDIS_HOST, {
      username: process.env.REDIS_USER,
      password: process.env.REDIS_PW,
      showFriendlyErrorStack: true
    })
    
    await redis.flushdb()
    logger.send({ message: `Redis delete all keys - success` })
  } catch (error) {
    logger.send({ message: `Redis delete all keys - error`, error })
    redis?.disconnect() // im'n not sure if the finally is executed after returning from a catch
    return true // if redis is down, risk higher traffic than to block the site
  } finally {
    redis?.disconnect()
  }
}

export const checkRateLimit = async ({ id, type, shortTermLimit, longTermLimit, shortTermTTL, longTermTTL, logger }): Promise<{ allow: boolean; case: string; remaining?: number; period?: string }> => {
  // await clearRedis(logger)
  // return { allow: true, case: 'normal'}
  const key = `${type}:${id}`
  let redis
  try {
    redis = new Redis(parseInt(process.env.REDIS_PORT), process.env.REDIS_HOST, {
      username: process.env.REDIS_USER,
      password: process.env.REDIS_PW,
      showFriendlyErrorStack: true
    })

    const longTermRes = await handleCheck(redis, `lt-${key}`, logger, longTermTTL, longTermLimit)
    if (!longTermRes.allow) {
      return longTermRes
    }

    return await handleCheck(redis, key, logger, shortTermTTL, shortTermLimit)

  } finally {
    redis?.disconnect()
  }
}

export const resetRateLimit = async(id, type, logger) => {
  let redis
  try {
    redis = new Redis(parseInt(process.env.REDIS_PORT), process.env.REDIS_HOST, {
      username: process.env.REDIS_USER,
      password: process.env.REDIS_PW,
      showFriendlyErrorStack: true
    })
    
    const shortTermkey = `${type}:${id}`
    const longTermKey = `lt-${shortTermkey}`

    try {
      await redis.del(shortTermkey)
      await redis.del(longTermKey)
    } catch (error) {
      logger.send({ message: `Redis failure to delete ${type} record for: ${id}`, error })
    }
  } finally {
    redis?.disconnect()
  }
}

async function handleCheck(redis, id, logger, TTL, UPPER_LIMIT) {
  let limitRecord
  try {
    limitRecord = await redis.hgetall(id)
  } catch (error) {
    logger.send({ message: `Redis failure to get record for: ${id}`, error })
    return { allow: true, case: 'error' }  // if redis is down, risk higher traffic than to block the site
  }
  
  if (Object.keys(limitRecord).length) { // means it already has a set record
    let { attempts, banned } = limitRecord
    // Redis stores these as strings
    attempts = parseInt(attempts)
    banned = banned === 'true'
    
    if (banned) {
      return { allow: false, case: 'is-banned'}
    }

    if ((!attempts && attempts !== 0) || attempts > UPPER_LIMIT) {
      logger.send({ message: `Rate limit attempt number is out of bounds somehow for account: ${id} - number: ${attempts}`, severity: 'ERROR' })
      return { allow: true, case: 'error' } // probably a programmer error let them forward
    }

    if (attempts === UPPER_LIMIT) { // it's the number when the attempt should be blocked for the first time, it's one higher than the intuitive notion of allowed attempts.
      try {
        await redis.multi()
          .hset(id, 'banned', true)
          .expire(id, TTL) // reset the TTL to cover the banning period
          .exec()
        logger.send({ message: `Rate limit banned the account: ${id}`, severity: 'WARNING' })
        return { allow: false, case: 'got-banned' }
      } catch (error) {
        logger.send({ message: `Redis error while updating the limits for user: ${id} when it should have been banned`, error })
        return { allow: true, case: 'error' }  // if redis is down, risk higher traffic than to block the site
      }
    }

    try {
      const next = attempts + 1 // at the time of this code running the user is actually making the (attempts + 1)-nth attempt
      await redis.hset(id, 'attempts', next)
      return { allow: true, case: 'normal' }
    } catch (error) {
      logger.send({ message: `Redis error while updating the access number for user: ${id}`, error })
      return { allow: true, case: 'error' }  // if redis is down, risk higher traffic than to block the site
    }
  } else {
    try {
      await redis.multi()
        .hset(id, 'attempts', 2, 'banned', false) // by the time this data will be read and checked it will be the second try already
        .expire(id, TTL)
        .exec()
      return { allow: true, case: 'normal'}
    } catch (error) {
      logger.send({ message: `Redis failure to set record for: ${id}`, error })
      return { allow: true, case: 'error' } // if redis is down, risk higher traffic than to block the site
    }
  }
}