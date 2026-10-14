import { getChannel, EXCHANGE_NAME } from '../utils/rabbitmq.js';
import Notification from '../model.js';

export const consumeProductEvents = async () => {
  const channel = getChannel();

  if (!channel) {
    throw new Error('RabbitMQ channel has not been initialized');
  }

  const queue = 'notification_product_queue';

  await channel.assertQueue(queue, {
    durable: true,
  });

  await channel.bindQueue(queue, EXCHANGE_NAME, 'stock.low');
  await channel.bindQueue(queue, EXCHANGE_NAME, 'stock.out');

  channel.consume(queue, async (message) => {
    if (!message) return;

    try {
      const payload = JSON.parse(message.content.toString());

      const { productId, productName, stock, userId } = payload;
      const routingKey = message.fields.routingKey;

      let notificationData;

      switch (routingKey) {
        case 'stock.low':
          notificationData = {
            type: 'stock-low',
            title: 'Product Stock Low',
            message: `"${productName || 'A product'}" is running low on stock. Only ${stock} items left.`,
          };
          break;

        case 'stock.out':
          notificationData = {
            type: 'stock-out',
            title: 'Product Out of Stock',
            message: `"${productName || 'A product'}" is completely out of stock!`,
          };
          break;

        default:
          return channel.ack(message);
      }

      // Create the notification record in MongoDB
      await Notification.create({
        user: userId, // Target admin or user ID passed from the product service event
        ...notificationData,
      });

      channel.ack(message);
    } catch (error) {
      console.error('Error processing product stock event:', error);
      // Requeue = false to prevent infinite loops on malformed messages
      channel.nack(message, false, false);
    }
  });
};
