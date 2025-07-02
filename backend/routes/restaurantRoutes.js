import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  getRestaurant,
  updateRestaurantSettings,
  getRestaurantAnalytics,
  getDashboard
} from '../controllers/restaurantController.js';

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Restaurant:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: Restaurant ID
 *         name:
 *           type: string
 *           description: Restaurant name
 *         address:
 *           type: object
 *           properties:
 *             street:
 *               type: string
 *             city:
 *               type: string
 *             state:
 *               type: string
 *             zipCode:
 *               type: string
 *             country:
 *               type: string
 *         phone:
 *           type: string
 *           description: Restaurant phone number
 *         email:
 *           type: string
 *           format: email
 *           description: Restaurant email
 *         settings:
 *           type: object
 *           properties:
 *             currency:
 *               type: string
 *               default: "USD"
 *             timezone:
 *               type: string
 *               default: "UTC"
 *             tax_rate:
 *               type: number
 *               default: 0.08
 *             service_charge:
 *               type: number
 *               default: 0.10
 */

/**
 * @swagger
 * /api/v1/restaurant:
 *   get:
 *     summary: Get restaurant details with tables and menu
 *     tags: [Restaurant]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Restaurant details retrieved successfully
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
 *                     restaurant:
 *                       $ref: '#/components/schemas/Restaurant'
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/', protect, getRestaurant);

/**
 * @swagger
 * /api/v1/restaurant/settings:
 *   put:
 *     summary: Update restaurant settings (Manager only)
 *     tags: [Restaurant]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               phone:
 *                 type: string
 *               email:
 *                 type: string
 *               settings:
 *                 type: object
 *     responses:
 *       200:
 *         description: Settings updated successfully
 *       403:
 *         description: Access denied - Manager role required
 *       500:
 *         description: Server error
 */
router.put('/settings', protect, updateRestaurantSettings);

/**
 * @swagger
 * /api/v1/restaurant/analytics:
 *   get:
 *     summary: Get restaurant analytics and reports (Manager only)
 *     tags: [Restaurant]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: period
 *         schema:
 *           type: string
 *           enum: [today, week, month, year]
 *           default: today
 *         description: Time period for analytics
 *     responses:
 *       200:
 *         description: Analytics retrieved successfully
 *       403:
 *         description: Access denied - Manager role required
 *       500:
 *         description: Server error
 */
router.get('/analytics', protect, getRestaurantAnalytics);

/**
 * @swagger
 * /api/v1/restaurant/dashboard:
 *   get:
 *     summary: Get role-specific dashboard data
 *     tags: [Restaurant]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard data retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/dashboard', protect, getDashboard);

export default router;
