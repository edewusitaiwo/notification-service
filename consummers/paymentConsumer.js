import { getChannel, EXCHANGE_NAME } from '../utils/rabbitmq.js';
import Notification from '../model.js';
import { sendEmail } from '../utils/email.js';
import { paymentSuccessfulTemplate } from '../emailTemplates/emailTemplates.js';

export const consumePaymentEvents = async () => {
  const channel = getChannel();

  if (!channel) {
    throw new Error('RabbitMQ channel has not been initialized');
  }

  const queue = 'notification_payment_queue';

  await channel.assertQueue(queue, {
    durable: true,
  });

  await channel.bindQueue(queue, EXCHANGE_NAME, 'payment.successful');

  channel.consume(queue, async (message) => {
    if (!message) return;

    try {
      const data = JSON.parse(message.content.toString());

      const amountNot = data.payment.amount.toLocaleString('en-NG', {
        style: 'currency',
        currency: 'NGN',
      });

      const routingKey = message.fields.routingKey;

      let notification;

      switch (routingKey) {
        case 'payment.successful':
          notification = {
            type: 'payment-successful',
            title: 'Payment Successful',
            message: `Your payment of ${amountNot} was successful.`,
          };

          await sendEmail({
            to: data.email,
            subject: notification.title,
            html: paymentSuccessfulTemplate(
              data.name,
              data.payment.amount.toLocaleString('en-NG', {
                style: 'currency',
                currency: 'NGN',
              }),
              data.payment.transactionId,
            ),
          });
          break;

        default:
          return channel.ack(message);
      }

      await Notification.create({
        user: data.user,
        ...notification,
      });

      channel.ack(message);
      console.log(`${routingKey} notification created`);
    } catch (error) {
      console.log('Error processing payment event:', error.message);
      channel.nack(message, false, false);
    }
  });
};
