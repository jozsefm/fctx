const MIN_IN_MS = 60000
export const MAX_REQUESTS = 3
export const requestLevelLimitMap = {
  1: 5 * MIN_IN_MS,
  2: 60 * MIN_IN_MS,
  3: 24 * 60 * MIN_IN_MS
}

// TODO delete this file and use the rate limitter from everywhere instead