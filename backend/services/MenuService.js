import BaseService from './BaseService.js';
import MenuItemRepository from '../repositories/MenuItemRepository.js';

/**
 * Servicio de Menú
 * Maneja la lógica de negocio relacionada con el menú y elementos del menú
 */
class MenuService extends BaseService {
  constructor() {
    super(MenuItemRepository);
  }

  /**
   * Obtener elementos del menú para un restaurante
   * @param {String} restaurantId - ID del restaurante
   * @param {Object} filters - Filtros opcionales
   * @returns {Promise<Array>} Array de elementos del menú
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
   * Agregar nuevo elemento al menú
   * @param {String} restaurantId - ID del restaurante
   * @param {Object} itemData - Datos del elemento del menú
   * @returns {Promise<Object>} Elemento del menú creado
   */
  async addMenuItem(restaurantId, itemData) {
    try {
      const requiredFields = ['name', 'basePrice', 'category'];
      for (const field of requiredFields) {
        if (!itemData[field]) {
          throw this.createError(`El campo ${field} es obligatorio`, 400, 'ValidationError');
        }
      }

      this._validateCategory(itemData.category);

      const existingItem = await this.repository.findOne({ 
        restaurantId, 
        name: itemData.name 
      });
      
      if (existingItem) {
        throw this.createError('Ya existe un elemento del menú con este nombre', 400, 'DuplicateError');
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
   * Actualizar elemento del menú
   * @param {String} restaurantId - ID del restaurante
   * @param {String} itemId - ID del elemento del menú
   * @param {Object} updateData - Datos de actualización
   * @returns {Promise<Object>} Elemento del menú actualizado
   */
  async updateMenuItem(restaurantId, itemId, updateData) {
    try {
      const existingItem = await this.repository.findById(itemId);
      if (!existingItem) {
        throw this.createError('Elemento del menú no encontrado', 404, 'NotFoundError');
      }

      if (existingItem.restaurantId.toString() !== restaurantId) {
        throw this.createError('El elemento del menú no pertenece a este restaurante', 403, 'AuthorizationError');
      }

      if (updateData.category) {
        this._validateCategory(updateData.category);
      }

      if (updateData.name && updateData.name !== existingItem.name) {
        const duplicateItem = await this.repository.findOne({ 
          restaurantId, 
          name: updateData.name,
          _id: { $ne: itemId }
        });
        
        if (duplicateItem) {
          throw this.createError('Ya existe un elemento del menú con este nombre', 400, 'DuplicateError');
        }
      }

      const updatedItem = await this.repository.findByIdAndUpdate(itemId, updateData);
      return updatedItem;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Eliminar elemento del menú
   * @param {String} restaurantId - ID del restaurante
   * @param {String} itemId - ID del elemento del menú
   * @returns {Promise<Object>} Mensaje de éxito
   */
  async deleteMenuItem(restaurantId, itemId) {
    try {
      const existingItem = await this.repository.findById(itemId);
      if (!existingItem) {
        throw this.createError('Elemento del menú no encontrado', 404, 'NotFoundError');
      }

      if (existingItem.restaurantId.toString() !== restaurantId) {
        throw this.createError('El elemento del menú no pertenece a este restaurante', 403, 'AuthorizationError');
      }

      await this.repository.findByIdAndDelete(itemId);
      return { message: 'Elemento del menú eliminado exitosamente' };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Alternar disponibilidad del elemento del menú
   * @param {String} restaurantId - ID del restaurante
   * @param {String} itemId - ID del elemento del menú
   * @returns {Promise<Object>} Elemento del menú actualizado
   */
  async toggleAvailability(restaurantId, itemId) {
    try {
      const existingItem = await this.repository.findById(itemId);
      if (!existingItem) {
        throw this.createError('Elemento del menú no encontrado', 404, 'NotFoundError');
      }

      if (existingItem.restaurantId.toString() !== restaurantId) {
        throw this.createError('El elemento del menú no pertenece a este restaurante', 403, 'AuthorizationError');
      }

      const updatedItem = await this.repository.updateAvailability(itemId, !existingItem.isAvailable);
      return updatedItem;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Obtener elementos del menú por categoría
   * @param {String} restaurantId - ID del restaurante
   * @param {String} category - Nombre de la categoría
   * @returns {Promise<Array>} Array de elementos del menú
   */
  async getMenuItemsByCategory(restaurantId, category) {
    try {
      this._validateCategory(category);
      return await this.repository.findByRestaurant(restaurantId, { category });
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Obtener solo elementos del menú disponibles
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Array>} Array de elementos del menú disponibles
   */
  async getAvailableMenuItems(restaurantId) {
    try {
      return await this.repository.findByRestaurant(restaurantId, { isAvailable: true });
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Buscar elementos del menú
   * @param {String} restaurantId - ID del restaurante
   * @param {String} searchTerm - Término de búsqueda
   * @returns {Promise<Array>} Array de elementos del menú coincidentes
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
   * Obtener elemento del menú por ID
   * @param {String} itemId - ID del elemento del menú
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Object>} Elemento del menú
   */
  async getMenuItemById(itemId, restaurantId) {
    try {
      const menuItem = await this.repository.findById(itemId);
      if (!menuItem) {
        throw this.createError('Elemento del menú no encontrado', 404, 'NotFoundError');
      }

      if (menuItem.restaurantId.toString() !== restaurantId) {
        throw this.createError('Acceso denegado', 403, 'ForbiddenError');
      }

      return menuItem;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Crear elemento del menú
   * @param {Object} itemData - Datos del elemento del menú (incluyendo restaurantId)
   * @returns {Promise<Object>} Elemento del menú creado
   */
  async createMenuItem(itemData) {
    try {
      const requiredFields = ['name', 'basePrice', 'category', 'restaurantId'];
      for (const field of requiredFields) {
        if (!itemData[field]) {
          throw this.createError(`El campo ${field} es obligatorio`, 400, 'ValidationError');
        }
      }

      this._validateCategory(itemData.category);

      const existingItem = await this.repository.findOne({ 
        restaurantId: itemData.restaurantId, 
        name: itemData.name 
      });
      
      if (existingItem) {
        throw this.createError('Ya existe un elemento del menú con este nombre', 400, 'DuplicateError');
      }

      return await this.repository.create(itemData);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Actualizar disponibilidad del elemento del menú
   * @param {String} itemId - ID del elemento del menú
   * @param {Boolean} available - Estado de disponibilidad
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Object>} Elemento del menú actualizado
   */
  async updateAvailability(itemId, available, restaurantId) {
    try {
      const existingItem = await this.repository.findById(itemId);
      if (!existingItem) {
        throw this.createError('Elemento del menú no encontrado', 404, 'NotFoundError');
      }

      if (existingItem.restaurantId.toString() !== restaurantId) {
        throw this.createError('El elemento del menú no pertenece a este restaurante', 403, 'AuthorizationError');
      }

      return await this.repository.updateAvailability(itemId, available);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Obtener categorías del menú para el restaurante
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Array>} Array de categorías únicas
   */
  async getCategories(restaurantId) {
    try {
      return await this.repository.getCategories(restaurantId);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Validar categoría del menú
   * @private
   * @param {String} category - Categoría a validar
   * @throws {Error} Si la categoría no es válida
   */
  _validateCategory(category) {
    const validCategories = ['entrada', 'principal', 'postre', 'bebida', 'especial'];
    if (!validCategories.includes(category)) {
      throw this.createError(
        `Categoría inválida. Debe ser una de: ${validCategories.join(', ')}`, 
        400, 
        'ValidationError'
      );
    }
  }
}

export default new MenuService();
