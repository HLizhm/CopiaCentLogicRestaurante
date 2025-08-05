import BaseService from './BaseService.js';
import TableRepository from '../repositories/TableRepository.js';

/**
 * Servicio de Mesas
 * Maneja la lógica de negocio relacionada con mesas
 */
class TableService extends BaseService {
  constructor() {
    super(TableRepository);
  }

  /**
   * Obtener todas las mesas de un restaurante
   * @param {String} restaurantId - ID del restaurante
   * @param {Object} filters - Filtros adicionales
   * @returns {Promise<Array>} Array de mesas
   */
  async getTablesByRestaurant(restaurantId, filters = {}) {
    try {
      return await this.repository.findByRestaurant(restaurantId, filters);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Obtener mesa por ID
   * @param {String} tableId - ID de la mesa
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Object>} Mesa
   */
  async getTableById(tableId, restaurantId) {
    try {
      const table = await this.repository.findById(tableId);
      if (!table) {
        throw this.createError('Mesa no encontrada', 404, 'NotFoundError');
      }
      
      if (table.restaurantId.toString() !== restaurantId) {
        throw this.createError('Acceso denegado', 403, 'ForbiddenError');
      }

      return table;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Crear una nueva mesa
   * @param {Object} tableData - Datos de la mesa
   * @returns {Promise<Object>} Mesa creada
   */
  async createTable(tableData) {
    try {
      if (tableData.status) {
        this._validateTableStatus(tableData.status);
      }

      if (tableData.location) {
        this._validateTableLocation(tableData.location);
      }

      const exists = await this.repository.numberExists(
        tableData.number, 
        tableData.restaurantId
      );
      
      if (exists) {
        throw this.createError('El número de mesa ya existe en este restaurante', 400, 'ValidationError');
      }

      return await this.repository.create(tableData);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Actualizar mesa
   * @param {String} tableId - ID de la mesa
   * @param {Object} updateData - Datos de actualización
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Object>} Mesa actualizada
   */
  async updateTable(tableId, updateData, restaurantId) {
    try {
      if (updateData.status) {
        this._validateTableStatus(updateData.status);
      }

      if (updateData.location) {
        this._validateTableLocation(updateData.location);
      }

      const table = await this.getTableById(tableId, restaurantId);
      
      if (updateData.number && updateData.number !== table.number) {
        const exists = await this.repository.numberExists(
          updateData.number, 
          restaurantId, 
          tableId
        );
        
        if (exists) {
          throw this.createError('El número de mesa ya existe en este restaurante', 400, 'ValidationError');
        }
      }

      return await this.repository.update(tableId, updateData);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Eliminar mesa
   * @param {String} tableId - ID de la mesa
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<void>}
   */
  async deleteTable(tableId, restaurantId) {
    try {
      const table = await this.getTableById(tableId, restaurantId);
      
      if (table.status === 'ocupada') {
        throw this.createError('No se puede eliminar una mesa ocupada', 400, 'ValidationError');
      }

      await this.repository.delete(tableId);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Actualizar estado de mesa
   * @param {String} tableId - ID de la mesa
   * @param {String} status - Nuevo estado
   * @param {Object} additionalData - Datos adicionales
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Object>} Mesa actualizada
   */
  async updateTableStatus(tableId, status, additionalData = {}, restaurantId) {
    try {
      this._validateTableStatus(status);
      
      const table = await this.getTableById(tableId, restaurantId);
      
      this.validateStatusTransition(table.status, status);
      
      return await this.repository.updateStatus(tableId, status, additionalData);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Obtener mesas disponibles
   * @param {String} restaurantId - ID del restaurante
   * @param {Number} capacity - Capacidad mínima
   * @returns {Promise<Array>} Mesas disponibles
   */
  async getAvailableTables(restaurantId, capacity = null) {
    try {
      return await this.repository.findAvailable(restaurantId, capacity);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Obtener resumen de mesas
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Object>} Resumen de mesas
   */
  async getTableSummary(restaurantId) {
    try {
      return await this.repository.getTableSummary(restaurantId);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Limpiar reservas expiradas
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Object>} Resultado de la limpieza
   */
  async cleanupExpiredReservations(restaurantId) {
    try {
      return await this.repository.cleanupExpiredReservations(restaurantId);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Validar transición de estado
   * @param {String} currentStatus - Estado actual
   * @param {String} newStatus - Nuevo estado
   * @throws {Error} Si la transición es inválida
   */
  validateStatusTransition(currentStatus, newStatus) {
    const validTransitions = {
      'disponible': ['ocupada', 'reservada', 'mantenimiento'],
      'ocupada': ['disponible'],
      'reservada': ['disponible', 'ocupada'],
      'mantenimiento': ['disponible']
    };

    if (!validTransitions[currentStatus]?.includes(newStatus)) {
      throw this.createError(
        `Transición de estado inválida de ${currentStatus} a ${newStatus}`, 
        400, 
        'ValidationError'
      );
    }
  }

  /**
   * Validar estado de mesa
   * @param {String} status - Estado a validar
   * @throws {ValidationError} Si el estado no es válido
   * @private
   */
  _validateTableStatus(status) {
    const validStatuses = ['disponible', 'ocupada', 'reservada', 'mantenimiento'];
    if (!validStatuses.includes(status)) {
      throw this.createError(
        `Estado de mesa inválido. Los estados válidos son: ${validStatuses.join(', ')}`,
        400,
        'ValidationError'
      );
    }
  }

  /**
   * Validar ubicación de mesa
   * @param {String} location - Ubicación a validar
   * @throws {ValidationError} Si la ubicación no es válida
   * @private
   */
  _validateTableLocation(location) {
    const validLocations = ['interior', 'exterior', 'privado'];
    if (!validLocations.includes(location)) {
      throw this.createError(
        `Ubicación de mesa inválida. Las ubicaciones válidas son: ${validLocations.join(', ')}`,
        400,
        'ValidationError'
      );
    }
  }
}

export default new TableService();
