import faunadb from 'faunadb'

export const serverClient = new faunadb.Client({
  secret: process.env.FAUNA_SERVER_KEY,
})

// Used for any authed requests.
export const sessionClient = (secret) => {
  return new faunadb.Client({
    secret,
  })
}