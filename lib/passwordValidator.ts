import * as opst from 'owasp-password-strength-test/owasp-password-strength-test.js'


export const validPassword = password => {
  return opst.test(password)
}