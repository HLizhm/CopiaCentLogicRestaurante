import BaseRepository from './BaseRepository.js';
import Order from '../models/Order.js';

/**
 * Order Repository
 * Handles all database operations related to orders
 */
class OrderRepository extends BaseRepository {
  constructor() {
    super(Order);
  }

  /**
   * Find orders by restaurant ID
   * @param {String} restaurantId - Restaurant ID
   * @param {Object} filters - Additional filters
   * @param {Object} options - Query options
   * @returns {Promise<Array>} Array of orders
   */
  async findByRestaurant(restaurantId, filters = {}, options = {}) {
    const criteria = { restaurantId, ...filters };
    return await this.find(criteria, options, 'waiterId items.menuItem');
  }

  /**
   * Find today's orders for a restaurant
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Array>} Array of today's orders
   */
  async findTodayOrders(restaurantId) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return await this.model.find({
      restaurantId,
      createdAt: { $gte: today }
    }).populate('waiterId', 'name').populate('items.menuItem', 'name price');
  }

  /**
   * Find recent orders for a restaurant
   * @param {String} restaurantId - Restaurant ID
   * @param {Number} limit - Number of orders to return
   * @returns {Promise<Array>} Array of recent orders
   */
  async findRecentOrders(restaurantId, limit = 10) {
    return await this.model.find({ restaurantId })
      .populate('waiterId', 'name')
      .populate('items.menuItem', 'name price')
      .sort({ createdAt: -1 })
      .limit(limit);
  }

  /**
   * Find orders by waiter
   * @param {String} waiterId - Waiter ID
   * @param {Object} filters - Additional filters
   * @returns {Promise<Array>} Array of orders
   */
  async findByWaiter(waiterId, filters = {}) {
    const criteria = { waiterId, ...filters };
    return await this.model.find(criteria)
      .populate('items.menuItem', 'name price')
      .sort({ createdAt: -1 });
  }

  /**
   * Find orders by status
   * @param {String} restaurantId - Restaurant ID
   * @param {String} status - Order status
   * @returns {Promise<Array>} Array of orders with specified status
   */
  async findByStatus(restaurantId, status) {
    return await this.model.find({
      restaurantId,
      status
    })
    .populate('waiterId', 'name')
    .populate('items.menuItem', 'name price')
    .sort({ createdAt: -1 });
  }

  /**
   * Update order status
   * @param {String} orderId - Order ID
   * @param {String} status - New status
   * @returns {Promise<Object|null>} Updated order or null
   */
  async updateStatus(orderId, status) {
    return await this.model.findByIdAndUpdate(
      orderId,
      { status, updatedAt: new Date() },
      { new: true }
    ).populate('waiterId', 'name').populate('items.menuItem', 'name price');
  }

  /**
   * Calculate daily revenue
   * @param {String} restaurantId - Restaurant ID
   * @param {Date} date - Date to calculate revenue for
   * @returns {Promise<Number>} Total revenue for the day
   */
  async calculateDailyRevenue(restaurantId, date = new Date()) {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const result = await this.model.aggregate([
      {
        $match: {
          restaurantId,
          createdAt: { $gte: startOfDay, $lte: endOfDay },
          status: { $in: ['completed', 'paid'] }
        }
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$total' }
        }
      }
    ]);

    return result.length > 0 ? result[0].totalRevenue : 0;
  }

  /**
   * Get order statistics for a date range
   * @param {String} restaurantId - Restaurant ID
   * @param {Date} startDate - Start date
   * @param {Date} endDate - End date
   * @returns {Promise<Object>} Order statistics
   */
  async getOrderStatistics(restaurantId, startDate, endDate) {
    return await this.model.aggregate([
      {
        $match: {
          restaurantId,
          createdAt: { $gte: startDate, $lte: endDate }
        }
      },
      {
        $group: {
          _id: null,
          totalOrders: { $sum: 1 },
          totalRevenue: { $sum: '$total' },
          averageOrderValue: { $avg: '$total' },
          completedOrders: {
            $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
          }
        }
      }
    ]);
  }

  /**
   * Find pending orders for kitchen
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Array>} Array of pending orders
   */
  async findPendingForKitchen(restaurantId) {
    return await this.model.find({
      restaurantId,
      status: { $in: ['pending', 'confirmed'] }
    })
    .populate('waiterId', 'name')
    .populate('items.menuItem', 'name')
    .sort({ createdAt: 1 });
  }

  /**
   * Find orders by table number
   * @param {String} restaurantId - Restaurant ID
   * @param {Number} tableNumber - Table number
   * @param {String} status - Order status (optional)
   * @returns {Promise<Array>} Array of orders for the table
   */
  async findByTable(restaurantId, tableNumber, status = null) {
    const criteria = { restaurantId, tableNumber };
    if (status) {
      criteria.status = status;
    }
    
    return await this.model.find(criteria)
      .populate('waiterId', 'name')
      .populate('items.menuItem', 'name price')
      .sort({ createdAt: -1 });
  }
}

export default new OrderRepository();
