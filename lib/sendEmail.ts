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

export const sendSignUpConfirmation = async (address, name, confirmLink, teamDisplayName?, teamName?) => {
  const templateData = { name, confirmLink }
  if (teamDisplayName) {
    templateData['teamDisplayName'] = teamDisplayName
    templateData['teamName'] = teamName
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

export const sendPasswordReset = async (address, name, resetLink, teamDisplayName?, teamName?) => {
  const templateData = { name, resetLink }
  if (teamDisplayName) {
    templateData['teamDisplayName'] = teamDisplayName
    templateData['teamName'] = teamName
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

export const sendPasswordUpdateNotification = async (address, name, teamDisplayName?, teamName?) => {
  const templateData = { name }
  if (teamDisplayName) {
    templateData['teamDisplayName'] = teamDisplayName
    templateData['teamName'] = teamName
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

export const sendTeamReminder = async (address, name, teams) => {
  const email = new SendTemplatedEmailCommand({
    Template: 'TeamReminder',
    Destination: {
      ToAddresses: [address]
    },
    Source: EMAIL_FROM,
    ConfigurationSetName: 'fullcontextdevelopment',
    TemplateData: JSON.stringify({ name, teams })
  })

  return ses.send(email)
}