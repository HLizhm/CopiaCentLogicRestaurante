import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  getRestaurant,
  updateRestaurantSettings,
  getRestaurantAnalytics,
  createRestaurant,
  setupSubscriptionPlan
} from '../controllers/restaurantController.js';

const router = express.Router();

router.post('/create', protect, createRestaurant);

router.post('/setup-plan', protect, setupSubscriptionPlan);

router.get('/', protect, getRestaurant);

router.put('/settings', protect, updateRestaurantSettings);

router.get('/analytics', protect, getRestaurantAnalytics);

export default router;