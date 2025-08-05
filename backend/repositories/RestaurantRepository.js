import BaseRepository from './BaseRepository.js';
import Restaurant from '../models/Restaurant.js';

/**
 * Repositorio de Restaurantes
 * Maneja todas las operaciones de base de datos relacionadas con restaurantes
 */
class RestaurantRepository extends BaseRepository {
  constructor() {
    super(Restaurant);
  }

  /**
   * Busca restaurante con mesas pobladas
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Object|null>} Restaurante con mesas o null
   */
  async findWithTables(restaurantId) {
    return await this.model.findById(restaurantId);
  }

  /**
   * Actualiza el estado de una mesa
   * @param {String} restaurantId - ID del restaurante
   * @param {String} tableId - ID de la mesa
   * @param {String} status - Nuevo estado (disponible, ocupada, reservada)
   * @returns {Promise<Object|null>} Restaurante actualizado o null
   */
  async updateTableStatus(restaurantId, tableId, status) {
    return await this.model.findOneAndUpdate(
      { _id: restaurantId, 'tables._id': tableId },
      { $set: { 'tables.$.status': status } },
      { new: true }
    );
  }

  /**
   * Asigna mesero a una mesa
   * @param {String} restaurantId - ID del restaurante
   * @param {String} tableId - ID de la mesa
   * @param {String} waiterId - ID del mesero
   * @returns {Promise<Object|null>} Restaurante actualizado o null
   */
  async assignWaiterToTable(restaurantId, tableId, waiterId) {
    return await this.model.findOneAndUpdate(
      { _id: restaurantId, 'tables._id': tableId },
      { $set: { 'tables.$.assignedWaiter': waiterId } },
      { new: true }
    );
  }

  /**
   * Obtiene mesas disponibles
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Array>} Array de mesas disponibles
   */
  async getAvailableTables(restaurantId) {
    const restaurant = await this.model.findById(restaurantId);
    if (!restaurant) return [];
    
    return restaurant.tables.filter(table => table.status === 'disponible');
  }

  /**
   * Obtiene el conteo de mesas ocupadas
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Number>} Número de mesas ocupadas
   */
  async getOccupiedTablesCount(restaurantId) {
    const restaurant = await this.model.findById(restaurantId);
    if (!restaurant) return 0;
    
    return restaurant.tables.filter(table => table.status === 'ocupada').length;
  }

  /**
   * Obtiene mesa por número
   * @param {String} restaurantId - ID del restaurante
   * @param {Number} tableNumber - Número de mesa
   * @returns {Promise<Object|null>} Objeto mesa o null
   */
  async getTableByNumber(restaurantId, tableNumber) {
    const restaurant = await this.model.findById(restaurantId);
    if (!restaurant) return null;
    
    return restaurant.tables.find(table => table.number === tableNumber);
  }

  /**
   * Actualiza configuraciones del restaurante
   * @param {String} restaurantId - ID del restaurante
   * @param {Object} settings - Configuraciones a actualizar
   * @returns {Promise<Object|null>} Restaurante actualizado o null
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
