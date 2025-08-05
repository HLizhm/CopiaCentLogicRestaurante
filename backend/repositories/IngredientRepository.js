import BaseRepository from './BaseRepository.js';
import Ingredient from '../models/Ingredient.js';

/**
 * Repositorio de Ingredientes
 * Maneja operaciones específicas de base de datos para ingredientes
 */
class IngredientRepository extends BaseRepository {
  constructor() {
    super(Ingredient);
  }

  /**
   * Busca ingredientes por restaurante con filtros opcionales
   * @param {String} restaurantId - ID del restaurante
   * @param {Object} filters - Opciones de filtro
   * @param {Object} options - Opciones de consulta
   * @returns {Promise<Array>} Array de ingredientes
   */
  async findByRestaurant(restaurantId, filters = {}, options = {}) {
    let query = { restaurantId, isActive: true };
    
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
   * Busca ingredientes por categoría
   * @param {String} restaurantId - ID del restaurante
   * @param {String} category - Categoría del ingrediente
   * @returns {Promise<Array>} Array de ingredientes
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
   * Busca ingrediente por nombre y restaurante
   * @param {String} name - Nombre del ingrediente (insensible a mayúsculas)
   * @returns {Promise<Object>} Ingrediente o null
   */
  async findByNameAndRestaurant(name, restaurantId) {
    return await this.model.findOne({
      name: { $regex: new RegExp(`^${name}$`, 'i') },
      restaurantId,
      isActive: true
    }).exec();
  }

  /**
   * Busca múltiples ingredientes por IDs
   * @param {Array} ingredientIds - Array de IDs de ingredientes
   * @returns {Promise<Array>} Array de ingredientes
   */
  async findByIds(ingredientIds) {
    return await this.model.find({
      _id: { $in: ingredientIds },
      isActive: true
    }).exec();
  }

  /**
   * Obtiene ingredientes con stock bajo
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Array>} Array de ingredientes con stock bajo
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
   * Actualiza el stock del ingrediente
   * @param {String} ingredientId - ID del ingrediente
   * @param {Number} quantity - Cantidad a agregar (positivo) o remover (negativo)
   * @returns {Promise<Object>} Ingrediente actualizado
   */
  async updateStock(ingredientId, quantity) {
    const ingredient = await this.model.findById(ingredientId);
    if (!ingredient) {
      throw new Error('Ingrediente no encontrado');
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
   * Actualización masiva de stock de ingredientes
   * @param {Array} updates - Array de objetos {ingredientId, quantity}
   * @returns {Promise<Array>} Ingredientes actualizados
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
   * Verifica la disponibilidad de ingredientes para múltiples ingredientes
   * @param {Array} ingredientChecks - Array de {ingredientId, requiredQuantity}
   * @returns {Promise<Object>} Estado de disponibilidad
   */
  async checkAvailability(ingredientChecks) {
    const unavailable = [];
    const lowStock = [];
    
    for (const check of ingredientChecks) {
      const ingredient = await this.model.findById(check.ingredientId);
      
      if (!ingredient || !ingredient.isAvailable) {
        unavailable.push({
          ingredientId: check.ingredientId,
          name: ingredient?.name || 'Desconocido',
          reason: 'No disponible'
        });
        continue;
      }
      
      if (ingredient.stockQuantity < check.requiredQuantity) {
        if (ingredient.stockQuantity === 0) {
          unavailable.push({
            ingredientId: check.ingredientId,
            name: ingredient.name,
            reason: 'Agotado'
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
   * Obtiene estadísticas de uso de ingredientes
   * @param {String} restaurantId - ID del restaurante
   * @param {Object} dateRange - Rango de fechas para estadísticas
   * @returns {Promise<Array>} Estadísticas de uso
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
