import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  getRestaurant,
  updateRestaurantSettings,
  getRestaurantAnalytics,
  getDashboard,
  createRestaurant
} from '../controllers/restaurantController.js';

const router = express.Router();

router.post('/create', protect, createRestaurant);

router.get('/', protect, getRestaurant);

router.put('/settings', protect, updateRestaurantSettings);

router.get('/analytics', protect, getRestaurantAnalytics);

router.get('/dashboard', protect, getDashboard);

export default router;