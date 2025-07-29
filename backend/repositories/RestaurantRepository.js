import BaseRepository from './BaseRepository.js';
import Restaurant from '../models/Restaurant.js';

/**
 * Restaurant Repository
 * Handles all database operations related to restaurants
 */
class RestaurantRepository extends BaseRepository {
  constructor() {
    super(Restaurant);
  }

  /**
   * Find restaurant with populated tables
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object|null>} Restaurant with tables or null
   */
  async findWithTables(restaurantId) {
    return await this.model.findById(restaurantId);
  }

  /**
   * Update table status
   * @param {String} restaurantId - Restaurant ID
   * @param {String} tableId - Table ID
   * @param {String} status - New status (disponible, ocupada, reservada)
   * @returns {Promise<Object|null>} Updated restaurant or null
   */
  async updateTableStatus(restaurantId, tableId, status) {
    return await this.model.findOneAndUpdate(
      { _id: restaurantId, 'tables._id': tableId },
      { $set: { 'tables.$.status': status } },
      { new: true }
    );
  }

  /**
   * Assign waiter to table
   * @param {String} restaurantId - Restaurant ID
   * @param {String} tableId - Table ID
   * @param {String} waiterId - Waiter ID
   * @returns {Promise<Object|null>} Updated restaurant or null
   */
  async assignWaiterToTable(restaurantId, tableId, waiterId) {
    return await this.model.findOneAndUpdate(
      { _id: restaurantId, 'tables._id': tableId },
      { $set: { 'tables.$.assignedWaiter': waiterId } },
      { new: true }
    );
  }

  /**
   * Get available tables
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Array>} Array of available tables
   */
  async getAvailableTables(restaurantId) {
    const restaurant = await this.model.findById(restaurantId);
    if (!restaurant) return [];
    
    return restaurant.tables.filter(table => table.status === 'disponible');
  }

  /**
   * Get occupied tables count
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Number>} Number of occupied tables
   */
  async getOccupiedTablesCount(restaurantId) {
    const restaurant = await this.model.findById(restaurantId);
    if (!restaurant) return 0;
    
    return restaurant.tables.filter(table => table.status === 'ocupada').length;
  }

  /**
   * Get table by number
   * @param {String} restaurantId - Restaurant ID
   * @param {Number} tableNumber - Table number
   * @returns {Promise<Object|null>} Table object or null
   */
  async getTableByNumber(restaurantId, tableNumber) {
    const restaurant = await this.model.findById(restaurantId);
    if (!restaurant) return null;
    
    return restaurant.tables.find(table => table.number === tableNumber);
  }

  /**
   * Update restaurant settings
   * @param {String} restaurantId - Restaurant ID
   * @param {Object} settings - Settings to update
   * @returns {Promise<Object|null>} Updated restaurant or null
   */
  async updateSettings(restaurantId, settings) {
    return await this.model.findByIdAndUpdate(
      restaurantId,
      { $set: settings },
      { new: true, runValidators: true }
    );
  }
}

export default new RestaurantRepository();
