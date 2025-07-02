import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  getPayments,
  getPayment,
  processPayment,
  refundPayment,
  getPaymentMethods,
  getDailyPaymentSummary
} from '../controllers/paymentController.js';

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Payment:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: Payment ID
 *         orderId:
 *           type: string
 *           description: Order ID
 *         amount:
 *           type: number
 *           description: Payment amount
 *         method:
 *           type: string
 *           enum: [cash, card, digital]
 *           description: Payment method
 *         status:
 *           type: string
 *           enum: [pending, completed, failed, refunded]
 *           default: pending
 *         transactionId:
 *           type: string
 *           description: External transaction ID
 *         paymentDetails:
 *           type: object
 *           properties:
 *             cardLast4:
 *               type: string
 *             paymentProcessor:
 *               type: string
 *             tip:
 *               type: number
 *         restaurantId:
 *           type: string
 *           description: Restaurant ID
 *         cashierId:
 *           type: string
 *           description: Cashier ID who processed payment
 *         paymentTime:
 *           type: string
 *           format: date-time
 *         refundedAt:
 *           type: string
 *           format: date-time
 *         refundReason:
 *           type: string
 */

/**
 * @swagger
 * /api/v1/payments:
 *   get:
 *     summary: Get all payments for the restaurant
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [pending, completed, failed, refunded]
 *         description: Filter by payment status
 *       - in: query
 *         name: method
 *         schema:
 *           type: string
 *           enum: [cash, card, digital]
 *         description: Filter by payment method
 *       - in: query
 *         name: date
 *         schema:
 *           type: string
 *           format: date
 *         description: Filter by date (YYYY-MM-DD)
 *       - in: query
 *         name: orderId
 *         schema:
 *           type: string
 *         description: Filter by order ID
 *     responses:
 *       200:
 *         description: Payments retrieved successfully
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
 *                     payments:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Payment'
 */
router.get('/', protect, getPayments);

/**
 * @swagger
 * /api/v1/payments/methods:
 *   get:
 *     summary: Get available payment methods
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Payment methods retrieved successfully
 */
router.get('/methods', protect, getPaymentMethods);

/**
 * @swagger
 * /api/v1/payments/daily-summary:
 *   get:
 *     summary: Get daily payment summary (Manager and Cashier)
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: date
 *         schema:
 *           type: string
 *           format: date
 *         description: Date for summary (defaults to today)
 *     responses:
 *       200:
 *         description: Daily payment summary retrieved successfully
 *       403:
 *         description: Access denied - Manager or Cashier role required
 */
router.get('/daily-summary', protect, getDailyPaymentSummary);

/**
 * @swagger
 * /api/v1/payments/process:
 *   post:
 *     summary: Process a payment (Cashier only)
 *     tags: [Payments]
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
 *               - amount
 *               - method
 *             properties:
 *               orderId:
 *                 type: string
 *               amount:
 *                 type: number
 *               method:
 *                 type: string
 *                 enum: [cash, card, digital]
 *               paymentDetails:
 *                 type: object
 *                 properties:
 *                   tip:
 *                     type: number
 *                   cardLast4:
 *                     type: string
 *                   paymentProcessor:
 *                     type: string
 *               transactionId:
 *                 type: string
 *     responses:
 *       201:
 *         description: Payment processed successfully
 *       403:
 *         description: Access denied - Cashier role required
 *       400:
 *         description: Invalid payment data
 */
router.post('/process', protect, processPayment);

/**
 * @swagger
 * /api/v1/payments/{id}:
 *   get:
 *     summary: Get a specific payment
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Payment ID
 *     responses:
 *       200:
 *         description: Payment retrieved successfully
 *       404:
 *         description: Payment not found
 */
router.get('/:id', protect, getPayment);

/**
 * @swagger
 * /api/v1/payments/{id}/refund:
 *   post:
 *     summary: Process a refund (Manager only)
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Payment ID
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
 *                 description: Reason for refund
 *               amount:
 *                 type: number
 *                 description: Partial refund amount (optional, defaults to full amount)
 *     responses:
 *       200:
 *         description: Refund processed successfully
 *       403:
 *         description: Access denied - Manager role required
 *       404:
 *         description: Payment not found
 *       400:
 *         description: Payment cannot be refunded
 */
router.post('/:id/refund', protect, refundPayment);

export default router;
