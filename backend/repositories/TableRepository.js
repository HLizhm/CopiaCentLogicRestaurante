import BaseRepository from './BaseRepository.js';
import Table from '../models/Table.js';

class TableRepository extends BaseRepository {
  constructor() {
    super(Table);
  }

  /**
   * Find tables by restaurant ID
   * @param {string} restaurantId - Restaurant ID
   * @param {Object} filters - Additional filters
   * @returns {Promise<Array>} Tables
   */
  async findByRestaurant(restaurantId, filters = {}) {
    try {
      const query = { restaurantId, ...filters };
      return await this.model.find(query)
        .populate('currentOrder', 'orderNumber status items')
        .sort({ number: 1 });
    } catch (error) {
      throw new Error(`Failed to fetch tables: ${error.message}`);
    }
  }

  /**
   * Find available tables for restaurant
   * @param {string} restaurantId - Restaurant ID
   * @param {number} capacity - Minimum capacity needed
   * @returns {Promise<Array>} Available tables
   */
  async findAvailable(restaurantId, capacity = null) {
    try {
      return await this.model.findAvailable(restaurantId, capacity);
    } catch (error) {
      throw new Error(`Failed to fetch available tables: ${error.message}`);
    }
  }

  /**
   * Get table summary for restaurant
   * @param {string} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Table summary
   */
  async getTableSummary(restaurantId) {
    try {
      const summary = await this.model.getTableSummary(restaurantId);
      return summary[0] || { total: 0, byStatus: [] };
    } catch (error) {
      throw new Error(`Failed to get table summary: ${error.message}`);
    }
  }

  /**
   * Find table by number and restaurant
   * @param {number} tableNumber - Table number
   * @param {string} restaurantId - Restaurant ID
   * @returns {Promise<Object|null>} Table
   */
  async findByNumber(tableNumber, restaurantId) {
    try {
      return await this.model.findOne({ 
        number: tableNumber, 
        restaurantId 
      }).populate('currentOrder', 'orderNumber status items');
    } catch (error) {
      throw new Error(`Failed to find table: ${error.message}`);
    }
  }

  /**
   * Update table status
   * @param {string} tableId - Table ID
   * @param {string} status - New status
   * @param {Object} additionalData - Additional data (orderId, reservationTime, etc.)
   * @returns {Promise<Object>} Updated table
   */
  async updateStatus(tableId, status, additionalData = {}) {
    try {
      const updateData = { status, ...additionalData };
      
      return await this.model.findByIdAndUpdate(
        tableId,
        updateData,
        { new: true, runValidators: true }
      ).populate('currentOrder', 'orderNumber status items');
    } catch (error) {
      throw new Error(`Failed to update table status: ${error.message}`);
    }
  }

  /**
   * Set table as ocupada with order
   * @param {string} tableId - Table ID
   * @param {string} orderId - Order ID
   * @returns {Promise<Object>} Updated table
   */
  async setOccupied(tableId, orderId) {
    try {
      return await this.updateStatus(tableId, 'ocupada', { 
        currentOrder: orderId 
      });
    } catch (error) {
      throw new Error(`Failed to set table as ocupada: ${error.message}`);
    }
  }

  /**
   * Set table as disponible (clear current order and reservation)
   * @param {string} tableId - Table ID
   * @returns {Promise<Object>} Updated table
   */
  async setAvailable(tableId) {
    try {
      return await this.updateStatus(tableId, 'disponible', {
        currentOrder: null,
        reservationTime: null,
        reservationCustomer: {}
      });
    } catch (error) {
      throw new Error(`Failed to set table as disponible: ${error.message}`);
    }
  }

  /**
   * Create reservation for table
   * @param {string} tableId - Table ID
   * @param {Date} reservationTime - Reservation time
   * @param {Object} customerInfo - Customer information
   * @returns {Promise<Object>} Updated table
   */
  async createReservation(tableId, reservationTime, customerInfo) {
    try {
      return await this.updateStatus(tableId, 'reservada', {
        reservationTime,
        reservationCustomer: customerInfo
      });
    } catch (error) {
      throw new Error(`Failed to create reservation: ${error.message}`);
    }
  }

  /**
   * Get tables with expired reservations
   * @param {string} restaurantId - Restaurant ID
   * @returns {Promise<Array>} Tables with expired reservations
   */
  async getExpiredReservations(restaurantId) {
    try {
      return await this.model.find({
        restaurantId,
        status: 'reservada',
        reservationTime: { $lte: new Date() }
      });
    } catch (error) {
      throw new Error(`Failed to get expired reservations: ${error.message}`);
    }
  }

  /**
   * Clean up expired reservations (set to disponible)
   * @param {string} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Update result
   */
  async cleanupExpiredReservations(restaurantId) {
    try {
      return await this.model.updateMany(
        {
          restaurantId,
          status: 'reservada',
          reservationTime: { $lte: new Date() }
        },
        {
          $set: {
            status: 'disponible',
            reservationTime: null,
            reservationCustomer: {}
          }
        }
      );
    } catch (error) {
      throw new Error(`Failed to cleanup expired reservations: ${error.message}`);
    }
  }

  /**
   * Check if table number exists in restaurant
   * @param {number} tableNumber - Table number
   * @param {string} restaurantId - Restaurant ID
   * @param {string} excludeId - Table ID to exclude (for updates)
   * @returns {Promise<boolean>} True if exists
   */
  async numberExists(tableNumber, restaurantId, excludeId = null) {
    try {
      const query = { 
        number: tableNumber, 
        restaurantId 
      };
      
      if (excludeId) {
        query._id = { $ne: excludeId };
      }
      
      const existing = await this.model.findOne(query);
      return !!existing;
    } catch (error) {
      throw new Error(`Failed to check table number: ${error.message}`);
    }
  }
}

// Export singleton instance
export default new TableRepository();
