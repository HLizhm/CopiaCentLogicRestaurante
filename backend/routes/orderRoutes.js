import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  getOrders,
  getOrder,
  createOrder,
  createCustomMenu,
  calculateCustomMenuCost,
  getAvailableIngredients,
  updateOrder,
  deleteOrder,
  updateOrderStatus,
  addOrderItem,
  updateOrderItem,
  removeOrderItem,
  getOrdersByTable,
  getActiveOrders,
  confirmOrder,
  updateKitchenNotes,
  updateEstimatedTime
} from '../controllers/orderController.js';

const router = express.Router();

router.route('/')
  .get(protect, getOrders)
  .post(protect, createOrder);

router.post('/custom-menu', protect, createCustomMenu);
router.post('/custom-menu/calculate', protect, calculateCustomMenuCost);
router.get('/custom-menu/ingredients', protect, getAvailableIngredients);

router.get('/active', protect, getActiveOrders);

router.get('/table/:tableId', protect, getOrdersByTable);

router.route('/:id')
  .get(protect, getOrder)
  .put(protect, updateOrder)
  .delete(protect, deleteOrder);

router.patch('/:id/status', protect, updateOrderStatus);
router.patch('/:id/confirm', protect, confirmOrder);
router.patch('/:id/kitchen-notes', protect, updateKitchenNotes);
router.patch('/:id/estimated-time', protect, updateEstimatedTime);

router.post('/:id/items', protect, addOrderItem);

router.route('/:id/items/:itemId')
  .put(protect, updateOrderItem)
  .delete(protect, removeOrderItem);

export default router;