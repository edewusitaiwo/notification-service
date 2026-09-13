import dotenv from 'dotenv/config';
import app from './app.js';
import connectDB from './dev-data/db.js';

import { connectRabbitMQ } from './utils/rabbitmq.js';
import { consumePaymentEvents } from './consummers/paymentConsumer.js';
import { consumeOrderEvents } from './consummers/orderConsumer.js';
import { consumeAuthEvents } from './consummers/authConsumer.js';

const PORT = process.env.PORT || 3006;

const startServer = async () => {
  app.listen(PORT, () => {
    console.log(`Notification Service running on port ${PORT}`);
  });

  await connectDB();
  await connectRabbitMQ();
  await consumePaymentEvents();
  await consumeOrderEvents();
  await consumeAuthEvents();
};

startServer();
