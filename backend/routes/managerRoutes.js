import express from 'express';
import { 
  getDashboard,
  getStaff,
  createStaff,
  updateStaff,
  deleteStaff,
  getMenuItems,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
  getOrders,
  getReports,
  getRestaurantSettings,
  updateRestaurantSettings,
  createRestaurant,
  toggleMenuItemAvailability
} from '../controllers/managerController.js';
import { auth, authorize } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication and manager role
router.use(auth);
router.use(authorize('manager'));

/**
 * @swagger
 * /manager/dashboard:
 *   get:
 *     summary: Get manager dashboard data
 *     tags: [Manager]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard data retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 totalOrders:
 *                   type: number
 *                 totalRevenue:
 *                   type: number
 *                 activeStaff:
 *                   type: number
 *                 occupiedTables:
 *                   type: number
 */
router.get('/dashboard', getDashboard);

/**
 * @swagger
 * /manager/staff:
 *   get:
 *     summary: Get all staff members
 *     tags: [Manager]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Staff members retrieved successfully
 *   post:
 *     summary: Create a new staff member
 *     tags: [Manager]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       201:
 *         description: Staff member created successfully
 */
router.route('/staff')
  .get(getStaff)
  .post(createStaff);

/**
 * @swagger
 * /manager/staff/{id}:
 *   put:
 *     summary: Update a staff member
 *     tags: [Manager]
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
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       200:
 *         description: Staff member updated successfully
 *   delete:
 *     summary: Delete a staff member
 *     tags: [Manager]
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
 */
router.route('/staff/:id')
  .put(updateStaff)
  .delete(deleteStaff);

/**
 * @swagger
 * /manager/menu:
 *   get:
 *     summary: Get all menu items
 *     tags: [Manager]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Menu items retrieved successfully
 *   post:
 *     summary: Create a new menu item
 *     tags: [Manager]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/MenuItem'
 *     responses:
 *       201:
 *         description: Menu item created successfully
 */
router.route('/menu')
  .get(getMenuItems)
  .post(createMenuItem);

/**
 * @swagger
 * /manager/menu/{id}:
 *   put:
 *     summary: Update a menu item
 *     tags: [Manager]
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
 *             $ref: '#/components/schemas/MenuItem'
 *     responses:
 *       200:
 *         description: Menu item updated successfully
 *   delete:
 *     summary: Delete a menu item
 *     tags: [Manager]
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
 *   patch:
 *     summary: Update a menu item's availability
 *     tags: [Manager]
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
 *         description: Menu item availability updated successfully
 */
router.route('/menu/:id')
  .put(updateMenuItem)
  .delete(deleteMenuItem)
  .patch(toggleMenuItemAvailability);

/**
 * @swagger
 * /manager/orders:
 *   get:
 *     summary: Get all orders
 *     tags: [Manager]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Orders retrieved successfully
 */
router.get('/orders', getOrders);

/**
 * @swagger
 * /manager/reports:
 *   get:
 *     summary: Get business reports
 *     tags: [Manager]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: period
 *         schema:
 *           type: string
 *           enum: [today, week, month, year]
 *     responses:
 *       200:
 *         description: Reports retrieved successfully
 */
router.get('/reports', getReports);

/**
 * @swagger
 * /manager/settings:
 *   get:
 *     summary: Get restaurant settings
 *     tags: [Manager]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Settings retrieved successfully
 *   put:
 *     summary: Update restaurant settings
 *     tags: [Manager]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Restaurant'
 *     responses:
 *       200:
 *         description: Settings updated successfully
 */
router.route('/settings')
  .get(getRestaurantSettings)
  .put(updateRestaurantSettings);

/**
 * @swagger
 * /manager/restaurants:
 *   post:
 *     summary: Create a new restaurant
 *     tags: [Manager]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Restaurant'
 *     responses:
 *       201:
 *         description: Restaurant created successfully
 */
router.post('/restaurants', createRestaurant);

export default router;
