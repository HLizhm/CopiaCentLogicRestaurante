import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  getStaff,
  getStaffMember,
  createStaffMember,
  updateStaffMember,
  deleteStaffMember,
  updateStaffStatus,
  getStaffSchedule,
  updateStaffSchedule
} from '../controllers/staffController.js';

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Staff:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: Staff member ID
 *         firstName:
 *           type: string
 *           description: First name
 *         lastName:
 *           type: string
 *           description: Last name
 *         email:
 *           type: string
 *           format: email
 *           description: Email address
 *         phone:
 *           type: string
 *           description: Phone number
 *         role:
 *           type: string
 *           enum: [manager, waiter, cashier]
 *           description: Staff role
 *         status:
 *           type: string
 *           enum: [active, inactive, on-leave]
 *           default: active
 *         hireDate:
 *           type: string
 *           format: date
 *           description: Date of hire
 *         salary:
 *           type: number
 *           description: Monthly salary
 *         restaurantId:
 *           type: string
 *           description: Restaurant ID
 *         schedule:
 *           type: object
 *           properties:
 *             monday:
 *               type: object
 *               properties:
 *                 start:
 *                   type: string
 *                   format: time
 *                 end:
 *                   type: string
 *                   format: time
 *                 isWorking:
 *                   type: boolean
 *             tuesday:
 *               type: object
 *             wednesday:
 *               type: object
 *             thursday:
 *               type: object
 *             friday:
 *               type: object
 *             saturday:
 *               type: object
 *             sunday:
 *               type: object
 */

/**
 * @swagger
 * /api/v1/staff:
 *   get:
 *     summary: Get all staff members for the restaurant
 *     tags: [Staff]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: role
 *         schema:
 *           type: string
 *           enum: [manager, waiter, cashier]
 *         description: Filter by role
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [active, inactive, on-leave]
 *         description: Filter by status
 *     responses:
 *       200:
 *         description: Staff members retrieved successfully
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
 *                     staff:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Staff'
 *   post:
 *     summary: Create a new staff member (Manager only)
 *     tags: [Staff]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - firstName
 *               - lastName
 *               - email
 *               - role
 *             properties:
 *               firstName:
 *                 type: string
 *               lastName:
 *                 type: string
 *               email:
 *                 type: string
 *                 format: email
 *               phone:
 *                 type: string
 *               role:
 *                 type: string
 *                 enum: [manager, waiter, cashier]
 *               salary:
 *                 type: number
 *               hireDate:
 *                 type: string
 *                 format: date
 *     responses:
 *       201:
 *         description: Staff member created successfully
 *       403:
 *         description: Access denied - Manager role required
 *       400:
 *         description: Invalid staff data
 */
router.route('/')
  .get(protect, getStaff)
  .post(protect, createStaffMember);

/**
 * @swagger
 * /api/v1/staff/{id}:
 *   get:
 *     summary: Get a specific staff member
 *     tags: [Staff]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Staff member ID
 *     responses:
 *       200:
 *         description: Staff member retrieved successfully
 *       404:
 *         description: Staff member not found
 *   put:
 *     summary: Update a staff member (Manager only)
 *     tags: [Staff]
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
 *               firstName:
 *                 type: string
 *               lastName:
 *                 type: string
 *               email:
 *                 type: string
 *                 format: email
 *               phone:
 *                 type: string
 *               role:
 *                 type: string
 *                 enum: [manager, waiter, cashier]
 *               salary:
 *                 type: number
 *     responses:
 *       200:
 *         description: Staff member updated successfully
 *       403:
 *         description: Access denied - Manager role required
 *       404:
 *         description: Staff member not found
 *   delete:
 *     summary: Delete a staff member (Manager only)
 *     tags: [Staff]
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
 *         description: Staff member deleted successfully
 *       403:
 *         description: Access denied - Manager role required
 *       404:
 *         description: Staff member not found
 */
router.route('/:id')
  .get(protect, getStaffMember)
  .put(protect, updateStaffMember)
  .delete(protect, deleteStaffMember);

/**
 * @swagger
 * /api/v1/staff/{id}/status:
 *   patch:
 *     summary: Update staff member status (Manager only)
 *     tags: [Staff]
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
 *                 enum: [active, inactive, on-leave]
 *     responses:
 *       200:
 *         description: Staff status updated successfully
 *       403:
 *         description: Access denied - Manager role required
 *       404:
 *         description: Staff member not found
 */
router.patch('/:id/status', protect, updateStaffStatus);

/**
 * @swagger
 * /api/v1/staff/{id}/schedule:
 *   get:
 *     summary: Get staff member schedule
 *     tags: [Staff]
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
 *         description: Schedule retrieved successfully
 *       404:
 *         description: Staff member not found
 *   put:
 *     summary: Update staff member schedule (Manager only)
 *     tags: [Staff]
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
 *               schedule:
 *                 type: object
 *                 properties:
 *                   monday:
 *                     type: object
 *                     properties:
 *                       start:
 *                         type: string
 *                         format: time
 *                       end:
 *                         type: string
 *                         format: time
 *                       isWorking:
 *                         type: boolean
 *                   tuesday:
 *                     type: object
 *                   wednesday:
 *                     type: object
 *                   thursday:
 *                     type: object
 *                   friday:
 *                     type: object
 *                   saturday:
 *                     type: object
 *                   sunday:
 *                     type: object
 *     responses:
 *       200:
 *         description: Schedule updated successfully
 *       403:
 *         description: Access denied - Manager role required
 *       404:
 *         description: Staff member not found
 */
router.route('/:id/schedule')
  .get(protect, getStaffSchedule)
  .put(protect, updateStaffSchedule);

export default router;
