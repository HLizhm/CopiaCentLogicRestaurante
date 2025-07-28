import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  getMenuItems,
  getMenuItem,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
  updateMenuItemAvailability,
  getMenuCategories
} from '../controllers/menuController.js';

const router = express.Router();

router.route('/')
  .get(protect, getMenuItems)
  .post(protect, createMenuItem);

router.get('/categories', protect, getMenuCategories);

router.route('/:id')
  .get(protect, getMenuItem)
  .put(protect, updateMenuItem)
  .delete(protect, deleteMenuItem);

router.patch('/:id/availability', protect, updateMenuItemAvailability);

export default router;