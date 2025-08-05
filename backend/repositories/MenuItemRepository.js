import BaseRepository from './BaseRepository.js';
import MenuItem from '../models/MenuItem.js';

/**
 * Repositorio de Elementos del Menú
 * Maneja todas las operaciones de base de datos relacionadas con elementos del menú
 */
class MenuItemRepository extends BaseRepository {
  constructor() {
    super(MenuItem);
  }

  /**
   * Busca elementos del menú por ID de restaurante
   * @param {String} restaurantId - ID del restaurante
   * @param {Object} filters - Filtros adicionales (categoría, disponible, etc.)
   * @returns {Promise<Array>} Array de elementos del menú
   */
  async findByRestaurant(restaurantId, filters = {}) {
    const criteria = { restaurantId, ...filters };
    return await this.model.find(criteria);
  }

  /**
   * Busca elementos del menú disponibles por ID de restaurante
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Array>} Array de elementos del menú disponibles
   */
  async findAvailableByRestaurant(restaurantId) {
    return await this.model.find({
      restaurantId,
      isAvailable: true
    });
  }

  /**
   * Busca elementos del menú por categoría
   * @param {String} restaurantId - ID del restaurante
   * @param {String} category - Categoría del elemento del menú
   * @returns {Promise<Array>} Array de elementos del menú en la categoría
   */
  async findByCategory(restaurantId, category) {
    return await this.model.find({
      restaurantId,
      category,
      isAvailable: true
    });
  }

  /**
   * Actualiza la disponibilidad del elemento del menú
   * @param {String} itemId - ID del elemento del menú
   * @param {Boolean} isAvailable - Estado de disponibilidad
   * @returns {Promise<Object|null>} Elemento del menú actualizado o null
   */
  async updateAvailability(itemId, isAvailable) {
    return await this.model.findByIdAndUpdate(
      itemId,
      { isAvailable },
      { new: true, runValidators: true }
    );
  }

  /**
   * Actualiza el precio del elemento del menú
   * @param {String} itemId - ID del elemento del menú
   * @param {Number} price - Nuevo precio
   * @returns {Promise<Object|null>} Elemento del menú actualizado o null
   */
  async updatePrice(itemId, price) {
    return await this.model.findByIdAndUpdate(
      itemId,
      { price },
      { new: true, runValidators: true }
    );
  }

  /**
   * Obtiene elementos del menú con stock bajo
   * @param {String} restaurantId - ID del restaurante
   * @param {Number} threshold - Umbral de stock (por defecto: 10)
   * @returns {Promise<Array>} Array de elementos del menú con stock bajo
   */
  async findLowStock(restaurantId, threshold = 10) {
    return await this.model.find({
      restaurantId,
      stock: { $lte: threshold },
      trackStock: true
    });
  }

  /**
   * Actualiza el stock del elemento del menú
   * @param {String} itemId - ID del elemento del menú
   * @param {Number} quantity - Cantidad a agregar/restar
   * @param {String} operation - 'add' o 'subtract'
   * @returns {Promise<Object|null>} Elemento del menú actualizado o null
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
   * Obtiene elementos del menú populares
   * @param {String} restaurantId - ID del restaurante
   * @param {Number} limit - Número de elementos a retornar
   * @returns {Promise<Array>} Array de elementos del menú populares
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
   * Busca elementos del menú por nombre
   * @param {String} restaurantId - ID del restaurante
   * @param {String} searchTerm - Término de búsqueda
   * @returns {Promise<Array>} Array de elementos del menú coincidentes
   */
  async searchByName(restaurantId, searchTerm) {
    return await this.model.find({
      restaurantId,
      name: { $regex: searchTerm, $options: 'i' },
      isAvailable: true
    });
  }

  /**
   * Obtiene categorías únicas para un restaurante
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Array>} Array de categorías únicas
   */
  async getCategories(restaurantId) {
    try {
      const categories = await this.model.distinct('category', { restaurantId });
      return categories.filter(category => category != null);
    } catch (error) {
      throw new Error(`Error al obtener categorías: ${error.message}`);
    }
  }
}

export default new MenuItemRepository();
