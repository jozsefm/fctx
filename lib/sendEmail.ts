import sendGrid from '@sendgrid/mail'
import { EMAIL_FROM_NAME, EMAIL_FROM_ADDRESS } from '../constants/generic'
sendGrid.setApiKey(process.env.SENDGRID_API_KEY)

export const sendSignUpConfirmation = async (to: string, firstName: string, link: string) => {
  try {
    await sendGrid.send({
      to,
      from: {
        name: EMAIL_FROM_NAME,
        email: EMAIL_FROM_ADDRESS
      },
      templateId: 'd-6be389b18c954390b38976594b01e3d6',
      dynamicTemplateData: {
        firstName,
        link
      },
      trackingSettings: {
        clickTracking: {
          enable: false
        },
        openTracking: {
          enable: false
        },
        subscriptionTracking: {
          enable: false
        },
        ganalytics: {
          enable: false
        }
      }
    },
      false,
      (err, result) => {
      console.log('email sent without error: ', result)
    })
  } catch (error) {
    console.error('Error at sending confirmation email: ', error)
    // TODO probably I should let the users know about this somehow and let them retry.
    throw error
  }
 
}


