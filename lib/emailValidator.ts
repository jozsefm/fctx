import Validator from 'email-validator-pro'

const validator = new Validator()

export const validEmail = address => validator.isValidAddress(address)