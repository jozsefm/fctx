import { SESClient, SendTemplatedEmailCommand } from '@aws-sdk/client-ses'
import { v4 as uuidv4 } from 'uuid'
import { DEFAULT_GROUP_ID, DEFAULT_GROUP_NAME, EMAIL_FROM } from '../constants/generic'
import { sendLog } from './logger'

const ses = new SESClient({
  credentials: {
    accessKeyId: process.env.OWN_AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.OWN_AWS_SECRET_ACCESS_KEY
  },
  region: process.env.OWN_AWS_REGION
})

const teamTemplates = ['TeamConfirm', 'TeamConfirmResend']

type SignupConfirmParams = {
  email
  name
  confirmLink
  teamDisplayName?: string
  teamHandler?: string
  orgDisplayName?: string
  orgHandler?: string
  Template: 'TeamConfirm' | 'TeamConfirmResend' | 'Confirm' | 'ConfirmResend'
}
export const sendSignUpConfirmation = async ({ email: address, name, confirmLink, teamDisplayName, teamHandler, orgDisplayName, orgHandler, Template } : SignupConfirmParams) => {
  const templateData = { name, confirmLink }
  const isTeamAccount = teamHandler !== DEFAULT_GROUP_NAME
  if (teamTemplates.includes(Template)) {
    templateData['teamHandler'] = teamHandler
    templateData['orgHandler'] = orgHandler
  }
  if (Template === 'TeamConfirm') {
    templateData['teamDisplayName'] = teamDisplayName
    templateData['organizationDisplayName'] = orgDisplayName
  }
  const email = new SendTemplatedEmailCommand({
    Template,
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
    Template: teamHandler !== DEFAULT_GROUP_NAME ? 'TeamReset' : 'Reset',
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

export const sendTeamReminder = async (address, name, group) => {
  const email = new SendTemplatedEmailCommand({
    Template: 'TeamReminder',
    Destination: {
      ToAddresses: [address]
    },
    Source: EMAIL_FROM,
    ConfigurationSetName: 'fullcontextdevelopment',
    TemplateData: JSON.stringify({ name, group })
  })

  return ses.send(email)
}

export const sendTeamInvitation = async (address, name, sender, invitationLink, teamDisplayName, teamHandler, organizationDisplayName, orgHandler) => {
  const templateData = { name, invitationLink, sender, teamDisplayName, teamHandler, organizationDisplayName, orgHandler }
  const email = new SendTemplatedEmailCommand({
    Template: 'TeamInvitation',
    Destination: {
      ToAddresses: [address]
    },
    Source: EMAIL_FROM,
    ConfigurationSetName: 'fullcontextdevelopment',
    TemplateData: JSON.stringify(templateData)
  })

  return ses.send(email)
}

export function getEmailActionData(action) {
  const appEnvironment = process.env.VERCEL_URL
  const id = uuidv4()
  const baseUrl = `${process.env.NODE_ENV === 'development' ? 'http://' : 'https://'}${appEnvironment}`
  const link = action === 'reset'
    ? `${baseUrl}/new-password/?resetToken=${id}&token=${process.env.EMAIL_TOKEN}`
    : `${baseUrl}/api/${action}/${id}?token=${process.env.EMAIL_TOKEN}`
  return { appEnvironment, id, link }
}