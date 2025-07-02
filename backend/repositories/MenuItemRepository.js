import BaseRepository from './BaseRepository.js';
import MenuItem from '../models/MenuItem.js';

/**
 * MenuItem Repository
 * Handles all database operations related to menu items
 */
class MenuItemRepository extends BaseRepository {
  constructor() {
    super(MenuItem);
  }

  /**
   * Find menu items by restaurant ID
   * @param {String} restaurantId - Restaurant ID
   * @param {Object} filters - Additional filters (category, available, etc.)
   * @returns {Promise<Array>} Array of menu items
   */
  async findByRestaurant(restaurantId, filters = {}) {
    const criteria = { restaurantId, ...filters };
    return await this.model.find(criteria);
  }

  /**
   * Find available menu items by restaurant ID
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Array>} Array of available menu items
   */
  async findAvailableByRestaurant(restaurantId) {
    return await this.model.find({
      restaurantId,
      isAvailable: true
    });
  }

  /**
   * Find menu items by category
   * @param {String} restaurantId - Restaurant ID
   * @param {String} category - Menu item category
   * @returns {Promise<Array>} Array of menu items in category
   */
  async findByCategory(restaurantId, category) {
    return await this.model.find({
      restaurantId,
      category,
      isAvailable: true
    });
  }

  /**
   * Update menu item availability
   * @param {String} itemId - Menu item ID
   * @param {Boolean} isAvailable - Availability status
   * @returns {Promise<Object|null>} Updated menu item or null
   */
  async updateAvailability(itemId, isAvailable) {
    return await this.model.findByIdAndUpdate(
      itemId,
      { isAvailable },
      { new: true, runValidators: true }
    );
  }

  /**
   * Update menu item price
   * @param {String} itemId - Menu item ID
   * @param {Number} price - New price
   * @returns {Promise<Object|null>} Updated menu item or null
   */
  async updatePrice(itemId, price) {
    return await this.model.findByIdAndUpdate(
      itemId,
      { price },
      { new: true, runValidators: true }
    );
  }

  /**
   * Get menu items with low stock
   * @param {String} restaurantId - Restaurant ID
   * @param {Number} threshold - Stock threshold (default: 10)
   * @returns {Promise<Array>} Array of menu items with low stock
   */
  async findLowStock(restaurantId, threshold = 10) {
    return await this.model.find({
      restaurantId,
      stock: { $lte: threshold },
      trackStock: true
    });
  }

  /**
   * Update menu item stock
   * @param {String} itemId - Menu item ID
   * @param {Number} quantity - Quantity to add/subtract
   * @param {String} operation - 'add' or 'subtract'
   * @returns {Promise<Object|null>} Updated menu item or null
   */
  async updateStock(itemId, quantity, operation = 'subtract') {
    const item = await this.model.findById(itemId);
    if (!item) return null;

    if (operation === 'add') {
      item.stock += quantity;
    } else {
      item.stock = Math.max(0, item.stock - quantity);
    }

    return await item.save();
  }

  /**
   * Get popular menu items
   * @param {String} restaurantId - Restaurant ID
   * @param {Number} limit - Number of items to return
   * @returns {Promise<Array>} Array of popular menu items
   */
  async findPopular(restaurantId, limit = 10) {
    return await this.model.find({
      restaurantId,
      isAvailable: true
    })
    .sort({ orderCount: -1 })
    .limit(limit);
  }

  /**
   * Search menu items by name
   * @param {String} restaurantId - Restaurant ID
   * @param {String} searchTerm - Search term
   * @returns {Promise<Array>} Array of matching menu items
   */
  async searchByName(restaurantId, searchTerm) {
    return await this.model.find({
      restaurantId,
      name: { $regex: searchTerm, $options: 'i' },
      isAvailable: true
    });
  }

  /**
   * Get unique categories for a restaurant
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Array>} Array of unique categories
   */
  async getCategories(restaurantId) {
    try {
      const categories = await this.model.distinct('category', { restaurantId });
      return categories.filter(category => category != null);
    } catch (error) {
      throw new Error(`Failed to get categories: ${error.message}`);
    }
  }
}

export default new MenuItemRepository();
