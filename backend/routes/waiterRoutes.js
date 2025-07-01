import express from 'express';
import { 
  getMyTables,
  takeOrder,
  getMyOrders,
  updateOrderStatus,
  getMenu,
  updateOrderItem,
  notifyKitchen,
  getTableStatus,
  updateTableStatus
} from '../controllers/waiterController.js';
import { auth, authorize } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication and waiter role (or manager)
router.use(auth);
router.use(authorize('waiter', 'manager'));

/**
 * @swagger
 * /waiter/tables:
 *   get:
 *     summary: Get tables assigned to the waiter
 *     tags: [Waiter]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Assigned tables retrieved successfully
 */
router.get('/tables', getMyTables);

/**
 * @swagger
 * /waiter/menu:
 *   get:
 *     summary: Get menu items available for ordering
 *     tags: [Waiter]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Menu items retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/MenuItem'
 */
router.get('/menu', getMenu);

/**
 * @swagger
 * /waiter/orders:
 *   get:
 *     summary: Get orders assigned to the waiter
 *     tags: [Waiter]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Orders retrieved successfully
 *   post:
 *     summary: Take a new order
 *     tags: [Waiter]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - tableNumber
 *               - items
 *             properties:
 *               tableNumber:
 *                 type: number
 *               items:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     menuItemId:
 *                       type: string
 *                     quantity:
 *                       type: number
 *                     specialInstructions:
 *                       type: string
 *               notes:
 *                 type: string
 *     responses:
 *       201:
 *         description: Order taken successfully
 */
router.route('/orders')
  .get(getMyOrders)
  .post(takeOrder);

/**
 * @swagger
 * /waiter/orders/{orderId}/status:
 *   put:
 *     summary: Update order status
 *     tags: [Waiter]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: orderId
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
 *                 enum: [pending, preparing, ready, served, cancelled]
 *     responses:
 *       200:
 *         description: Order status updated successfully
 */
router.put('/orders/:orderId/status', updateOrderStatus);

/**
 * @swagger
 * /waiter/orders/{orderId}/items/{itemId}:
 *   put:
 *     summary: Update specific order item
 *     tags: [Waiter]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: orderId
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
 *               specialInstructions:
 *                 type: string
 *               status:
 *                 type: string
 *     responses:
 *       200:
 *         description: Order item updated successfully
 */
router.put('/orders/:orderId/items/:itemId', updateOrderItem);

/**
 * @swagger
 * /waiter/kitchen/notify:
 *   post:
 *     summary: Send notification to kitchen
 *     tags: [Waiter]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - orderId
 *               - message
 *             properties:
 *               orderId:
 *                 type: string
 *               message:
 *                 type: string
 *               priority:
 *                 type: string
 *                 enum: [low, normal, high, urgent]
 *     responses:
 *       200:
 *         description: Kitchen notification sent successfully
 */
router.post('/kitchen/notify', notifyKitchen);

/**
 * @swagger
 * /waiter/tables/{tableNumber}/status:
 *   get:
 *     summary: Get table status
 *     tags: [Waiter]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: tableNumber
 *         required: true
 *         schema:
 *           type: number
 *     responses:
 *       200:
 *         description: Table status retrieved successfully
 *   put:
 *     summary: Update table status
 *     tags: [Waiter]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: tableNumber
 *         required: true
 *         schema:
 *           type: number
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
 *                 enum: [available, occupied, reserved, maintenance]
 *     responses:
 *       200:
 *         description: Table status updated successfully
 */
router.route('/tables/:tableNumber/status')
  .get(getTableStatus)
  .put(updateTableStatus);

export default router;
