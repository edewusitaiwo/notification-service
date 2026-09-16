import { BrevoClient } from '@getbrevo/brevo';

const brevo = new BrevoClient({
  apiKey: process.env.BREVO_API_KEY,
});

export const sendEmail = async ({ to, subject, html }) => {
  try {
    const data = await brevo.transactionalEmails.sendTransacEmail({
      sender: {
        name: 'Taiwo Market',
        email: process.env.EMAIL_USERNAME,
      },
      to: [{ email: to }],
      subject: subject,
      htmlContent: html,
    });

    console.log('Brevo Email sent successfully:', data);
    return data;
  } catch (err) {
    console.error('Brevo API Failed to send:', err);
    throw err;
  }
};
