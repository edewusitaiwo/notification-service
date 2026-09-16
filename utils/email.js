import * as SibApiV3Sdk from '@getbrevo/brevo';

export const sendEmail = async ({ to, subject, html }) => {
  try {
    let apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();

    // Configure API key authorization
    let apiKey = apiInstance.authentications['apiKey'];
    apiKey.apiKey = process.env.BREVO_API_KEY;

    let sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();

    sendSmtpEmail.subject = subject;
    sendSmtpEmail.htmlContent = html;
    sendSmtpEmail.sender = {
      name: 'Taiwo Market',
      email: process.env.EMAIL_USERNAME,
    };
    sendSmtpEmail.to = [{ email: to }];

    const data = await apiInstance.sendTransacEmail(sendSmtpEmail);
    console.log('Brevo Email sent successfully:', data);
    return data;
  } catch (err) {
    console.error('Brevo API Failed to send:', err);
    throw err;
  }
};
