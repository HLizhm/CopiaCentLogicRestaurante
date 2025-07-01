import BaseService from './BaseService.js';
import RestaurantRepository from '../repositories/RestaurantRepository.js';
import MenuItemRepository from '../repositories/MenuItemRepository.js';

/**
 * Restaurant Service
 * Handles all restaurant-related business logic
 */
class RestaurantService extends BaseService {
  constructor() {
    super(RestaurantRepository);
  }

  /**
   * Create a new restaurant
   * @param {Object} restaurantData - Restaurant data
   * @returns {Promise<Object>} Created restaurant
   */
  async createRestaurant(restaurantData) {
    try {
      return await this.repository.create(restaurantData);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Toggle availability of a menu item
   * @param {String} menuItemId - Menu item ID
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Updated menu item
   */
  async toggleMenuItemAvailability(menuItemId, restaurantId) {
    try {
      const menuItem = await MenuItemRepository.findById(menuItemId);

      if (!menuItem || menuItem.restaurantId.toString() !== restaurantId) {
        throw new Error('Menu item not found or does not belong to the restaurant');
      }

      return await MenuItemRepository.updateAvailability(menuItemId, !menuItem.isAvailable);
    } catch (error) {
      throw this.handleError(error);
    }
  }
}

export default new RestaurantService();
