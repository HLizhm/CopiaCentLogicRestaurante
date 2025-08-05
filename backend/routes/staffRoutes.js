import express from 'express';
import { protect } from '../middleware/auth.js';
import SubscriptionLimitMiddleware from '../middleware/subscriptionLimits.js';
import {
  getStaff,
  getStaffMember,
  createStaffMember,
  updateStaffMember,
  deleteStaffMember,
  updateStaffStatus,
  getStaffSchedule,
  updateStaffSchedule
} from '../controllers/staffController.js';

const router = express.Router();

router.route('/')
  .get(protect, getStaff)
  .post(protect, SubscriptionLimitMiddleware.checkWaitersLimit(1), createStaffMember);

router.route('/:id')
  .get(protect, getStaffMember)
  .put(protect, updateStaffMember)
  .delete(protect, deleteStaffMember);

router.patch('/:id/status', protect, updateStaffStatus);

router.route('/:id/schedule')
  .get(protect, getStaffSchedule)
  .put(protect, updateStaffSchedule);

export default router;