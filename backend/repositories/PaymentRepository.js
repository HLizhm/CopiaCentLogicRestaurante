import BaseRepository from './BaseRepository.js';
import Payment from '../models/Payment.js';

/**
 * Payment Repository
 * Handles all database operations related to payments
 */
class PaymentRepository extends BaseRepository {
  constructor() {
    super(Payment);
  }

  /**
   * Find payments by restaurant with date range
   * @param {String} restaurantId - Restaurant ID
   * @param {Date} startDate - Start date
   * @param {Date} endDate - End date
   * @returns {Promise<Array>} Array of payments
   */
  async findByDateRange(restaurantId, startDate, endDate) {
    return await this.model.find({
      restaurantId,
      createdAt: { $gte: startDate, $lte: endDate }
    }).populate('orderId processedBy', 'tableNumber total name');
  }

  /**
   * Find payments by order
   * @param {String} orderId - Order ID
   * @returns {Promise<Array>} Array of payments for the order
   */
  async findByOrder(orderId) {
    return await this.model.find({ orderId });
  }

  /**
   * Calculate total revenue for a period
   * @param {String} restaurantId - Restaurant ID
   * @param {Date} startDate - Start date
   * @param {Date} endDate - End date
   * @returns {Promise<Number>} Total revenue
   */
  async calculateRevenue(restaurantId, startDate, endDate) {
    const result = await this.model.aggregate([
      {
        $match: {
          restaurantId: this.toObjectId(restaurantId),
          status: 'completed',
          createdAt: { $gte: startDate, $lte: endDate }
        }
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$amount' },
          totalRefunded: { $sum: '$totalRefunded' }
        }
      }
    ]);

    const data = result[0] || { totalRevenue: 0, totalRefunded: 0 };
    return data.totalRevenue - data.totalRefunded;
  }

  /**
   * Get payment statistics
   * @param {String} restaurantId - Restaurant ID
   * @param {Date} startDate - Start date
   * @param {Date} endDate - End date
   * @returns {Promise<Object>} Payment statistics
   */
  async getPaymentStatistics(restaurantId, startDate, endDate) {
    return await this.model.aggregate([
      {
        $match: {
          restaurantId: this.toObjectId(restaurantId),
          createdAt: { $gte: startDate, $lte: endDate }
        }
      },
      {
        $group: {
          _id: '$paymentMethod',
          count: { $sum: 1 },
          totalAmount: { $sum: '$amount' },
          totalRefunded: { $sum: '$totalRefunded' }
        }
      }
    ]);
  }
}

export default new PaymentRepository();
