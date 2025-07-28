import BaseService from './BaseService.js';
import IngredientRepository from '../repositories/IngredientRepository.js';

class IngredientService extends BaseService {
  constructor() {
    super(IngredientRepository);
  }

  async getIngredients(restaurantId, filters = {}, userRole = null) {
    try {
      const { category, isAvailable, isLowStock, search, page = 1, limit = 50 } = filters;
      
      const criteria = {};
      if (category) criteria.category = category;
      if (isAvailable !== undefined) criteria.isAvailable = isAvailable;
      if (isLowStock) criteria.isLowStock = true;
      if (search) criteria.search = search;

      const options = {
        sort: { category: 1, name: 1 },
        limit: parseInt(limit),
        skip: (parseInt(page) - 1) * parseInt(limit)
      };

      const ingredients = await this.repository.findByRestaurant(restaurantId, criteria, options);
      const total = await this.repository.countDocuments({ restaurantId, isActive: true, ...criteria });

      // Filter sensitive data based on role
      const filteredIngredients = this.filterIngredientsByRole(ingredients, userRole);

      return {
        ingredients: filteredIngredients,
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
   * Create new ingredient (Manager only)
   * @param {Object} ingredientData - Ingredient data
   * @param {String} userRole - User role
   * @returns {Promise<Object>} Created ingredient
   */
  async createIngredient(ingredientData, userRole) {
    try {
      if (userRole !== 'manager') {
        throw this.createError('Only managers can create ingredients', 403, 'AuthorizationError');
      }

      const { name, category, basePrice, unit, restaurantId } = ingredientData;

      // Validate required fields
      if (!name || !category || !basePrice || !unit) {
        throw this.createError('Name, category, base price, and unit are required', 400, 'ValidationError');
      }

      // Check for duplicate ingredient names in the same restaurant
      const existingIngredient = await this.repository.findOne({
        restaurantId,
        name: { $regex: new RegExp(`^${name}$`, 'i') },
        isActive: true
      });

      if (existingIngredient) {
        throw this.createError('An ingredient with this name already exists', 409, 'ConflictError');
      }

      const ingredient = await this.repository.create({
        ...ingredientData,
        stockQuantity: ingredientData.stockQuantity || 0,
        minStockLevel: ingredientData.minStockLevel || 10,
        isAvailable: (ingredientData.stockQuantity || 0) > 0
      });

      return ingredient;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Update ingredient (Manager/Staff with restrictions)
   * @param {String} restaurantId - Restaurant ID
   * @param {String} ingredientId - Ingredient ID
   * @param {Object} updateData - Update data
   * @param {String} userRole - User role
   * @returns {Promise<Object>} Updated ingredient
   */
  async updateIngredient(restaurantId, ingredientId, updateData, userRole) {
    try {
      const ingredient = await this.repository.findById(ingredientId);
      if (!ingredient) {
        throw this.createError('Ingredient not found', 404, 'NotFoundError');
      }

      if (ingredient.restaurantId.toString() !== restaurantId) {
        throw this.createError('Ingredient does not belong to this restaurant', 403, 'AuthorizationError');
      }

      // Role-based permission checks
      if (userRole === 'waiter' || userRole === 'cashier') {
        // Limited updates for non-management roles
        const allowedUpdates = ['stockQuantity', 'isAvailable'];
        const restrictedUpdates = Object.keys(updateData).filter(key => !allowedUpdates.includes(key));
        
        if (restrictedUpdates.length > 0) {
          throw this.createError(`Not authorized to update: ${restrictedUpdates.join(', ')}`, 403, 'AuthorizationError');
        }
      }

      // Validate name uniqueness if name is being updated
      if (updateData.name && updateData.name !== ingredient.name) {
        const existingIngredient = await this.repository.findOne({
          restaurantId,
          name: { $regex: new RegExp(`^${updateData.name}$`, 'i') },
          isActive: true,
          _id: { $ne: ingredientId }
        });

        if (existingIngredient) {
          throw this.createError('An ingredient with this name already exists', 409, 'ConflictError');
        }
      }

      const updatedIngredient = await this.repository.findByIdAndUpdate(
        ingredientId,
        updateData,
        { new: true, runValidators: true }
      );

      return updatedIngredient;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Update ingredient stock
   * @param {String} restaurantId - Restaurant ID
   * @param {String} ingredientId - Ingredient ID
   * @param {Number} quantity - Quantity to add/remove
   * @param {String} userRole - User role
   * @param {String} reason - Reason for stock change
   * @returns {Promise<Object>} Updated ingredient
   */
  async updateStock(restaurantId, ingredientId, quantity, userRole, reason = '') {
    try {
      if (!['manager', 'waiter'].includes(userRole)) {
        throw this.createError('Not authorized to update stock', 403, 'AuthorizationError');
      }

      const ingredient = await this.repository.findById(ingredientId);
      if (!ingredient) {
        throw this.createError('Ingredient not found', 404, 'NotFoundError');
      }

      if (ingredient.restaurantId.toString() !== restaurantId) {
        throw this.createError('Ingredient does not belong to this restaurant', 403, 'AuthorizationError');
      }

      const updatedIngredient = await this.repository.updateStock(ingredientId, quantity);

      // Log stock change (you might want to create a separate StockLog model)


      return updatedIngredient;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get ingredients by category
   * @param {String} restaurantId - Restaurant ID
   * @param {String} category - Category name
   * @param {String} userRole - User role
   * @returns {Promise<Array>} Ingredients in category
   */
  async getIngredientsByCategory(restaurantId, category, userRole = null) {
    try {
      const ingredients = await this.repository.findByCategory(restaurantId, category);
      return this.filterIngredientsByRole(ingredients, userRole);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get low stock ingredients
   * @param {String} restaurantId - Restaurant ID
   * @param {String} userRole - User role
   * @returns {Promise<Array>} Low stock ingredients
   */
  async getLowStockIngredients(restaurantId, userRole) {
    try {
      if (!['manager', 'waiter'].includes(userRole)) {
        throw this.createError('Not authorized to view stock information', 403, 'AuthorizationError');
      }

      const ingredients = await this.repository.getLowStockIngredients(restaurantId);
      return this.filterIngredientsByRole(ingredients, userRole);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Check availability for order items
   * @param {String} restaurantId - Restaurant ID
   * @param {Array} ingredientChecks - Array of ingredient requirements
   * @returns {Promise<Object>} Availability status
   */
  async checkOrderAvailability(restaurantId, ingredientChecks) {
    try {
      return await this.repository.checkAvailability(ingredientChecks);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Process ingredient usage for order
   * @param {String} restaurantId - Restaurant ID
   * @param {Array} ingredientUsage - Array of ingredient usage
   * @returns {Promise<Array>} Updated ingredients
   */
  async processIngredientUsage(restaurantId, ingredientUsage) {
    try {
      const updates = ingredientUsage.map(usage => ({
        ingredientId: usage.ingredientId,
        quantity: -Math.abs(usage.quantity) // Always negative for usage
      }));

      return await this.repository.bulkUpdateStock(updates);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Filter ingredient data based on user role
   * @param {Array} ingredients - Ingredients array
   * @param {String} userRole - User role
   * @returns {Array} Filtered ingredients
   */
  filterIngredientsByRole(ingredients, userRole) {
    if (!userRole || userRole === 'manager') {
      return ingredients; // Managers see everything
    }

    // Filter sensitive information for non-managers
    return ingredients.map(ingredient => {
      const filtered = ingredient.toObject();
      
      if (userRole === 'cashier') {
        // Cashiers don't need stock or supplier info
        delete filtered.stockQuantity;
        delete filtered.minStockLevel;
        delete filtered.maxStockLevel;
        delete filtered.supplier;
      }
      
      return filtered;
    });
  }

  /**
   * Get ingredient usage statistics (Manager only)
   * @param {String} restaurantId - Restaurant ID
   * @param {Object} dateRange - Date range for statistics
   * @param {String} userRole - User role
   * @returns {Promise<Array>} Usage statistics
   */
  async getUsageStatistics(restaurantId, dateRange, userRole) {
    try {
      if (userRole !== 'manager') {
        throw this.createError('Only managers can view usage statistics', 403, 'AuthorizationError');
      }

      return await this.repository.getUsageStatistics(restaurantId, dateRange);
    } catch (error) {
      throw this.handleError(error);
    }
  }
}

export default new IngredientService();
