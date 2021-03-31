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

export const sendSignUpConfirmation = async (address, name, confirmLink, teamName?, teamId?) => {
  const templateData = { name, confirmLink }
  if (teamName) {
    templateData['teamName'] = teamName
    templateData['teamId'] = teamId
  }
  const email = new SendTemplatedEmailCommand({
    Template: teamName ? 'TeamConfirm' : 'Confirm',
    Destination: {
      ToAddresses: [address]
    },
    Source: EMAIL_FROM,
    ConfigurationSetName: 'fullcontextdevelopment',
    TemplateData: JSON.stringify(templateData)
  })

  return ses.send(email)
}

export const sendPasswordReset = async (address, name, resetLink, teamName?, teamId?) => {
  const templateData = { name, resetLink }
  if (teamName) {
    templateData['teamName'] = teamName
    templateData['teamId'] = teamId
  }
  const email = new SendTemplatedEmailCommand({
    Template: teamName ? 'TeamReset' : 'Reset',
    Destination: {
      ToAddresses: [address]
    },
    Source: EMAIL_FROM,
    ConfigurationSetName: 'fullcontextdevelopment',
    TemplateData: JSON.stringify(templateData)
  })

  return ses.send(email)
}

export const sendPasswordUpdateNotification = async (address, name, teamName?, teamId?) => {
  const templateData = { name }
  if (teamName) {
    templateData['teamName'] = teamName
    templateData['teamId'] = teamId
  }
  const email = new SendTemplatedEmailCommand({
    Template: teamName ? 'TeamUpdate' : 'Update',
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