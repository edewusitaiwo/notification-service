import express from 'express';

import { protect } from './middelware.js';
import { getMyNotifications, markAllAsRead, markAsRead } from './controller.js';

const router = express.Router();

router.route('/').get(protect, getMyNotifications);

router.route('/read-all').patch(protect, markAllAsRead);

router.route('/:id/read').patch(protect, markAsRead);

export default router;
