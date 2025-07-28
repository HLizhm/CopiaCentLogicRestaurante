import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  getOrders,
  getOrder,
  createOrder,
  updateOrder,
  deleteOrder,
  updateOrderStatus,
  addOrderItem,
  updateOrderItem,
  removeOrderItem,
  getOrdersByTable,
  getActiveOrders
} from '../controllers/orderController.js';

const router = express.Router();

router.route('/')
  .get(protect, getOrders)
  .post(protect, createOrder);

router.get('/active', protect, getActiveOrders);

router.get('/table/:tableId', protect, getOrdersByTable);

router.route('/:id')
  .get(protect, getOrder)
  .put(protect, updateOrder)
  .delete(protect, deleteOrder);

router.patch('/:id/status', protect, updateOrderStatus);

router.post('/:id/items', protect, addOrderItem);

router.route('/:id/items/:itemId')
  .put(protect, updateOrderItem)
  .delete(protect, removeOrderItem);

export default router;