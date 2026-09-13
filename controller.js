import Notification from './model.js';
import catchAsync from './utils/catchAsync.js';
import AppError from './utils/appError.js';
import axios from 'axios';

export const createNotification = catchAsync(async (req, res, next) => {
  const { user, type, title, message } = req.body;

  if (!user) {
    return next(new AppError('User ID is required', 400));
  }

  const notification = await Notification.create({
    user,
    type,
    title,
    message,
  });

  res.status(201).json({
    status: 'success',
    data: {
      notification,
    },
  });
});

export const getMyNotifications = catchAsync(async (req, res, next) => {
  const notifications = await Notification.find({
    user: req.user.id,
  }).sort('-createdAt');

  res.status(200).json({
    status: 'success',
    results: notifications.length,
    data: {
      notifications,
    },
  });
});

export const markAsRead = catchAsync(async (req, res, next) => {
  const notification = await Notification.findOne({
    _id: req.params.id,
    user: req.user.id,
  });

  if (!notification) {
    return next(new AppError('Notification not found', 404));
  }

  notification.isRead = true;

  await notification.save();

  res.status(200).json({
    status: 'success',
    data: {
      notification,
    },
  });
});

export const markAllAsRead = catchAsync(async (req, res, next) => {
  await Notification.updateMany(
    {
      user: req.user.id,
      isRead: false,
    },
    {
      isRead: true,
    },
  );

  res.status(200).json({
    status: 'success',
    message: 'All notifications marked as read',
  });
});
