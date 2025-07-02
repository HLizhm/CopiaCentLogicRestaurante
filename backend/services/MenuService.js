import BaseService from './BaseService.js';
import MenuItemRepository from '../repositories/MenuItemRepository.js';

/**
 * Menu Service
 * Handles menu and menu item related business logic
 */
class MenuService extends BaseService {
  constructor() {
    super(MenuItemRepository);
  }

  /**
   * Get menu items for a restaurant
   * @param {String} restaurantId - Restaurant ID
   * @param {Object} filters - Optional filters
   * @returns {Promise<Array>} Array of menu items
   */
  async getMenuItems(restaurantId, filters = {}) {
    try {
      const criteria = { restaurantId, ...filters };
      return await this.repository.findByRestaurant(restaurantId, criteria);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Add new menu item
   * @param {String} restaurantId - Restaurant ID
   * @param {Object} itemData - Menu item data
   * @returns {Promise<Object>} Created menu item
   */
  async addMenuItem(restaurantId, itemData) {
    try {
      // Validate required fields
      const requiredFields = ['name', 'price', 'category'];
      for (const field of requiredFields) {
        if (!itemData[field]) {
          throw this.createError(`${field} is required`, 400, 'ValidationError');
        }
      }

      // Check if item with same name already exists
      const existingItem = await this.repository.findOne({ 
        restaurantId, 
        name: itemData.name 
      });
      
      if (existingItem) {
        throw this.createError('Menu item with this name already exists', 400, 'DuplicateError');
      }

      const menuItem = await this.repository.create({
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
   * @param {String} restaurantId - Restaurant ID
   * @param {String} itemId - Menu item ID
   * @param {Object} updateData - Update data
   * @returns {Promise<Object>} Updated menu item
   */
  async updateMenuItem(restaurantId, itemId, updateData) {
    try {
      // Check if item exists and belongs to restaurant
      const existingItem = await this.repository.findById(itemId);
      if (!existingItem) {
        throw this.createError('Menu item not found', 404, 'NotFoundError');
      }

      if (existingItem.restaurantId.toString() !== restaurantId) {
        throw this.createError('Menu item does not belong to this restaurant', 403, 'AuthorizationError');
      }

      // If name is being updated, check for duplicates
      if (updateData.name && updateData.name !== existingItem.name) {
        const duplicateItem = await this.repository.findOne({ 
          restaurantId, 
          name: updateData.name,
          _id: { $ne: itemId }
        });
        
        if (duplicateItem) {
          throw this.createError('Menu item with this name already exists', 400, 'DuplicateError');
        }
      }

      const updatedItem = await this.repository.findByIdAndUpdate(itemId, updateData);
      return updatedItem;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Delete menu item
   * @param {String} restaurantId - Restaurant ID
   * @param {String} itemId - Menu item ID
   * @returns {Promise<Object>} Success message
   */
  async deleteMenuItem(restaurantId, itemId) {
    try {
      const existingItem = await this.repository.findById(itemId);
      if (!existingItem) {
        throw this.createError('Menu item not found', 404, 'NotFoundError');
      }

      if (existingItem.restaurantId.toString() !== restaurantId) {
        throw this.createError('Menu item does not belong to this restaurant', 403, 'AuthorizationError');
      }

      await this.repository.findByIdAndDelete(itemId);
      return { message: 'Menu item deleted successfully' };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Toggle menu item availability
   * @param {String} restaurantId - Restaurant ID
   * @param {String} itemId - Menu item ID
   * @returns {Promise<Object>} Updated menu item
   */
  async toggleAvailability(restaurantId, itemId) {
    try {
      const existingItem = await this.repository.findById(itemId);
      if (!existingItem) {
        throw this.createError('Menu item not found', 404, 'NotFoundError');
      }

      if (existingItem.restaurantId.toString() !== restaurantId) {
        throw this.createError('Menu item does not belong to this restaurant', 403, 'AuthorizationError');
      }

      const updatedItem = await this.repository.updateAvailability(itemId, !existingItem.isAvailable);
      return updatedItem;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get menu items by category
   * @param {String} restaurantId - Restaurant ID
   * @param {String} category - Category name
   * @returns {Promise<Array>} Array of menu items
   */
  async getMenuItemsByCategory(restaurantId, category) {
    try {
      return await this.repository.findByRestaurant(restaurantId, { category });
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get available menu items only
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Array>} Array of available menu items
   */
  async getAvailableMenuItems(restaurantId) {
    try {
      return await this.repository.findByRestaurant(restaurantId, { isAvailable: true });
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Search menu items
   * @param {String} restaurantId - Restaurant ID
   * @param {String} searchTerm - Search term
   * @returns {Promise<Array>} Array of matching menu items
   */
  async searchMenuItems(restaurantId, searchTerm) {
    try {
      const criteria = {
        restaurantId,
        $or: [
          { name: { $regex: searchTerm, $options: 'i' } },
          { description: { $regex: searchTerm, $options: 'i' } },
          { category: { $regex: searchTerm, $options: 'i' } }
        ]
      };

      return await this.repository.find(criteria);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get menu item by ID
   * @param {String} itemId - Menu item ID
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Menu item
   */
  async getMenuItemById(itemId, restaurantId) {
    try {
      const menuItem = await this.repository.findById(itemId);
      if (!menuItem) {
        throw this.createError('Menu item not found', 404, 'NotFoundError');
      }

      if (menuItem.restaurantId.toString() !== restaurantId) {
        throw this.createError('Access denied', 403, 'ForbiddenError');
      }

      return menuItem;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Create menu item (alias for addMenuItem)
   * @param {Object} itemData - Menu item data (including restaurantId)
   * @returns {Promise<Object>} Created menu item
   */
  async createMenuItem(itemData) {
    try {
      // Validate required fields
      const requiredFields = ['name', 'price', 'category', 'restaurantId'];
      for (const field of requiredFields) {
        if (!itemData[field]) {
          throw this.createError(`${field} is required`, 400, 'ValidationError');
        }
      }

      // Check if item with same name already exists
      const existingItem = await this.repository.findOne({ 
        restaurantId: itemData.restaurantId, 
        name: itemData.name 
      });
      
      if (existingItem) {
        throw this.createError('Menu item with this name already exists', 400, 'DuplicateError');
      }

      return await this.repository.create(itemData);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Update menu item availability
   * @param {String} itemId - Menu item ID
   * @param {Boolean} available - Availability status
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Updated menu item
   */
  async updateAvailability(itemId, available, restaurantId) {
    try {
      const existingItem = await this.repository.findById(itemId);
      if (!existingItem) {
        throw this.createError('Menu item not found', 404, 'NotFoundError');
      }

      if (existingItem.restaurantId.toString() !== restaurantId) {
        throw this.createError('Menu item does not belong to this restaurant', 403, 'AuthorizationError');
      }

      return await this.repository.updateAvailability(itemId, available);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get menu categories for restaurant
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Array>} Array of unique categories
   */
  async getCategories(restaurantId) {
    try {
      return await this.repository.getCategories(restaurantId);
    } catch (error) {
      throw this.handleError(error);
    }
  }
}

export default new MenuService();
