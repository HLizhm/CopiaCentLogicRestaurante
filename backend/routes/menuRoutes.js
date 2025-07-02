import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  getMenuItems,
  getMenuItem,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
  updateMenuItemAvailability,
  getMenuCategories
} from '../controllers/menuController.js';

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     MenuItem:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: Menu item ID
 *         name:
 *           type: string
 *           description: Item name
 *         description:
 *           type: string
 *           description: Item description
 *         price:
 *           type: number
 *           description: Item price
 *         category:
 *           type: string
 *           description: Item category
 *         image:
 *           type: string
 *           description: Image URL
 *         available:
 *           type: boolean
 *           default: true
 *         ingredients:
 *           type: array
 *           items:
 *             type: string
 *         allergens:
 *           type: array
 *           items:
 *             type: string
 *         preparationTime:
 *           type: number
 *           description: Preparation time in minutes
 *         restaurantId:
 *           type: string
 *           description: Restaurant ID
 */

/**
 * @swagger
 * /api/v1/menu:
 *   get:
 *     summary: Get all menu items for the restaurant
 *     tags: [Menu]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filter by category
 *       - in: query
 *         name: available
 *         schema:
 *           type: boolean
 *         description: Filter by availability
 *     responses:
 *       200:
 *         description: Menu items retrieved successfully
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
 *                     menuItems:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/MenuItem'
 *   post:
 *     summary: Create a new menu item (Manager only)
 *     tags: [Menu]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - price
 *               - category
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               category:
 *                 type: string
 *               image:
 *                 type: string
 *               ingredients:
 *                 type: array
 *                 items:
 *                   type: string
 *               allergens:
 *                 type: array
 *                 items:
 *                   type: string
 *               preparationTime:
 *                 type: number
 *     responses:
 *       201:
 *         description: Menu item created successfully
 *       403:
 *         description: Access denied - Manager role required
 */
router.route('/')
  .get(protect, getMenuItems)
  .post(protect, createMenuItem);

/**
 * @swagger
 * /api/v1/menu/categories:
 *   get:
 *     summary: Get all menu categories
 *     tags: [Menu]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Categories retrieved successfully
 */
router.get('/categories', protect, getMenuCategories);

/**
 * @swagger
 * /api/v1/menu/{id}:
 *   get:
 *     summary: Get a specific menu item
 *     tags: [Menu]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Menu item ID
 *     responses:
 *       200:
 *         description: Menu item retrieved successfully
 *       404:
 *         description: Menu item not found
 *   put:
 *     summary: Update a menu item (Manager only)
 *     tags: [Menu]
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
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               category:
 *                 type: string
 *               image:
 *                 type: string
 *               ingredients:
 *                 type: array
 *                 items:
 *                   type: string
 *               allergens:
 *                 type: array
 *                 items:
 *                   type: string
 *               preparationTime:
 *                 type: number
 *     responses:
 *       200:
 *         description: Menu item updated successfully
 *       403:
 *         description: Access denied - Manager role required
 *       404:
 *         description: Menu item not found
 *   delete:
 *     summary: Delete a menu item (Manager only)
 *     tags: [Menu]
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
 *         description: Menu item deleted successfully
 *       403:
 *         description: Access denied - Manager role required
 *       404:
 *         description: Menu item not found
 */
router.route('/:id')
  .get(protect, getMenuItem)
  .put(protect, updateMenuItem)
  .delete(protect, deleteMenuItem);

/**
 * @swagger
 * /api/v1/menu/{id}/availability:
 *   patch:
 *     summary: Update menu item availability (Manager and Waiter)
 *     tags: [Menu]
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
 *               - available
 *             properties:
 *               available:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Menu item availability updated successfully
 *       403:
 *         description: Access denied - Manager or Waiter role required
 *       404:
 *         description: Menu item not found
 */
router.patch('/:id/availability', protect, updateMenuItemAvailability);

export default router;
