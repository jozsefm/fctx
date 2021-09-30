export const getSubscribedHTML = ({ confirmLink, unsubLink }) => {
  return `
    <!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
    <html xmlns="http://www.w3.org/1999/xhtml">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="x-apple-disable-message-reformatting" />
        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
        <title></title>
      </head>
      <body style="font-family: Tahoma, Verdana, Geneva, sans-serif; width: 100% !important; height: 100%; margin: 0;">
        <span style="display: none !important; visibility: hidden; mso-hide: all; font-size: 1px; line-height: 1px; max-height: 0; max-width: 0; opacity: 0; overflow: hidden;">Please confirm your subscription!</span>
        <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
          <tr>
            <td align="center" style="word-break: break-word;">
              <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
                <tr>
                  <td align="center">
                    <table>
                      <tbody>
                        <tr>
                          <td style="text-align: center; vertical-align: middle; word-break: break-word; padding: 35px 0 0 35px;">
                            <img width="35px" height="35px" src="data:image/jpeg;base64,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"/>
                          </td>
                          <td style="text-align: center; vertical-align: middle; word-break: break-word; padding: 35px 35px 0 0;">
                            <span style="font-weight: 500; font-size: 16px; text-align: center; line-height: 30px; margin-left: 8px;">
                              Full Context Development
                            </span>
                          </td>  
                        </tr>
                      </tbody>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td width="100%" cellpadding="0" cellspacing="0" style="word-break: break-word;">
                    <table align="center" cellpadding="0" cellspacing="0" role="presentation" style="max-width: 615px; width: 100%;">
                      <tr>
                        <td style="word-break: break-word; padding: 35px; font-size: 15px; color:#51545E;">
                          <h1 style="font-size: 22px; margin: 0 auto 35px auto; line-height: 1.6; color: #333333;">Hi! 👋 <br /> Welcome to the newsletter!</h1>
                          <p style="line-height: 1.8;">I'm absolutely thrilled that you joined us!
                            It's the best place to keep up to date with the latest news and to get access to exclusive insights.
                            I'm not yet sure about the schedule of the newsletter as the book has just launched and my life got totally unpredictable.
                            For now you can expect at least a monthly update but I will do my best to hit a bi-weekly mark.
                          </p>
                          <p style="line-height: 1.8; margin-bottom: 35px;">
                            I'm asking you to go through a little inconveinence for me and save my system from the huge overhead
                            of bot subscriptions by clicking the link below.
                            <strong>It's valid for the next 7 days.</strong> In case you miss it you can sign up again on the site!
                          </p>
                          <table align="center" width="100%" cellpadding="0" cellspacing="0" role="presentation">
                            <tr>
                              <td align="center" style="word-break: break-word;">
                                <table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation">
                                  <tr>
                                    <td align="center" style="word-break: break-word;">
                                      <a href="${confirmLink}" target="_blank" style="background-color: #808080; border-top: 10px solid #808080; border-right: 20px solid #808080; border-bottom: 10px solid #808080; border-left: 20px solid #808080; color: white; text-decoration: none; border-radius: 6px; box-shadow: 0 2px 3px rgb(0 0 0 / 16%);">Confirm your subsciption</a>
                                    </td>
                                  </tr>
                                </table>
                              </td>
                            </tr>
                          </table>
                          <p style="margin-top: 40px; line-height: 1.8;">
                            If there are problems with the process 
                            please <a href="https://fullcontextdevelopment.com/support" target="_blank" style="color: #808080;">contact support</a>. In
                            case you got this email uninvited you don't need to do anything. Without using the link above you won't receive other messages from us.
                          </p>
                          <p style="line-height: 1.5; font-style: italic; margin-top: 30px; margin-bottom: 0;">Best Regards,
                            <br>Joe
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td>
                    <table align="center" cellpadding="0" cellspacing="0" role="presentation" style="max-width: 602px; width: 100%;">
                      <tr>
                        <td align="start" style="font-size: 12px; color: gray; line-height: 1.5; word-break: break-word; padding: 0 35px; text-align: center;">
                          <p style="padding-top: 35px; border-top: 1px solid #cacaca; margin-top:0;">
                            You can <strong>unsubscribe</strong> from the newsletter any time by using this link:
                            <a href="${unsubLink}" target="_blank" style="color: #808080;">Unsubscribe</a>
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td>
                    <table align="center" cellpadding="0" cellspacing="0" role="presentation" style="max-width: 602px; width: 100%; padding: 0 35px 35px 35px;">
                      <tr>
                        <td align="center" style="font-size: 12px; color: gray; line-height: 1.5; word-break: break-word;">
                          <p style="max-width: 350px; width: 100%; margin-top: 10px; text-align: center;">
                            &copy; 2021 Full Context Development. All rights reserved.
                            <br>Miskolczy József - Personal Enterprise
                            <br>4031 Debrecen
                            <br>Derék utca 77. 3./7.
                            <br>Hungary
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `
}