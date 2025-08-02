import BaseRepository from './BaseRepository.js';
import Ingredient from '../models/Ingredient.js';

/**
 * Ingredient Repository
 * Handles ingredient-specific database operations
 */
class IngredientRepository extends BaseRepository {
  constructor() {
    super(Ingredient);
  }

  /**
   * Find ingredients by restaurant with optional filters
   * @param {String} restaurantId - Restaurant ID
   * @param {Object} filters - Filter options
   * @param {Object} options - Query options
   * @returns {Promise<Array>} Array of ingredients
   */
  async findByRestaurant(restaurantId, filters = {}, options = {}) {
    let query = { restaurantId, isActive: true };
    
    // Apply filters
    if (filters.category) query.category = filters.category;
    if (filters.isAvailable !== undefined) query.isAvailable = filters.isAvailable;
    if (filters.isLowStock) {
      query.$expr = { $lte: ['$stockQuantity', '$minStockLevel'] };
    }
    if (filters.search) {
      query.$or = [
        { name: { $regex: filters.search, $options: 'i' } },
        { description: { $regex: filters.search, $options: 'i' } }
      ];
    }

    return await this.model
      .find(query)
      .sort(options.sort || { name: 1 })
      .limit(options.limit || 0)
      .skip(options.skip || 0)
      .exec();
  }

  /**
   * Find ingredients by category
   * @param {String} restaurantId - Restaurant ID
   * @param {String} category - Ingredient category
   * @returns {Promise<Array>} Array of ingredients
   */
  async findByCategory(restaurantId, category) {
    return await this.model
      .find({ 
        restaurantId, 
        category, 
        isActive: true, 
        isAvailable: true 
      })
      .sort({ name: 1 })
      .exec();
  }

  /**
   * Find ingredient by name and restaurant
   * @param {String} name - Ingredient name (case insensitive)
   * @returns {Promise<Object>} Ingredient or null
   */
  async findByNameAndRestaurant(name, restaurantId) {
    return await this.model.findOne({
      name: { $regex: new RegExp(`^${name}$`, 'i') },
      restaurantId,
      isActive: true
    }).exec();
  }

  /**
   * Find multiple ingredients by IDs
   * @param {Array} ingredientIds - Array of ingredient IDs
   * @returns {Promise<Array>} Array of ingredients
   */
  async findByIds(ingredientIds) {
    return await this.model.find({
      _id: { $in: ingredientIds },
      isActive: true
    }).exec();
  }

  /**
   * Get low stock ingredients
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Array>} Array of low stock ingredients
   */
  async getLowStockIngredients(restaurantId) {
    return await this.model
      .find({
        restaurantId,
        isActive: true,
        $expr: { $lte: ['$stockQuantity', '$minStockLevel'] }
      })
      .sort({ stockQuantity: 1 })
      .exec();
  }

  /**
   * Update ingredient stock
   * @param {String} ingredientId - Ingredient ID
   * @param {Number} quantity - Quantity to add (positive) or remove (negative)
   * @returns {Promise<Object>} Updated ingredient
   */
  async updateStock(ingredientId, quantity) {
    const ingredient = await this.model.findById(ingredientId);
    if (!ingredient) {
      throw new Error('Ingredient not found');
    }

    const newQuantity = Math.max(0, ingredient.stockQuantity + quantity);
    
    return await this.model.findByIdAndUpdate(
      ingredientId,
      { 
        stockQuantity: newQuantity,
        isAvailable: newQuantity > 0
      },
      { new: true, runValidators: true }
    );
  }

  /**
   * Bulk update ingredient stocks
   * @param {Array} updates - Array of {ingredientId, quantity} objects
   * @returns {Promise<Array>} Updated ingredients
   */
  async bulkUpdateStock(updates) {
    const results = [];
    
    for (const update of updates) {
      try {
        const result = await this.updateStock(update.ingredientId, update.quantity);
        results.push(result);
      } catch (error) {
        results.push({ error: error.message, ingredientId: update.ingredientId });
      }
    }
    
    return results;
  }

  /**
   * Check ingredient availability for multiple ingredients
   * @param {Array} ingredientChecks - Array of {ingredientId, requiredQuantity}
   * @returns {Promise<Object>} Availability status
   */
  async checkAvailability(ingredientChecks) {
    const unavailable = [];
    const lowStock = [];
    
    for (const check of ingredientChecks) {
      const ingredient = await this.model.findById(check.ingredientId);
      
      if (!ingredient || !ingredient.isAvailable) {
        unavailable.push({
          ingredientId: check.ingredientId,
          name: ingredient?.name || 'Unknown',
          reason: 'Not available'
        });
        continue;
      }
      
      if (ingredient.stockQuantity < check.requiredQuantity) {
        if (ingredient.stockQuantity === 0) {
          unavailable.push({
            ingredientId: check.ingredientId,
            name: ingredient.name,
            reason: 'Out of stock'
          });
        } else {
          lowStock.push({
            ingredientId: check.ingredientId,
            name: ingredient.name,
            available: ingredient.stockQuantity,
            required: check.requiredQuantity
          });
        }
      }
    }
    
    return {
      canFulfill: unavailable.length === 0,
      unavailable,
      lowStock
    };
  }

  /**
   * Find ingredients by multiple IDs
   * @param {Array} ingredientIds - Array of ingredient IDs
   * @returns {Promise<Array>} Array of ingredients
   */
  async findByIds(ingredientIds) {
    return await this.model
      .find({ 
        _id: { $in: ingredientIds },
        isActive: true 
      })
      .exec();
  }

  /**
   * Get ingredient usage statistics
   * @param {String} restaurantId - Restaurant ID
   * @param {Object} dateRange - Date range for statistics
   * @returns {Promise<Array>} Usage statistics
   */
  async getUsageStatistics(restaurantId, dateRange = {}) {
    const matchStage = {
      'items.customIngredients.ingredient': { $exists: true },
      restaurantId: restaurantId
    };
    
    if (dateRange.startDate || dateRange.endDate) {
      matchStage.createdAt = {};
      if (dateRange.startDate) matchStage.createdAt.$gte = new Date(dateRange.startDate);
      if (dateRange.endDate) matchStage.createdAt.$lte = new Date(dateRange.endDate);
    }

    return await this.model.aggregate([
      {
        $lookup: {
          from: 'orders',
          localField: '_id',
          foreignField: 'items.customIngredients.ingredient',
          as: 'orders'
        }
      },
      {
        $match: matchStage
      },
      {
        $unwind: '$orders'
      },
      {
        $unwind: '$orders.items'
      },
      {
        $unwind: '$orders.items.customIngredients'
      },
      {
        $match: {
          '$orders.items.customIngredients.ingredient': '$_id'
        }
      },
      {
        $group: {
          _id: '$_id',
          name: { $first: '$name' },
          category: { $first: '$category' },
          totalUsed: { $sum: '$orders.items.customIngredients.quantity' },
          timesOrdered: { $sum: 1 }
        }
      },
      {
        $sort: { totalUsed: -1 }
      }
    ]);
  }
}

export default new IngredientRepository();
