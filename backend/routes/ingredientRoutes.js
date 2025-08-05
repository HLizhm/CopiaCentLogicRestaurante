import express from 'express';
import { protect } from '../middleware/auth.js';
import SubscriptionLimitMiddleware from '../middleware/subscriptionLimits.js';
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

router.route('/').get(protect, SubscriptionLimitMiddleware.checkInventoryAccess(), getIngredients);

router.route('/').post(protect, SubscriptionLimitMiddleware.checkInventoryAccess(), createIngredient);

router.route('/low-stock').get(protect, SubscriptionLimitMiddleware.checkInventoryAccess(), getLowStockIngredients);

router.route('/check-availability').post(protect, SubscriptionLimitMiddleware.checkInventoryAccess(), checkIngredientAvailability);

router.route('/usage-stats').get(protect, SubscriptionLimitMiddleware.checkInventoryAccess(), getIngredientUsageStats);

router.route('/bulk-stock-update').patch(protect, SubscriptionLimitMiddleware.checkInventoryAccess(), bulkUpdateIngredientStock);

router.route('/category/:category').get(protect, SubscriptionLimitMiddleware.checkInventoryAccess(), getIngredientsByCategory);

router.route('/:id').get(protect, SubscriptionLimitMiddleware.checkInventoryAccess(), getIngredient);

router.route('/:id').put(protect, SubscriptionLimitMiddleware.checkInventoryAccess(), updateIngredient);

router.route('/:id').delete(protect, SubscriptionLimitMiddleware.checkInventoryAccess(), deleteIngredient);

router.route('/:id/stock').patch(protect, SubscriptionLimitMiddleware.checkInventoryAccess(), updateIngredientStock);

export default router;