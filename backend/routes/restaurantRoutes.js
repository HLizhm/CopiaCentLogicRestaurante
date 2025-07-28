import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  getRestaurant,
  updateRestaurantSettings,
  getRestaurantAnalytics,
  getDashboard
} from '../controllers/restaurantController.js';

const router = express.Router();

router.get('/', protect, getRestaurant);

router.put('/settings', protect, updateRestaurantSettings);

router.get('/analytics', protect, getRestaurantAnalytics);

router.get('/dashboard', protect, getDashboard);

export default router;