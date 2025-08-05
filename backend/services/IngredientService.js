import BaseService from './BaseService.js';
import IngredientRepository from '../repositories/IngredientRepository.js';

/**
 * Servicio de Ingredientes
 * Maneja la lógica de negocio relacionada con ingredientes
 */
class IngredientService extends BaseService {
  constructor() {
    super(IngredientRepository);
  }

  /**
   * Obtener ingredientes de un restaurante
   * @param {String} restaurantId - ID del restaurante
   * @param {Object} filters - Filtros de búsqueda
   * @param {String} userRole - Rol del usuario
   * @returns {Promise<Object>} Ingredientes paginados
   */
  async getIngredients(restaurantId, filters = {}, userRole = null) {
    try {
      const { category, isAvailable, isLowStock, search, page = 1, limit = 50 } = filters;
      
      const criteria = {};
      if (category) {
        this._validateCategory(category);
        criteria.category = category;
      }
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
   * Crear nuevo ingrediente (solo gerente y owner)
   * @param {Object} ingredientData - Datos del ingrediente
   * @param {String} userRole - Rol del usuario
   * @returns {Promise<Object>} Ingrediente creado
   */
  async createIngredient(ingredientData, userRole) {
    try {
      this._validateUserRole(userRole, ['gerente', 'owner']);

      const { name, category, basePrice, unit, restaurantId } = ingredientData;

      if (!name || !category || !basePrice || !unit) {
        throw this.createError('El nombre, categoría, precio base y unidad son obligatorios', 400, 'ValidationError');
      }

      this._validateCategory(category);
      this._validateUnit(unit);

      const existingIngredient = await this.repository.findOne({
        restaurantId,
        name: { $regex: new RegExp(`^${name}$`, 'i') },
        isActive: true
      });

      if (existingIngredient) {
        throw this.createError('Ya existe un ingrediente con este nombre', 409, 'ConflictError');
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
   * Actualizar ingrediente (gerente/owner con acceso completo, personal con restricciones)
   * @param {String} restaurantId - ID del restaurante
   * @param {String} ingredientId - ID del ingrediente
   * @param {Object} updateData - Datos de actualización
   * @param {String} userRole - Rol del usuario
   * @returns {Promise<Object>} Ingrediente actualizado
   */
  async updateIngredient(restaurantId, ingredientId, updateData, userRole) {
    try {
      const ingredient = await this.repository.findById(ingredientId);
      if (!ingredient) {
        throw this.createError('Ingrediente no encontrado', 404, 'NotFoundError');
      }

      if (ingredient.restaurantId.toString() !== restaurantId) {
        throw this.createError('El ingrediente no pertenece a este restaurante', 403, 'AuthorizationError');
      }

      if (['mesero', 'cajero'].includes(userRole)) {
        const allowedUpdates = ['stockQuantity', 'isAvailable'];
        const restrictedUpdates = Object.keys(updateData).filter(key => !allowedUpdates.includes(key));
        
        if (restrictedUpdates.length > 0) {
          throw this.createError(`No autorizado para actualizar: ${restrictedUpdates.join(', ')}`, 403, 'AuthorizationError');
        }
      }

      if (updateData.category) {
        this._validateCategory(updateData.category);
      }

      if (updateData.unit) {
        this._validateUnit(updateData.unit);
      }

      if (updateData.name && updateData.name !== ingredient.name) {
        const existingIngredient = await this.repository.findOne({
          restaurantId,
          name: { $regex: new RegExp(`^${updateData.name}$`, 'i') },
          isActive: true,
          _id: { $ne: ingredientId }
        });

        if (existingIngredient) {
          throw this.createError('Ya existe un ingrediente con este nombre', 409, 'ConflictError');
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
   * Actualizar inventario de ingrediente
   * @param {String} restaurantId - ID del restaurante
   * @param {String} ingredientId - ID del ingrediente
   * @param {Number} quantity - Cantidad a agregar/remover
   * @param {String} userRole - Rol del usuario
   * @param {String} reason - Razón del cambio de inventario
   * @returns {Promise<Object>} Ingrediente actualizado
   */
  async updateStock(restaurantId, ingredientId, quantity, userRole, reason = '') {
    try {
      if (!['gerente', 'owner', 'mesero'].includes(userRole)) {
        throw this.createError('No autorizado para actualizar inventario', 403, 'AuthorizationError');
      }

      const ingredient = await this.repository.findById(ingredientId);
      if (!ingredient) {
        throw this.createError('Ingrediente no encontrado', 404, 'NotFoundError');
      }

      if (ingredient.restaurantId.toString() !== restaurantId) {
        throw this.createError('El ingrediente no pertenece a este restaurante', 403, 'AuthorizationError');
      }

      const updatedIngredient = await this.repository.updateStock(ingredientId, quantity);

      return updatedIngredient;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Obtener ingredientes por categoría
   * @param {String} restaurantId - ID del restaurante
   * @param {String} category - Nombre de la categoría
   * @param {String} userRole - Rol del usuario
   * @returns {Promise<Array>} Ingredientes de la categoría
   */
  async getIngredientsByCategory(restaurantId, category, userRole = null) {
    try {
      this._validateCategory(category);
      const ingredients = await this.repository.findByCategory(restaurantId, category);
      return this.filterIngredientsByRole(ingredients, userRole);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Obtener ingredientes con inventario bajo
   * @param {String} restaurantId - ID del restaurante
   * @param {String} userRole - Rol del usuario
   * @returns {Promise<Array>} Ingredientes con inventario bajo
   */
  async getLowStockIngredients(restaurantId, userRole) {
    try {
      if (!['gerente', 'owner', 'mesero'].includes(userRole)) {
        throw this.createError('No autorizado para ver información de inventario', 403, 'AuthorizationError');
      }

      const ingredients = await this.repository.getLowStockIngredients(restaurantId);
      return this.filterIngredientsByRole(ingredients, userRole);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Verificar disponibilidad para elementos de pedido
   * @param {String} restaurantId - ID del restaurante
   * @param {Array} ingredientChecks - Array de requerimientos de ingredientes
   * @returns {Promise<Object>} Estado de disponibilidad
   */
  async checkOrderAvailability(restaurantId, ingredientChecks) {
    try {
      return await this.repository.checkAvailability(ingredientChecks);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Procesar uso de ingredientes para pedido
   * @param {String} restaurantId - ID del restaurante
   * @param {Array} ingredientUsage - Array de uso de ingredientes
   * @returns {Promise<Array>} Ingredientes actualizados
   */
  async processIngredientUsage(restaurantId, ingredientUsage) {
    try {
      const updates = ingredientUsage.map(usage => ({
        ingredientId: usage.ingredientId,
        quantity: -Math.abs(usage.quantity)
      }));

      return await this.repository.bulkUpdateStock(updates);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Filtrar datos de ingredientes según el rol del usuario
   * @param {Array} ingredients - Array de ingredientes
   * @param {String} userRole - Rol del usuario
   * @returns {Array} Ingredientes filtrados
   */
  filterIngredientsByRole(ingredients, userRole) {
    if (!userRole || ['gerente', 'owner'].includes(userRole)) {
      return ingredients;
    }

    return ingredients.map(ingredient => {
      const filtered = ingredient.toObject();
      
      if (userRole === 'cajero') {
        delete filtered.stockQuantity;
        delete filtered.minStockLevel;
        delete filtered.maxStockLevel;
        delete filtered.supplier;
      }
      
      return filtered;
    });
  }

  /**
   * Obtener estadísticas de uso de ingredientes (solo gerente y owner)
   * @param {String} restaurantId - ID del restaurante
   * @param {Object} dateRange - Rango de fechas para estadísticas
   * @param {String} userRole - Rol del usuario
   * @returns {Promise<Array>} Estadísticas de uso
   */
  async getUsageStatistics(restaurantId, dateRange, userRole) {
    try {
      this._validateUserRole(userRole, ['gerente', 'owner']);

      return await this.repository.getUsageStatistics(restaurantId, dateRange);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Validar categoría de ingrediente
   * @private
   * @param {String} category - Categoría a validar
   * @throws {Error} Si la categoría no es válida
   */
  _validateCategory(category) {
    const validCategories = [
      'proteina', 'verdura', 'fruta', 'grano', 'lacteo', 'especia', 'salsa', 
      'aceite', 'frutos_secos', 'mariscos', 'carne', 'hierba', 'bebida', 'guarnicion'
    ];
    
    if (!validCategories.includes(category)) {
      throw this.createError(
        `Categoría inválida. Debe ser una de: ${validCategories.join(', ')}`, 
        400, 
        'ValidationError'
      );
    }
  }

  /**
   * Validar unidad de medida
   * @private
   * @param {String} unit - Unidad a validar
   * @throws {Error} Si la unidad no es válida
   */
  _validateUnit(unit) {
    const validUnits = ['gramo', 'kg', 'pieza', 'ml', 'litro', 'taza', 'cucharada', 'cucharadita', 'rebanada'];
    
    if (!validUnits.includes(unit)) {
      throw this.createError(
        `Unidad inválida. Debe ser una de: ${validUnits.join(', ')}`, 
        400, 
        'ValidationError'
      );
    }
  }

  /**
   * Validar rol de usuario
   * @private
   * @param {String} userRole - Rol del usuario
   * @param {Array} allowedRoles - Roles permitidos
   * @throws {Error} Si el rol no está autorizado
   */
  _validateUserRole(userRole, allowedRoles) {
    if (!allowedRoles.includes(userRole)) {
      throw this.createError(
        `No autorizado. Solo los roles ${allowedRoles.join(', ')} pueden realizar esta acción`, 
        403, 
        'AuthorizationError'
      );
    }
  }
}

export default new IngredientService();
