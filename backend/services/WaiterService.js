import BaseService from './BaseService.js';
import OrderRepository from '../repositories/OrderRepository.js';
import MenuItemRepository from '../repositories/MenuItemRepository.js';
import RestaurantRepository from '../repositories/RestaurantRepository.js';

/**
 * Waiter Service
 * Handles all waiter-related business logic
 */
class WaiterService extends BaseService {
  constructor() {
    super(OrderRepository);
    this.menuItemRepository = MenuItemRepository;
    this.restaurantRepository = RestaurantRepository;
  }

  /**
   * Get waiter dashboard data
   * @param {String} waiterId - Waiter ID
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Dashboard data
   */
  async getDashboardData(waiterId, restaurantId) {
    try {
      // Get waiter's active orders
      const activeOrders = await this.repository.findByWaiter(waiterId, {
        status: { $in: ['pending', 'confirmed', 'preparing'] }
      });

      // Get waiter's completed orders today
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayOrders = await this.repository.findByWaiter(waiterId, {
        createdAt: { $gte: today },
        status: 'completed'
      });

      // Get assigned tables
      const restaurant = await this.restaurantRepository.findWithTables(restaurantId);
      const assignedTables = restaurant ? 
        restaurant.tables.filter(table => 
          table.assignedWaiter && table.assignedWaiter.toString() === waiterId
        ) : [];

      // Calculate metrics
      const totalRevenue = todayOrders.reduce((sum, order) => sum + order.total, 0);

      return {
        metrics: {
          activeOrders: activeOrders.length,
          todayOrders: todayOrders.length,
          todayRevenue: totalRevenue,
          assignedTables: assignedTables.length,
          averageOrderValue: todayOrders.length > 0 ? totalRevenue / todayOrders.length : 0
        },
        activeOrders: activeOrders.slice(0, 10), // Show first 10 active orders
        assignedTables
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get available tables
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Array>} Array of available tables
   */
  async getAvailableTables(restaurantId) {
    try {
      return await this.restaurantRepository.getAvailableTables(restaurantId);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get menu items
   * @param {String} restaurantId - Restaurant ID
   * @param {Object} filters - Optional filters
   * @returns {Promise<Array>} Array of available menu items
   */
  async getMenuItems(restaurantId, filters = {}) {
    try {
      // Always filter for available items for waiters
      const searchFilters = { ...filters, isAvailable: true };
      return await this.menuItemRepository.findByRestaurant(restaurantId, searchFilters);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Create new order
   * @param {Object} orderData - Order data
   * @param {String} waiterId - Waiter ID
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Created order
   */
  async createOrder(orderData, waiterId, restaurantId) {
    try {
      const { tableNumber, customerName, items, notes } = orderData;

      // Validate table exists and is available or assigned to this waiter
      const restaurant = await this.restaurantRepository.findWithTables(restaurantId);
      if (!restaurant) {
        throw this.createError('Restaurant not found', 404, 'NotFoundError');
      }

      const table = restaurant.tables.find(t => t.number === tableNumber);
      if (!table) {
        throw this.createError('Table not found', 404, 'NotFoundError');
      }

      // Verify menu items exist and are available
      if (!items || items.length === 0) {
        throw this.createError('Order must contain at least one item', 400, 'ValidationError');
      }

      let totalAmount = 0;
      const orderItems = [];

      for (const item of items) {
        const menuItem = await this.menuItemRepository.findById(item.menuItem);
        if (!menuItem) {
          throw this.createError(`Menu item ${item.menuItem} not found`, 404, 'NotFoundError');
        }

        if (!menuItem.isAvailable) {
          throw this.createError(`Menu item ${menuItem.name} is not available`, 400, 'ValidationError');
        }

        if (menuItem.restaurantId.toString() !== restaurantId) {
          throw this.createError(`Menu item ${menuItem.name} does not belong to this restaurant`, 403, 'AuthorizationError');
        }

        // Check stock if tracked
        if (menuItem.trackStock && menuItem.stock < item.quantity) {
          throw this.createError(`Insufficient stock for ${menuItem.name}`, 400, 'ValidationError');
        }

        const itemTotal = menuItem.price * item.quantity;
        totalAmount += itemTotal;

        orderItems.push({
          menuItem: menuItem._id,
          quantity: item.quantity,
          price: menuItem.price,
          total: itemTotal,
          specialInstructions: item.specialInstructions || ''
        });

        // Update stock if tracked
        if (menuItem.trackStock) {
          await this.menuItemRepository.updateStock(menuItem._id, item.quantity, 'subtract');
        }
      }

      // Create order
      const order = await this.repository.create({
        restaurantId,
        waiterId,
        tableNumber,
        customerName,
        items: orderItems,
        total: totalAmount,
        notes: notes || '',
        status: 'pending'
      });

      // Update table status to occupied if it's available
      if (table.status === 'available') {
        await this.restaurantRepository.updateTableStatus(restaurantId, table._id, 'occupied');
        await this.restaurantRepository.assignWaiterToTable(restaurantId, table._id, waiterId);
      }

      // Return populated order
      return await this.repository.findById(order._id, 'waiterId items.menuItem');
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get orders assigned to waiter
   * @param {String} waiterId - Waiter ID
   * @param {Object} filters - Optional filters
   * @returns {Promise<Array>} Array of orders
   */
  async getMyOrders(waiterId, filters = {}) {
    try {
      return await this.repository.findByWaiter(waiterId, filters);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Update order status
   * @param {String} orderId - Order ID
   * @param {String} status - New status
   * @param {String} waiterId - Waiter ID
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Updated order
   */
  async updateOrderStatus(orderId, status, waiterId, restaurantId) {
    try {
      // Validate status
      const validStatuses = ['pending', 'confirmed', 'preparing', 'ready', 'served', 'completed'];
      if (!validStatuses.includes(status)) {
        throw this.createError('Invalid order status', 400, 'ValidationError');
      }

      // Get current order
      const currentOrder = await this.repository.findById(orderId);
      if (!currentOrder) {
        throw this.createError('Order not found', 404, 'NotFoundError');
      }

      // Verify order belongs to this waiter and restaurant
      if (currentOrder.waiterId.toString() !== waiterId) {
        throw this.createError('Order is not assigned to this waiter', 403, 'AuthorizationError');
      }

      if (currentOrder.restaurantId.toString() !== restaurantId) {
        throw this.createError('Order does not belong to this restaurant', 403, 'AuthorizationError');
      }

      // Update order status
      const updatedOrder = await this.repository.updateStatus(orderId, status);

      // If order is completed, free up the table
      if (status === 'completed') {
        const restaurant = await this.restaurantRepository.findWithTables(restaurantId);
        const table = restaurant.tables.find(t => t.number === currentOrder.tableNumber);
        if (table && table.status === 'occupied') {
          await this.restaurantRepository.updateTableStatus(restaurantId, table._id, 'available');
          await this.restaurantRepository.assignWaiterToTable(restaurantId, table._id, null);
        }
      }

      return updatedOrder;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get order details
   * @param {String} orderId - Order ID
   * @param {String} waiterId - Waiter ID
   * @returns {Promise<Object>} Order details
   */
  async getOrderDetails(orderId, waiterId) {
    try {
      const order = await this.repository.findById(orderId, 'waiterId items.menuItem');
      if (!order) {
        throw this.createError('Order not found', 404, 'NotFoundError');
      }

      // Verify order belongs to this waiter
      if (order.waiterId._id.toString() !== waiterId) {
        throw this.createError('Order is not assigned to this waiter', 403, 'AuthorizationError');
      }

      return order;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Add items to existing order
   * @param {String} orderId - Order ID
   * @param {Array} newItems - New items to add
   * @param {String} waiterId - Waiter ID
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Updated order
   */
  async addItemsToOrder(orderId, newItems, waiterId, restaurantId) {
    try {
      // Get current order
      const currentOrder = await this.repository.findById(orderId);
      if (!currentOrder) {
        throw this.createError('Order not found', 404, 'NotFoundError');
      }

      // Verify order belongs to this waiter and restaurant
      if (currentOrder.waiterId.toString() !== waiterId) {
        throw this.createError('Order is not assigned to this waiter', 403, 'AuthorizationError');
      }

      if (currentOrder.restaurantId.toString() !== restaurantId) {
        throw this.createError('Order does not belong to this restaurant', 403, 'AuthorizationError');
      }

      // Check if order can be modified
      if (['completed', 'paid'].includes(currentOrder.status)) {
        throw this.createError('Cannot modify completed or paid order', 400, 'ValidationError');
      }

      // Validate and process new items
      let additionalAmount = 0;
      const orderItems = [];

      for (const item of newItems) {
        const menuItem = await this.menuItemRepository.findById(item.menuItem);
        if (!menuItem || !menuItem.isAvailable || menuItem.restaurantId.toString() !== restaurantId) {
          throw this.createError(`Invalid menu item: ${item.menuItem}`, 400, 'ValidationError');
        }

        // Check stock if tracked
        if (menuItem.trackStock && menuItem.stock < item.quantity) {
          throw this.createError(`Insufficient stock for ${menuItem.name}`, 400, 'ValidationError');
        }

        const itemTotal = menuItem.price * item.quantity;
        additionalAmount += itemTotal;

        orderItems.push({
          menuItem: menuItem._id,
          quantity: item.quantity,
          price: menuItem.price,
          total: itemTotal,
          specialInstructions: item.specialInstructions || ''
        });

        // Update stock if tracked
        if (menuItem.trackStock) {
          await this.menuItemRepository.updateStock(menuItem._id, item.quantity, 'subtract');
        }
      }

      // Update order with new items
      const updatedOrder = await this.repository.findByIdAndUpdate(orderId, {
        $push: { items: { $each: orderItems } },
        $inc: { total: additionalAmount }
      });

      return await this.repository.findById(updatedOrder._id, 'waiterId items.menuItem');
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get table status for waiter
   * @param {String} restaurantId - Restaurant ID
   * @param {String} waiterId - Waiter ID (optional, to filter assigned tables)
   * @returns {Promise<Array>} Array of tables with status
   */
  async getTableStatus(restaurantId, waiterId = null) {
    try {
      const restaurant = await this.restaurantRepository.findWithTables(restaurantId);
      if (!restaurant) {
        throw this.createError('Restaurant not found', 404, 'NotFoundError');
      }

      let tables = restaurant.tables;
      
      // Filter by assigned waiter if specified
      if (waiterId) {
        tables = tables.filter(table => 
          !table.assignedWaiter || table.assignedWaiter.toString() === waiterId
        );
      }

      // Get active orders for each table
      const tablesWithOrders = await Promise.all(
        tables.map(async (table) => {
          const activeOrders = await this.repository.findByTable(
            restaurantId, 
            table.number, 
            { $in: ['pending', 'confirmed', 'preparing', 'ready', 'served'] }
          );

          return {
            ...table.toObject(),
            activeOrders: activeOrders.length,
            currentOrders: activeOrders
          };
        })
      );

      return tablesWithOrders;
    } catch (error) {
      throw this.handleError(error);
    }
  }
}

export default new WaiterService();
