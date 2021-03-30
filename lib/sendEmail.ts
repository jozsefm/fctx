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

export const sendPasswordReset = async (address, name, resetLink) => {
  const email = new SendTemplatedEmailCommand({
    Template: 'Reset',
    Destination: {
      ToAddresses: [address]
    },
    Source: EMAIL_FROM,
    ConfigurationSetName: 'fullcontextdevelopment',
    TemplateData: JSON.stringify({ name, resetLink })
  })

  return ses.send(email)
}

export const sendPasswordUpdateNotification = async (address, name) => {
  const email = new SendTemplatedEmailCommand({
    Template: 'Update',
    Destination: {
      ToAddresses: [address]
    },
    Source: EMAIL_FROM,
    ConfigurationSetName: 'fullcontextdevelopment',
    TemplateData: JSON.stringify({ name })
  })

  return ses.send(email)
}