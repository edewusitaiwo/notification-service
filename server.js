import dotenv from 'dotenv';
dotenv.config();

import app from './app.js';
import connectDB from './dev-data/db.js';

import { connectRabbitMQ } from './utils/rabbitmq.js';
import { consumePaymentEvents } from './consummers/paymentConsumer.js';
import { consumeOrderEvents } from './consummers/orderConsumer.js';
import { consumeAuthEvents } from './consummers/authConsumer.js';
import { consumeProductEvents } from './consummers/productConsumer.js';
import { consumeSupportEvents } from './consummers/supportConsumer.js';

const PORT = process.env.PORT || 3006;

const startServer = async () => {
  app.listen(PORT, () => {
    console.log(`Notification Service running on port ${PORT}`);
  });

  await connectDB();
  console.log('DB connected');
  await connectRabbitMQ();
  console.log('connectRabbitMQ connected');
  await consumePaymentEvents();
  console.log('payment connected');
  await consumeOrderEvents();
  console.log('order connected');
  await consumeAuthEvents();
  console.log('auth connected');
  await consumeProductEvents();
  console.log('product connected');
  await consumeSupportEvents();
  console.log('support connected');

  console.log('All connected');
};

startServer();
