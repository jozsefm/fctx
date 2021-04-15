import { SESClient, SendTemplatedEmailCommand } from '@aws-sdk/client-ses'
import { EMAIL_FROM } from '../constants/generic'
import { sendLog } from './logger'

const ses = new SESClient({
  credentials: {
    accessKeyId: process.env.OWN_AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.OWN_AWS_SECRET_ACCESS_KEY
  },
  region: process.env.OWN_AWS_REGION
})

type SignupConfirmParams = {
  email
  name
  confirmLink
  teamDisplayName?: string
  teamHandler?: string
  orgDisplayName?: string
  orgHandler?: string
}
export const sendSignUpConfirmation = async ({ email: address, name, confirmLink, teamDisplayName, teamHandler, orgDisplayName, orgHandler } : SignupConfirmParams) => {
  const templateData = { name, confirmLink }
  if (teamDisplayName && orgDisplayName) {
    templateData['teamDisplayName'] = teamDisplayName
    templateData['organizationDisplayName'] = orgDisplayName
  }
  if (teamHandler && orgHandler) {
    templateData['teamHandler'] = teamHandler
    templateData['orgHandler'] = orgHandler
  }
  const email = new SendTemplatedEmailCommand({
    Template: teamHandler ? teamDisplayName ? 'TeamConfirm' : 'TeamConfirmResend' :  'Confirm',
    Destination: {
      ToAddresses: [address]
    },
    Source: EMAIL_FROM,
    ConfigurationSetName: 'fullcontextdevelopment',
    TemplateData: JSON.stringify(templateData)
  })

  return ses.send(email)
}

export const sendPasswordReset = async (address, name, resetLink, orgHandler?, teamHandler?) => {
  const templateData = { name, resetLink }
  if (teamHandler) {
    templateData['teamHandler'] = teamHandler
    templateData['orgHandler'] = orgHandler
  }
  const email = new SendTemplatedEmailCommand({
    Template: teamHandler ? 'TeamReset' : 'Reset',
    Destination: {
      ToAddresses: [address]
    },
    Source: EMAIL_FROM,
    ConfigurationSetName: 'fullcontextdevelopment',
    TemplateData: JSON.stringify(templateData)
  })

  return ses.send(email)
}

export const sendPasswordUpdateNotification = async (address, name) => {
  const templateData = { name }
  const email = new SendTemplatedEmailCommand({
    Template: 'Update',
    Destination: {
      ToAddresses: [address]
    },
    Source: EMAIL_FROM,
    ConfigurationSetName: 'fullcontextdevelopment',
    TemplateData: JSON.stringify(templateData)
  })

  return ses.send(email)
}

export const sendTeamReminder = async (address, name, groups) => {
  const email = new SendTemplatedEmailCommand({
    Template: 'TeamReminder',
    Destination: {
      ToAddresses: [address]
    },
    Source: EMAIL_FROM,
    ConfigurationSetName: 'fullcontextdevelopment',
    TemplateData: JSON.stringify({ name, groups })
  })

  return ses.send(email)
}