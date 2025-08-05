import BaseRepository from './BaseRepository.js';
import Table from '../models/Table.js';

/**
 * Repositorio de Mesas
 * Maneja todas las operaciones de base de datos relacionadas con mesas
 */
class TableRepository extends BaseRepository {
  constructor() {
    super(Table);
  }

  /**
   * Busca mesas por ID de restaurante
   * @param {string} restaurantId - ID del restaurante
   * @param {Object} filters - Filtros adicionales
   * @returns {Promise<Array>} Mesas
   */
  async findByRestaurant(restaurantId, filters = {}) {
    try {
      const query = { restaurantId, ...filters };
      return await this.model.find(query)
        .populate('currentOrder', 'orderNumber status items')
        .sort({ number: 1 });
    } catch (error) {
      throw new Error(`Error al obtener mesas: ${error.message}`);
    }
  }

  /**
   * Busca mesas disponibles para restaurante
   * @param {string} restaurantId - ID del restaurante
   * @param {number} capacity - Capacidad mínima necesaria
   * @returns {Promise<Array>} Mesas disponibles
   */
  async findAvailable(restaurantId, capacity = null) {
    try {
      return await this.model.findAvailable(restaurantId, capacity);
    } catch (error) {
      throw new Error(`Error al obtener mesas disponibles: ${error.message}`);
    }
  }

  /**
   * Obtiene resumen de mesas para restaurante
   * @param {string} restaurantId - ID del restaurante
   * @returns {Promise<Object>} Resumen de mesas
   */
  async getTableSummary(restaurantId) {
    try {
      const summary = await this.model.getTableSummary(restaurantId);
      return summary[0] || { total: 0, byStatus: [] };
    } catch (error) {
      throw new Error(`Error al obtener resumen de mesas: ${error.message}`);
    }
  }

  /**
   * Busca mesa por número y restaurante
   * @param {number} tableNumber - Número de mesa
   * @param {string} restaurantId - ID del restaurante
   * @returns {Promise<Object|null>} Mesa
   */
  async findByNumber(tableNumber, restaurantId) {
    try {
      return await this.model.findOne({ 
        number: tableNumber, 
        restaurantId 
      }).populate('currentOrder', 'orderNumber status items');
    } catch (error) {
      throw new Error(`Error al buscar mesa: ${error.message}`);
    }
  }

  /**
   * Actualiza el estado de la mesa
   * @param {string} tableId - ID de la mesa
   * @param {string} status - Nuevo estado
   * @param {Object} additionalData - Datos adicionales (orderId, reservationTime, etc.)
   * @returns {Promise<Object>} Mesa actualizada
   */
  async updateStatus(tableId, status, additionalData = {}) {
    try {
      const updateData = { status, ...additionalData };
      
      return await this.model.findByIdAndUpdate(
        tableId,
        updateData,
        { new: true, runValidators: true }
      ).populate('currentOrder', 'orderNumber status items');
    } catch (error) {
      throw new Error(`Error al actualizar estado de mesa: ${error.message}`);
    }
  }

  /**
   * Establece mesa como ocupada con orden
   * @param {string} tableId - ID de la mesa
   * @param {string} orderId - ID de la orden
   * @returns {Promise<Object>} Mesa actualizada
   */
  async setOccupied(tableId, orderId) {
    try {
      return await this.updateStatus(tableId, 'ocupada', { 
        currentOrder: orderId 
      });
    } catch (error) {
      throw new Error(`Error al establecer mesa como ocupada: ${error.message}`);
    }
  }

  /**
   * Establece mesa como disponible (limpia orden actual y reserva)
   * @param {string} tableId - ID de la mesa
   * @returns {Promise<Object>} Mesa actualizada
   */
  async setAvailable(tableId) {
    try {
      return await this.updateStatus(tableId, 'disponible', {
        currentOrder: null,
        reservationTime: null,
        reservationCustomer: {}
      });
    } catch (error) {
      throw new Error(`Error al establecer mesa como disponible: ${error.message}`);
    }
  }

  /**
   * Crea reserva para mesa
   * @param {string} tableId - ID de la mesa
   * @param {Date} reservationTime - Hora de reserva
   * @param {Object} customerInfo - Información del cliente
   * @returns {Promise<Object>} Mesa actualizada
   */
  async createReservation(tableId, reservationTime, customerInfo) {
    try {
      return await this.updateStatus(tableId, 'reservada', {
        reservationTime,
        reservationCustomer: customerInfo
      });
    } catch (error) {
      throw new Error(`Error al crear reserva: ${error.message}`);
    }
  }

  /**
   * Obtiene mesas con reservas expiradas
   * @param {string} restaurantId - ID del restaurante
   * @returns {Promise<Array>} Mesas con reservas expiradas
   */
  async getExpiredReservations(restaurantId) {
    try {
      return await this.model.find({
        restaurantId,
        status: 'reservada',
        reservationTime: { $lte: new Date() }
      });
    } catch (error) {
      throw new Error(`Error al obtener reservas expiradas: ${error.message}`);
    }
  }

  /**
   * Limpia reservas expiradas (establece como disponible)
   * @param {string} restaurantId - ID del restaurante
   * @returns {Promise<Object>} Resultado de la actualización
   */
  async cleanupExpiredReservations(restaurantId) {
    try {
      return await this.model.updateMany(
        {
          restaurantId,
          status: 'reservada',
          reservationTime: { $lte: new Date() }
        },
        {
          $set: {
            status: 'disponible',
            reservationTime: null,
            reservationCustomer: {}
          }
        }
      );
    } catch (error) {
      throw new Error(`Error al limpiar reservas expiradas: ${error.message}`);
    }
  }

  /**
   * Verifica si el número de mesa existe en el restaurante
   * @param {number} tableNumber - Número de mesa
   * @param {string} restaurantId - ID del restaurante
   * @param {string} excludeId - ID de mesa a excluir (para actualizaciones)
   * @returns {Promise<boolean>} True si existe
   */
  async numberExists(tableNumber, restaurantId, excludeId = null) {
    try {
      const query = { 
        number: tableNumber, 
        restaurantId 
      };
      
      if (excludeId) {
        query._id = { $ne: excludeId };
      }
      
      const existing = await this.model.findOne(query);
      return !!existing;
    } catch (error) {
      throw new Error(`Error al verificar número de mesa: ${error.message}`);
    }
  }
}

// Export singleton instance
export default new TableRepository();
