import { getChannel, EXCHANGE_NAME } from '../utils/rabbitmq.js';
import Notification from '../model.js';

export const consumeSupportEvents = async () => {
  const channel = getChannel();

  if (!channel) {
    throw new Error('RabbitMQ channel has not been initialized');
  }

  const queue = 'notification_support_queue';

  await channel.assertQueue(queue, { durable: true });

  await channel.bindQueue(queue, EXCHANGE_NAME, 'support.ticket.created');
  await channel.bindQueue(queue, EXCHANGE_NAME, 'support.ticket.replied');

  channel.consume(queue, async (message) => {
    if (!message) return;

    try {
      const payload = JSON.parse(message.content.toString());
      const { ticketNumber, subject, userId } = payload;
      const routingKey = message.fields.routingKey;

      let notificationData;

      switch (routingKey) {
        case 'support.ticket.created':
          notificationData = {
            type: 'support-created',
            title: 'New Support Request',
            message: `New support ${ticketNumber} opened: "${subject}"`,
          };
          break;

        case 'support.ticket.replied':
          notificationData = {
            type: 'support-replied',
            title: `New Reply on Request ${ticketNumber}`,
            message: `There is a new response on support request ${ticketNumber}.`,
          };
          break;

        default:
          return channel.ack(message);
      }

      await Notification.create({
        user: userId,
        ...notificationData,
      });

      channel.ack(message);
    } catch (error) {
      console.error('Error processing support notification event:', error);
      channel.nack(message, false, false);
    }
  });
};
