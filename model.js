import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },

    type: {
      type: String,
      enum: [
        'welcome',
        'password-forgot',
        'password-reset',
        'payment-successful',
        'order-confirmed',
        'order-processing',
        'order-shipped',
        'order-delivered',
        'order-cancelled',
        'order-failed',
        'stock-low',
        'stock-out',
        'support-created',
        'support-replied',
      ],
      required: true,
    },

    title: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    isRead: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

const Notification = mongoose.model('Notification', notificationSchema);

export default Notification;
