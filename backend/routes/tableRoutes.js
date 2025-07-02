import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  getTables,
  getTable,
  createTable,
  updateTable,
  deleteTable,
  updateTableStatus
} from '../controllers/tableController.js';

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Table:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: Table ID
 *         number:
 *           type: number
 *           description: Table number
 *         capacity:
 *           type: number
 *           description: Maximum seating capacity
 *         status:
 *           type: string
 *           enum: [available, occupied, reserved, maintenance]
 *           default: available
 *         location:
 *           type: string
 *           description: Table location (e.g., "Main Floor", "Patio")
 *         restaurantId:
 *           type: string
 *           description: Restaurant ID this table belongs to
 *         currentOrder:
 *           type: string
 *           description: Current order ID if table is occupied
 *         reservationTime:
 *           type: string
 *           format: date-time
 *           description: Reservation time if table is reserved
 */

/**
 * @swagger
 * /api/v1/tables:
 *   get:
 *     summary: Get all tables for the restaurant
 *     tags: [Tables]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Tables retrieved successfully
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
 *                     tables:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Table'
 *   post:
 *     summary: Create a new table (Manager only)
 *     tags: [Tables]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - number
 *               - capacity
 *             properties:
 *               number:
 *                 type: number
 *               capacity:
 *                 type: number
 *               location:
 *                 type: string
 *     responses:
 *       201:
 *         description: Table created successfully
 *       403:
 *         description: Access denied - Manager role required
 */
router.route('/')
  .get(protect, getTables)
  .post(protect, createTable);

/**
 * @swagger
 * /api/v1/tables/{id}:
 *   get:
 *     summary: Get a specific table
 *     tags: [Tables]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Table ID
 *     responses:
 *       200:
 *         description: Table retrieved successfully
 *       404:
 *         description: Table not found
 *   put:
 *     summary: Update a table (Manager only)
 *     tags: [Tables]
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
 *               number:
 *                 type: number
 *               capacity:
 *                 type: number
 *               location:
 *                 type: string
 *     responses:
 *       200:
 *         description: Table updated successfully
 *       403:
 *         description: Access denied - Manager role required
 *       404:
 *         description: Table not found
 *   delete:
 *     summary: Delete a table (Manager only)
 *     tags: [Tables]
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
 *         description: Table deleted successfully
 *       403:
 *         description: Access denied - Manager role required
 *       404:
 *         description: Table not found
 */
router.route('/:id')
  .get(protect, getTable)
  .put(protect, updateTable)
  .delete(protect, deleteTable);

/**
 * @swagger
 * /api/v1/tables/{id}/status:
 *   patch:
 *     summary: Update table status (Waiter and Manager)
 *     tags: [Tables]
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
 *                 enum: [available, occupied, reserved, maintenance]
 *               orderId:
 *                 type: string
 *                 description: Order ID if setting to occupied
 *               reservationTime:
 *                 type: string
 *                 format: date-time
 *                 description: Reservation time if setting to reserved
 *     responses:
 *       200:
 *         description: Table status updated successfully
 *       403:
 *         description: Access denied - Waiter or Manager role required
 *       404:
 *         description: Table not found
 */
router.patch('/:id/status', protect, updateTableStatus);

export default router;
