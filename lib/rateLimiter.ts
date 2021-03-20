import Redis from 'ioredis'

const MIN_IN_MS = 60000
const maxAttempts = {
  login: 10,
  account: 3,
  confirm: 3,
  reset: 3
}
const limitMap = {
  login: {
    1: 1 * MIN_IN_MS,
    2: 60 * MIN_IN_MS,
    3: 24 * 60 * MIN_IN_MS
  },
  account: {
    1: 5 * MIN_IN_MS,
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
  }

}
const TTL = 24 * 60 * 60

export const isAllowed = async (id, type, logger) => {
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
      console.log(limitRecord)
    } catch (error) {
      logger.send({ message: `Redis failure to get record for: ${id}`, error })
      redis.disconnect()
      return { allow: true }  // if redis is down, risk higher traffic than to block the site
    }

    if (limitRecord?.start) {
      let { start, attempts, level, banned } = limitRecord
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
        logger.send({ message: `Rate limit attempt number is out of bounds somehow for account: ${id} - number: ${attempts}`, severity: 'ERROR' })
        return { allow: true } // probably a programmer error let them forward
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
            return { allow: false, case: 'got-banned'}
          }
          await redis.hset(key, 'start', Date.now(), 'attempts', 0, 'level', level + 1)
          redis.disconnect()
          return { allow: false, case: 'limit-exceeded', level: level + 1}
        } catch (error) {
          redis.disconnect()
          logger.send({ message: `Redis error while updating ${type} limits for user: ${id}. It should have been banned: ${level === 3}`, error })
          return { allow: true }  // if redis is down, risk higher traffic than to block the site
        }
      } else if (attempts === 0 && level > 0) {
        const timeSinceLastAttempt = Date.now() - start
        const timeLimit = limitMap[type][level]

        if (timeSinceLastAttempt < timeLimit) {
          // TODO: display on UI
          redis.disconnect()
          return { allow: false, case: 'on-delay'}
        }
      }

      try {
        await redis.hset(key, 'start', Date.now(), 'attempts', attempts + 1)
        redis.disconnect()
        return { allow: true, case: 'normal'}
      } catch (error) {
        logger.send({ message: `Redis error while updating ${type} access number for user: ${id}`, error })
        redis.disconnect()
        return { allow: true }  // if redis is down, risk higher traffic than to block the site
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
        return { allow: true } // if redis is down, risk higher traffic than to block the site
      }
    }
  } finally {
    redis?.disconnect()
  }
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
    return true // if redis is down, risk higher traffic than to block the site
  } finally {
    redis?.disconnect()
  }
}