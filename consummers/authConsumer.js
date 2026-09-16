import { getChannel, EXCHANGE_NAME } from '../utils/rabbitmq.js';
import Notification from '../model.js';
import { sendEmail } from '../utils/email.js';
import {
  welcomeTemplate,
  forgotPasswordTemplate,
  passwordResetTemplate,
} from '../emailTemplates/emailTemplates.js';

export const consumeAuthEvents = async () => {
  const channel = getChannel();

  if (!channel) {
    throw new Error('RabbitMQ channel has not been initialized');
  }

  const queue = 'notification_auth_queue';

  await channel.assertQueue(queue, {
    durable: true,
  });

  await channel.bindQueue(queue, EXCHANGE_NAME, 'auth.welcome');
  await channel.bindQueue(queue, EXCHANGE_NAME, 'password.forgot');
  await channel.bindQueue(queue, EXCHANGE_NAME, 'password.reset');

  channel.consume(queue, async (message) => {
    if (!message) return;

    try {
      const data = JSON.parse(message.content.toString());
      console.log(data);

      const routingKey = message.fields.routingKey;
      console.log('1. parsed message, routing key:', routingKey);

      let notification;

      switch (routingKey) {
        case 'auth.welcome':
          notification = {
            type: 'welcome',
            title: 'Welcome',
            message: 'Welcome, we are happy to have you here.',
          };

          await sendEmail({
            to: data.email,
            subject: notification.title,
            html: welcomeTemplate(data.name),
          });
          break;

        case 'password.forgot':
          notification = {
            type: 'password-forgot',
            title: 'Reset Password',
            message: 'A password reset request was received.',
          };

          await sendEmail({
            to: data.email,
            subject: 'Reset Your Password',
            html: forgotPasswordTemplate(data.name, data.resetURL),
          });
          break;
        case 'password.reset':
          notification = {
            type: 'password-reset',
            title: 'Password Reset',
            message: 'Your password has been change successfully.',
          };

          await sendEmail({
            to: data.email,
            subject: 'Password Change Successfully',
            html: passwordResetTemplate(data.name),
          });
          break;

        default:
          console.log('2 unknown key');
          channel.ack(message);
          return;
      }

      console.log('3 email sent creating in DB');
      if (notification) {
        await Notification.create({
          user: data.user,
          ...notification,
        });
      }

      console.log('success', message, notification);
      channel.ack(message);
    } catch (error) {
      console.log(error);
      channel.nack(message, false, false);
    }
  });
};
