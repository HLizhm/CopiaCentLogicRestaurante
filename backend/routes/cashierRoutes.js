import express from 'express';
import { 
  processPayment,
  getOrdersForPayment,
  generateReceipt, // changed from printReceipt
  getDailySales,
  getPaymentMethods,
  updatePaymentMethod,
  voidTransaction,
  refundTransaction
} from '../controllers/cashierController.js';
import { auth, authorize } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication and cashier role (or manager)
router.use(auth);
router.use(authorize('cashier', 'manager'));

/**
 * @swagger
 * /cashier/orders/payment:
 *   get:
 *     summary: Get orders ready for payment
 *     tags: [Cashier]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Orders ready for payment retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Order'
 */
router.get('/orders/payment', getOrdersForPayment);

/**
 * @swagger
 * /cashier/payment/process:
 *   post:
 *     summary: Process payment for an order
 *     tags: [Cashier]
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
 *               - paymentMethod
 *               - amountPaid
 *             properties:
 *               orderId:
 *                 type: string
 *               paymentMethod:
 *                 type: string
 *                 enum: [cash, card, mobile]
 *               amountPaid:
 *                 type: number
 *               tip:
 *                 type: number
 *     responses:
 *       200:
 *         description: Payment processed successfully
 *       400:
 *         description: Payment processing failed
 */
router.post('/payment/process', processPayment);

/**
 * @swagger
 * /cashier/receipt/{orderId}:
 *   post:
 *     summary: Print receipt for an order
 *     tags: [Cashier]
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
 *             properties:
 *               printOptions:
 *                 type: object
 *                 properties:
 *                   includeLogo:
 *                     type: boolean
 *                   includeQRCode:
 *                     type: boolean
 *     responses:
 *       200:
 *         description: Receipt data generated successfully
 */
router.post('/receipt/:orderId', generateReceipt);

/**
 * @swagger
 * /cashier/sales/daily:
 *   get:
 *     summary: Get daily sales summary
 *     tags: [Cashier]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: date
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       200:
 *         description: Daily sales data retrieved successfully
 */
router.get('/sales/daily', getDailySales);

/**
 * @swagger
 * /cashier/payment-methods:
 *   get:
 *     summary: Get available payment methods
 *     tags: [Cashier]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Payment methods retrieved successfully
 *   put:
 *     summary: Update payment method settings
 *     tags: [Cashier]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               method:
 *                 type: string
 *               isEnabled:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Payment method updated successfully
 */
router.route('/payment-methods')
  .get(getPaymentMethods)
  .put(updatePaymentMethod);

/**
 * @swagger
 * /cashier/transaction/{transactionId}/void:
 *   post:
 *     summary: Void a transaction
 *     tags: [Cashier]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: transactionId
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
 *               - reason
 *             properties:
 *               reason:
 *                 type: string
 *     responses:
 *       200:
 *         description: Transaction voided successfully
 */
router.post('/transaction/:transactionId/void', voidTransaction);

/**
 * @swagger
 * /cashier/transaction/{transactionId}/refund:
 *   post:
 *     summary: Process refund for a transaction
 *     tags: [Cashier]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: transactionId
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
 *               - amount
 *               - reason
 *             properties:
 *               amount:
 *                 type: number
 *               reason:
 *                 type: string
 *     responses:
 *       200:
 *         description: Refund processed successfully
 */
router.post('/transaction/:transactionId/refund', refundTransaction);

export default router;
