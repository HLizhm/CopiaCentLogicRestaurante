import BaseService from './BaseService.js';
import TableRepository from '../repositories/TableRepository.js';

/**
 * Table Service
 * Handles table-related business logic
 */
class TableService extends BaseService {
  constructor() {
    super(TableRepository);
  }

  /**
   * Get all tables for a restaurant
   * @param {String} restaurantId - Restaurant ID
   * @param {Object} filters - Additional filters
   * @returns {Promise<Array>} Array of tables
   */
  async getTablesByRestaurant(restaurantId, filters = {}) {
    try {
      return await this.repository.findByRestaurant(restaurantId, filters);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get table by ID
   * @param {String} tableId - Table ID
   * @param {String} restaurantId - Restaurant ID  
   * @returns {Promise<Object>} Table
   */
  async getTableById(tableId, restaurantId) {
    try {
      const table = await this.repository.findById(tableId);
      if (!table) {
        throw this.createError('Table not found', 404, 'NotFoundError');
      }
      
      if (table.restaurantId.toString() !== restaurantId) {
        throw this.createError('Access denied', 403, 'ForbiddenError');
      }

      return table;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Create a new table
   * @param {Object} tableData - Table data
   * @returns {Promise<Object>} Created table
   */
  async createTable(tableData) {
    try {
      // Check if table number already exists in restaurant
      const exists = await this.repository.numberExists(
        tableData.number, 
        tableData.restaurantId
      );
      
      if (exists) {
        throw this.createError('Table number already exists in this restaurant', 400, 'ValidationError');
      }

      return await this.repository.create(tableData);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Update table
   * @param {String} tableId - Table ID
   * @param {Object} updateData - Update data
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Updated table
   */
  async updateTable(tableId, updateData, restaurantId) {
    try {
      const table = await this.getTableById(tableId, restaurantId);
      
      // If updating number, check for conflicts
      if (updateData.number && updateData.number !== table.number) {
        const exists = await this.repository.numberExists(
          updateData.number, 
          restaurantId, 
          tableId
        );
        
        if (exists) {
          throw this.createError('Table number already exists in this restaurant', 400, 'ValidationError');
        }
      }

      return await this.repository.update(tableId, updateData);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Delete table
   * @param {String} tableId - Table ID
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<void>}
   */
  async deleteTable(tableId, restaurantId) {
    try {
      const table = await this.getTableById(tableId, restaurantId);
      
      // Don't allow deletion of ocupada tables
      if (table.status === 'ocupada') {
        throw this.createError('Cannot delete occupied table', 400, 'ValidationError');
      }

      await this.repository.delete(tableId);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Update table status
   * @param {String} tableId - Table ID
   * @param {String} status - New status
   * @param {Object} additionalData - Additional data
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Updated table
   */
  async updateTableStatus(tableId, status, additionalData = {}, restaurantId) {
    try {
      const table = await this.getTableById(tableId, restaurantId);
      
      // Validate status transitions
      this.validateStatusTransition(table.status, status);
      
      return await this.repository.updateStatus(tableId, status, additionalData);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get available tables
   * @param {String} restaurantId - Restaurant ID
   * @param {Number} capacity - Minimum capacity
   * @returns {Promise<Array>} Available tables
   */
  async getAvailableTables(restaurantId, capacity = null) {
    try {
      return await this.repository.findAvailable(restaurantId, capacity);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get table summary
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Table summary
   */
  async getTableSummary(restaurantId) {
    try {
      return await this.repository.getTableSummary(restaurantId);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Clean up expired reservations
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Cleanup result
   */
  async cleanupExpiredReservations(restaurantId) {
    try {
      return await this.repository.cleanupExpiredReservations(restaurantId);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Validate status transition
   * @param {String} currentStatus - Current status
   * @param {String} newStatus - New status
   * @throws {Error} If transition is invalid
   */
  validateStatusTransition(currentStatus, newStatus) {
    const validTransitions = {
      'disponible': ['ocupada', 'reservada', 'mantenimiento'],
      'ocupada': ['disponible'],
      'reservada': ['disponible', 'ocupada'],
      'mantenimiento': ['disponible']
    };

    if (!validTransitions[currentStatus]?.includes(newStatus)) {
      throw this.createError(
        `Invalid status transition from ${currentStatus} to ${newStatus}`, 
        400, 
        'ValidationError'
      );
    }
  }
}

export default new TableService();
