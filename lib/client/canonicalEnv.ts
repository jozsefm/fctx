let canonical = false

export const setCanonical = val => {
  canonical = Boolean(val)
}

export const isCanonical = () => canonical