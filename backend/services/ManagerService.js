import BaseService from './BaseService.js';
import UserRepository from '../repositories/UserRepository.js';
import MenuItemRepository from '../repositories/MenuItemRepository.js';
import OrderRepository from '../repositories/OrderRepository.js';
import RestaurantRepository from '../repositories/RestaurantRepository.js';

/**
 * Manager Service
 * Handles all manager-related business logic
 */
class ManagerService extends BaseService {
  constructor() {
    super(UserRepository);
    this.menuItemRepository = MenuItemRepository;
    this.orderRepository = OrderRepository;
    this.restaurantRepository = RestaurantRepository;
  }

  /**
   * Get manager dashboard data
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Dashboard data
   */
  async getDashboardData(restaurantId) {
    try {
      // Get today's orders
      const todayOrders = await this.orderRepository.findTodayOrders(restaurantId);

      // Calculate metrics
      const totalOrders = todayOrders.length;
      const totalRevenue = todayOrders.reduce((sum, order) => sum + order.total, 0);
      
      // Get active staff count
      const activeStaff = await this.repository.countActiveStaffByRestaurant(restaurantId);

      // Get restaurant with tables
      const restaurant = await this.restaurantRepository.findWithTables(restaurantId);
      if (!restaurant) {
        throw this.createError('Restaurant not found', 404, 'NotFoundError');
      }

      const occupiedTables = restaurant.tables.filter(table => table.status === 'occupied').length;

      // Get recent orders
      const recentOrders = await this.orderRepository.findRecentOrders(restaurantId, 10);

      // Get pending orders count
      const pendingOrders = await this.orderRepository.findByStatus(restaurantId, 'pending');

      return {
        metrics: {
          totalOrders,
          totalRevenue,
          activeStaff,
          occupiedTables,
          totalTables: restaurant.tables.length,
          pendingOrders: pendingOrders.length,
          averageOrderValue: totalOrders > 0 ? totalRevenue / totalOrders : 0
        },
        recentOrders,
        pendingOrders: pendingOrders.slice(0, 5) // Show only 5 most recent pending orders
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get all staff members
   * @param {String} restaurantId - Restaurant ID
   * @param {Object} filters - Optional filters
   * @returns {Promise<Array>} Array of staff members
   */
  async getStaff(restaurantId, filters = {}) {
    try {
      const roles = filters.role ? [filters.role] : ['cashier', 'waiter'];
      return await this.repository.findStaffByRestaurant(restaurantId, roles);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Create new staff member
   * @param {Object} staffData - Staff member data
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Created staff member
   */
  async createStaff(staffData, restaurantId) {
    try {
      const { name, email, password, role } = staffData;

      // Validate role
      if (!['cashier', 'waiter'].includes(role)) {
        throw this.createError('Invalid role. Must be cashier or waiter', 400, 'ValidationError');
      }

      // Check if user already exists
      const existingUser = await this.repository.findByEmail(email);
      if (existingUser) {
        throw this.createError('User with this email already exists', 400, 'DuplicateError');
      }

      // Create staff member
      const staffMember = await this.repository.create({
        name,
        email,
        password,
        role,
        restaurantId
      });

      // Return without password
      return {
        id: staffMember._id,
        name: staffMember.name,
        email: staffMember.email,
        role: staffMember.role,
        restaurantId: staffMember.restaurantId,
        isActive: staffMember.isActive,
        createdAt: staffMember.createdAt
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Update staff member
   * @param {String} staffId - Staff member ID
   * @param {Object} updateData - Update data
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Updated staff member
   */
  async updateStaff(staffId, updateData, restaurantId) {
    try {
      // Remove sensitive fields
      const { password, restaurantId: _, ...allowedUpdates } = updateData;

      // Check if staff member exists and belongs to restaurant
      const existingStaff = await this.repository.findById(staffId);
      if (!existingStaff) {
        throw this.createError('Staff member not found', 404, 'NotFoundError');
      }

      if (existingStaff.restaurantId.toString() !== restaurantId) {
        throw this.createError('Staff member does not belong to this restaurant', 403, 'AuthorizationError');
      }

      // Validate role if being updated
      if (allowedUpdates.role && !['cashier', 'waiter'].includes(allowedUpdates.role)) {
        throw this.createError('Invalid role. Must be cashier or waiter', 400, 'ValidationError');
      }

      // Check email uniqueness if being updated
      if (allowedUpdates.email) {
        const emailExists = await this.repository.findByEmail(allowedUpdates.email);
        if (emailExists && emailExists._id.toString() !== staffId) {
          throw this.createError('Email already exists', 400, 'DuplicateError');
        }
      }

      const updatedStaff = await this.repository.findByIdAndUpdate(staffId, allowedUpdates);
      return updatedStaff;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Delete staff member
   * @param {String} staffId - Staff member ID
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Success message
   */
  async deleteStaff(staffId, restaurantId) {
    try {
      // Check if staff member exists and belongs to restaurant
      const existingStaff = await this.repository.findById(staffId);
      if (!existingStaff) {
        throw this.createError('Staff member not found', 404, 'NotFoundError');
      }

      if (existingStaff.restaurantId.toString() !== restaurantId) {
        throw this.createError('Staff member does not belong to this restaurant', 403, 'AuthorizationError');
      }

      // Check if staff member has active orders
      const activeOrders = await this.orderRepository.findByWaiter(staffId, {
        status: { $in: ['pending', 'confirmed', 'preparing'] }
      });

      if (activeOrders.length > 0) {
        throw this.createError('Cannot delete staff member with active orders', 400, 'ValidationError');
      }

      await this.repository.findByIdAndDelete(staffId);
      return { message: 'Staff member deleted successfully' };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Toggle staff member active status
   * @param {String} staffId - Staff member ID
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Updated staff member
   */
  async toggleStaffStatus(staffId, restaurantId) {
    try {
      const existingStaff = await this.repository.findById(staffId);
      if (!existingStaff) {
        throw this.createError('Staff member not found', 404, 'NotFoundError');
      }

      if (existingStaff.restaurantId.toString() !== restaurantId) {
        throw this.createError('Staff member does not belong to this restaurant', 403, 'AuthorizationError');
      }

      const newStatus = !existingStaff.isActive;
      return await this.repository.updateActiveStatus(staffId, newStatus);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get menu items
   * @param {String} restaurantId - Restaurant ID
   * @param {Object} filters - Optional filters
   * @returns {Promise<Array>} Array of menu items
   */
  async getMenuItems(restaurantId, filters = {}) {
    try {
      return await this.menuItemRepository.findByRestaurant(restaurantId, filters);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Create menu item
   * @param {Object} itemData - Menu item data
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Created menu item
   */
  async createMenuItem(itemData, restaurantId) {
    try {
      const menuItem = await this.menuItemRepository.create({
        ...itemData,
        restaurantId
      });
      return menuItem;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Update menu item
   * @param {String} itemId - Menu item ID
   * @param {Object} updateData - Update data
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Updated menu item
   */
  async updateMenuItem(itemId, updateData, restaurantId) {
    try {
      // Check if item exists and belongs to restaurant
      const existingItem = await this.menuItemRepository.findById(itemId);
      if (!existingItem) {
        throw this.createError('Menu item not found', 404, 'NotFoundError');
      }

      if (existingItem.restaurantId.toString() !== restaurantId) {
        throw this.createError('Menu item does not belong to this restaurant', 403, 'AuthorizationError');
      }

      const updatedItem = await this.menuItemRepository.findByIdAndUpdate(itemId, updateData);
      return updatedItem;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Delete menu item
   * @param {String} itemId - Menu item ID
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Success message
   */
  async deleteMenuItem(itemId, restaurantId) {
    try {
      const existingItem = await this.menuItemRepository.findById(itemId);
      if (!existingItem) {
        throw this.createError('Menu item not found', 404, 'NotFoundError');
      }

      if (existingItem.restaurantId.toString() !== restaurantId) {
        throw this.createError('Menu item does not belong to this restaurant', 403, 'AuthorizationError');
      }

      await this.menuItemRepository.findByIdAndDelete(itemId);
      return { message: 'Menu item deleted successfully' };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get sales analytics
   * @param {String} restaurantId - Restaurant ID
   * @param {Object} dateRange - Date range for analytics
   * @returns {Promise<Object>} Sales analytics data
   */
  async getSalesAnalytics(restaurantId, dateRange = {}) {
    try {
      const { startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), endDate = new Date() } = dateRange;

      // Get order statistics
      const orderStats = await this.orderRepository.getOrderStatistics(restaurantId, startDate, endDate);

      // Get daily revenue for the past 30 days
      const dailyRevenue = [];
      const currentDate = new Date(startDate);
      while (currentDate <= endDate) {
        const revenue = await this.orderRepository.calculateDailyRevenue(restaurantId, currentDate);
        dailyRevenue.push({
          date: new Date(currentDate),
          revenue
        });
        currentDate.setDate(currentDate.getDate() + 1);
      }

      // Get popular menu items
      const popularItems = await this.menuItemRepository.findPopular(restaurantId, 5);

      return {
        orderStatistics: orderStats[0] || {
          totalOrders: 0,
          totalRevenue: 0,
          averageOrderValue: 0,
          completedOrders: 0
        },
        dailyRevenue,
        popularItems
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get orders with filtering and pagination
   * @param {String} restaurantId - Restaurant ID
   * @param {Object} filters - Filter options
   * @returns {Promise<Object>} Orders with pagination data
   */
  async getOrders(restaurantId, filters = {}) {
    try {
      const { status, date, page = 1, limit = 20 } = filters;
      
      let criteria = {};
      
      if (status) {
        criteria.status = status;
      }
      
      if (date) {
        const startDate = new Date(date);
        const endDate = new Date(date);
        endDate.setDate(endDate.getDate() + 1);
        criteria.createdAt = { $gte: startDate, $lt: endDate };
      }

      const options = {
        sort: { createdAt: -1 },
        limit: parseInt(limit),
        skip: (parseInt(page) - 1) * parseInt(limit)
      };

      const orders = await this.orderRepository.findByRestaurant(restaurantId, criteria, options);
      const total = await this.orderRepository.countDocuments({ restaurantId, ...criteria });

      return {
        orders,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit))
        }
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get business reports
   * @param {String} restaurantId - Restaurant ID
   * @param {String} period - Report period (today, week, month, year)
   * @returns {Promise<Object>} Report data
   */
  async getReports(restaurantId, period = 'today') {
    try {
      let startDate, endDate;
      const now = new Date();
      
      switch (period) {
        case 'today':
          startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
          endDate = new Date(startDate);
          endDate.setDate(endDate.getDate() + 1);
          break;
        case 'week':
          startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7);
          endDate = now;
          break;
        case 'month':
          startDate = new Date(now.getFullYear(), now.getMonth(), 1);
          endDate = new Date(now.getFullYear(), now.getMonth() + 1, 1);
          break;
        case 'year':
          startDate = new Date(now.getFullYear(), 0, 1);
          endDate = new Date(now.getFullYear() + 1, 0, 1);
          break;
        default:
          startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
          endDate = new Date(startDate);
          endDate.setDate(endDate.getDate() + 1);
      }

      // Get order statistics for the period
      const orderStats = await this.orderRepository.getOrderStatistics(restaurantId, startDate, endDate);
      const stats = orderStats[0] || {
        totalOrders: 0,
        totalRevenue: 0,
        averageOrderValue: 0
      };

      // Get top selling items for the period
      const topItems = await this.menuItemRepository.findPopular(restaurantId, 10);

      return {
        period,
        dateRange: { startDate, endDate },
        metrics: {
          totalRevenue: stats.totalRevenue,
          totalOrders: stats.totalOrders,
          averageOrderValue: stats.averageOrderValue
        },
        topSellingItems: topItems
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }
}

export default new ManagerService();
