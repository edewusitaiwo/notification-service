import { getChannel, EXCHANGE_NAME } from '../utils/rabbitmq.js';

import Notification from '../model.js';

export const consumeOrderEvents = async () => {
  const channel = getChannel();

  if (!channel) {
    throw new Error('RabbitMQ channel has not been initialized');
  }

  const queue = 'notification_order_queue';

  await channel.assertQueue(queue, {
    durable: true,
  });

  await channel.bindQueue(queue, EXCHANGE_NAME, 'order.delivered');
  await channel.bindQueue(queue, EXCHANGE_NAME, 'order.confirmed');
  await channel.bindQueue(queue, EXCHANGE_NAME, 'order.processing');
  await channel.bindQueue(queue, EXCHANGE_NAME, 'order.shipped');
  await channel.bindQueue(queue, EXCHANGE_NAME, 'order.cancelled');
  await channel.bindQueue(queue, EXCHANGE_NAME, 'order.failed');

  channel.consume(queue, async (message) => {
    if (!message) return;

    try {
      const data = JSON.parse(message.content.toString());

      const order = data.order.order;

      const routingKey = message.fields.routingKey;

      let notification;

      switch (routingKey) {
        case 'order.delivered':
          notification = {
            type: 'order-delivered',
            title: 'Order Delivered',
            message: `Your order ${order.orderID} has been delivered successfully`,
          };
          break;

        case 'order.confirmed':
          notification = {
            type: 'order-confirmed',
            title: 'Order Confirmed',
            message: `Your order of ${order.orderID} has been confirmed.`,
          };
          break;

        case 'order.processing':
          notification = {
            type: 'order-processing',
            title: 'Order Processing',
            message: `Your order of ${order.orderID} is now been processed.`,
          };
          break;

        case 'order.shipped':
          notification = {
            type: 'order-shipped',
            title: 'Order Shipped',
            message: `Your order of ${order.orderID} has been Shipped.`,
          };
          break;

        case 'order.cancelled':
          notification = {
            type: 'order-cancelled',
            title: 'Order Cancelled',
            message: `Your order of ${order.orderID} has been cancelled.`,
          };
          break;

        case 'order.failed':
          notification = {
            type: 'order-failed',
            title: 'Order Failed',
            message: `We were unable to process your order ${order.orderID}.`,
          };

          break;

        default:
          return channel.ack(message);
      }

      await Notification.create({
        user: data.order.userId,
        ...notification,
      });

      channel.ack(message);
    } catch (error) {
      channel.nack(message, false, false);
    }
  });
};
