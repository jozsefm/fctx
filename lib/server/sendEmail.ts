import { SESClient, SendTemplatedEmailCommand } from '@aws-sdk/client-ses'
import { v4 as uuidv4 } from 'uuid'
import { EMAIL_FROM } from 'constants/generic'

const ses = new SESClient({
  credentials: {
    accessKeyId: process.env.OWN_AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.OWN_AWS_SECRET_ACCESS_KEY
  },
  region: process.env.OWN_AWS_REGION
})

export const sendUpdateEmailConfirmation = async (address, name, updateEmailLink) => {
  const email = new SendTemplatedEmailCommand({
    Template: 'UpdateEmail',
    Destination: {
      ToAddresses: [address]
    },
    Source: EMAIL_FROM,
    ConfigurationSetName: 'fullcontextdevelopment',
    TemplateData: JSON.stringify({ name, link: updateEmailLink })
  })

  return ses.send(email)
}

export const sendNewsletterSignupConfirmation = async (address, confirmLink, unsubLink) => {
  const email = new SendTemplatedEmailCommand({
    Template: 'NewsSub',
    Destination: {
      ToAddresses: [address]
    },
    Source: EMAIL_FROM,
    ConfigurationSetName: 'fullcontextdevelopment',
    TemplateData: JSON.stringify({ confirmLink, unsubLink })
  })

  return ses.send(email)
}

export const sendHashLink = async (address, hash, name, team = false) => {
  const { link } = getEmailActionData('signup', hash)
  const email = new SendTemplatedEmailCommand({
    Template: team ? 'TeamSignup' : 'Signup',
    Destination: {
      ToAddresses: [address]
    },
    Source: EMAIL_FROM,
    ConfigurationSetName: 'fullcontextdevelopment',
    TemplateData: JSON.stringify({ hashLink: link, name })
  })

  return ses.send(email)
}

export function getEmailActionData(action, token = null) {
  const appEnvironment = process.env.VERCEL_URL
  const id = token || uuidv4()
  const baseUrl = `${process.env.NODE_ENV === 'development' ? 'http://' : 'https://'}${appEnvironment}`
  let link
  if (action === 'confirmSubscribe') {
    link = `${baseUrl}/confirm-subscription?confirmToken=${id}&token=${process.env.EMAIL_TOKEN}`
  }
  if (action === 'unsubscribe') {
    link = `${baseUrl}/unsubscribe?unsubToken=${id}&token=${process.env.EMAIL_TOKEN}`
  }
  if (action === 'signup') {
    link = `${baseUrl}/api/auth/${token}`
  }
    
  return { appEnvironment, id, link }
}