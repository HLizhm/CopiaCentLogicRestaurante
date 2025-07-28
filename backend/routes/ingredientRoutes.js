import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  getIngredients,
  getIngredient,
  createIngredient,
  updateIngredient,
  deleteIngredient,
  getIngredientsByCategory,
  updateIngredientStock,
  getLowStockIngredients,
  checkIngredientAvailability,
  getIngredientUsageStats,
  bulkUpdateIngredientStock
} from '../controllers/ingredientController.js';

const router = express.Router();

router.route('/').get(protect, getIngredients);

router.route('/').post(protect, createIngredient);

router.route('/low-stock').get(protect, getLowStockIngredients);

router.route('/check-availability').post(protect, checkIngredientAvailability);

router.route('/usage-stats').get(protect, getIngredientUsageStats);

router.route('/bulk-stock-update').patch(protect, bulkUpdateIngredientStock);

router.route('/category/:category').get(protect, getIngredientsByCategory);

router.route('/:id').get(protect, getIngredient);

router.route('/:id').put(protect, updateIngredient);

router.route('/:id').delete(protect, deleteIngredient);

router.route('/:id/stock').patch(protect, updateIngredientStock);

export default router;