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

export const sendSignUpConfirmation = async (address, name, confirmLink, teamDisplayName?, teamHandler?, organizationDisplayName?, orgHandler?) => {
  const templateData = { name, confirmLink }
  if (teamDisplayName) {
    templateData['teamDisplayName'] = teamDisplayName
    templateData['teamHandler'] = teamHandler
    templateData['organizationDisplayName'] = organizationDisplayName
    templateData['orgHandler'] = orgHandler
  }
  const email = new SendTemplatedEmailCommand({
    Template: teamDisplayName ? 'TeamConfirm' : 'Confirm',
    Destination: {
      ToAddresses: [address]
    },
    Source: EMAIL_FROM,
    ConfigurationSetName: 'fullcontextdevelopment',
    TemplateData: JSON.stringify(templateData)
  })

  return ses.send(email)
}

export const sendPasswordReset = async (address, name, resetLink, teamDisplayName?, teamHandler?) => {
  const templateData = { name, resetLink }
  if (teamDisplayName) {
    templateData['teamDisplayName'] = teamDisplayName
    templateData['teamHandler'] = teamHandler
  }
  const email = new SendTemplatedEmailCommand({
    Template: teamDisplayName ? 'TeamReset' : 'Reset',
    Destination: {
      ToAddresses: [address]
    },
    Source: EMAIL_FROM,
    ConfigurationSetName: 'fullcontextdevelopment',
    TemplateData: JSON.stringify(templateData)
  })

  return ses.send(email)
}

export const sendPasswordUpdateNotification = async (address, name, teamDisplayName?, teamHandler?) => {
  const templateData = { name }
  if (teamDisplayName) {
    templateData['teamDisplayName'] = teamDisplayName
    templateData['teamHandler'] = teamHandler
  }
  const email = new SendTemplatedEmailCommand({
    Template: teamDisplayName ? 'TeamUpdate' : 'Update',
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