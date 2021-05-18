// The goal will be to validate from the DB that the user has the right to access the training.
// It might be best checked at login time and saved in the session.
// A check should still happen but the source should be the session cookie.
const validOperations = ['TRAINING']

export const isAuthorized = (user, operation) => { return true }