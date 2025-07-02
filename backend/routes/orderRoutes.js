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

/**
 * @swagger
 * components:
 *   schemas:
 *     Order:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: Order ID
 *         orderNumber:
 *           type: string
 *           description: Human-readable order number
 *         tableId:
 *           type: string
 *           description: Table ID
 *         customerId:
 *           type: string
 *           description: Customer ID (optional)
 *         waiterId:
 *           type: string
 *           description: Waiter ID
 *         items:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               menuItem:
 *                 type: string
 *                 description: Menu item ID
 *               quantity:
 *                 type: number
 *               price:
 *                 type: number
 *               notes:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [pending, preparing, ready, served]
 *         status:
 *           type: string
 *           enum: [pending, confirmed, preparing, ready, served, completed, cancelled]
 *           default: pending
 *         subtotal:
 *           type: number
 *         tax:
 *           type: number
 *         serviceCharge:
 *           type: number
 *         total:
 *           type: number
 *         restaurantId:
 *           type: string
 *           description: Restaurant ID
 *         orderTime:
 *           type: string
 *           format: date-time
 *         completedAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /api/v1/orders:
 *   get:
 *     summary: Get all orders for the restaurant
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [pending, confirmed, preparing, ready, served, completed, cancelled]
 *         description: Filter by order status
 *       - in: query
 *         name: tableId
 *         schema:
 *           type: string
 *         description: Filter by table ID
 *       - in: query
 *         name: date
 *         schema:
 *           type: string
 *           format: date
 *         description: Filter by date (YYYY-MM-DD)
 *     responses:
 *       200:
 *         description: Orders retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: object
 *                   properties:
 *                     orders:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Order'
 *   post:
 *     summary: Create a new order (Waiter only)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - tableId
 *               - items
 *             properties:
 *               tableId:
 *                 type: string
 *               customerId:
 *                 type: string
 *               items:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     menuItem:
 *                       type: string
 *                     quantity:
 *                       type: number
 *                     notes:
 *                       type: string
 *     responses:
 *       201:
 *         description: Order created successfully
 *       403:
 *         description: Access denied - Waiter role required
 */
router.route('/')
  .get(protect, getOrders)
  .post(protect, createOrder);

/**
 * @swagger
 * /api/v1/orders/active:
 *   get:
 *     summary: Get all active orders (not completed/cancelled)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Active orders retrieved successfully
 */
router.get('/active', protect, getActiveOrders);

/**
 * @swagger
 * /api/v1/orders/table/{tableId}:
 *   get:
 *     summary: Get orders for a specific table
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: tableId
 *         required: true
 *         schema:
 *           type: string
 *         description: Table ID
 *     responses:
 *       200:
 *         description: Table orders retrieved successfully
 *       404:
 *         description: Table not found
 */
router.get('/table/:tableId', protect, getOrdersByTable);

/**
 * @swagger
 * /api/v1/orders/{id}:
 *   get:
 *     summary: Get a specific order
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Order ID
 *     responses:
 *       200:
 *         description: Order retrieved successfully
 *       404:
 *         description: Order not found
 *   put:
 *     summary: Update an order (Waiter only)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               items:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     menuItem:
 *                       type: string
 *                     quantity:
 *                       type: number
 *                     notes:
 *                       type: string
 *     responses:
 *       200:
 *         description: Order updated successfully
 *       403:
 *         description: Access denied - Waiter role required
 *       404:
 *         description: Order not found
 *   delete:
 *     summary: Cancel an order (Manager and Waiter)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Order cancelled successfully
 *       403:
 *         description: Access denied - Manager or Waiter role required
 *       404:
 *         description: Order not found
 */
router.route('/:id')
  .get(protect, getOrder)
  .put(protect, updateOrder)
  .delete(protect, deleteOrder);

/**
 * @swagger
 * /api/v1/orders/{id}/status:
 *   patch:
 *     summary: Update order status
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [pending, confirmed, preparing, ready, served, completed, cancelled]
 *     responses:
 *       200:
 *         description: Order status updated successfully
 *       404:
 *         description: Order not found
 */
router.patch('/:id/status', protect, updateOrderStatus);

/**
 * @swagger
 * /api/v1/orders/{id}/items:
 *   post:
 *     summary: Add item to order (Waiter only)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - menuItem
 *               - quantity
 *             properties:
 *               menuItem:
 *                 type: string
 *               quantity:
 *                 type: number
 *               notes:
 *                 type: string
 *     responses:
 *       200:
 *         description: Item added to order successfully
 *       403:
 *         description: Access denied - Waiter role required
 */
router.post('/:id/items', protect, addOrderItem);

/**
 * @swagger
 * /api/v1/orders/{id}/items/{itemId}:
 *   put:
 *     summary: Update order item (Waiter only)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: itemId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               quantity:
 *                 type: number
 *               notes:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [pending, preparing, ready, served]
 *     responses:
 *       200:
 *         description: Order item updated successfully
 *       403:
 *         description: Access denied - Waiter role required
 *   delete:
 *     summary: Remove item from order (Waiter only)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: itemId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Item removed from order successfully
 *       403:
 *         description: Access denied - Waiter role required
 */
router.route('/:id/items/:itemId')
  .put(protect, updateOrderItem)
  .delete(protect, removeOrderItem);

export default router;
