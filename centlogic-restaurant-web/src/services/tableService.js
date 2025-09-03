import api from './api.js';

class TableService {
  constructor() {
    this.baseURL = '/tables';
  }

  // Manejar errores
  handleError(error) {
    if (error.response) {
      throw {
        message: error.response.data?.message || 'Error del servidor',
        status: error.response.status,
        errors: error.response.data?.errors || []
      };
    }
    throw {
      message: error.message || 'Error de conexión',
      status: 'network_error'
    };
  }

  /**
   * Obtener todas las mesas del restaurante
   * @param {Object} filters - Filtros para la búsqueda
   * @returns {Promise<Array>} Lista de mesas
   */
  async getTables(filters = {}) {
    try {
      const params = new URLSearchParams();
      
      if (filters.status) {
        params.append('status', filters.status);
      }
      
      if (filters.capacity) {
        params.append('capacity', filters.capacity);
      }

      const queryString = params.toString();
      const url = queryString ? `${this.baseURL}?${queryString}` : this.baseURL;
      
      const response = await api.get(url);
      return response.data.data.tables;
    } catch (error) {
      console.error('Error obteniendo mesas:', error);
      throw this.handleError(error);
    }
  }

  /**
   * Obtener una mesa específica por ID
   * @param {string} tableId - ID de la mesa
   * @returns {Promise<Object>} Datos de la mesa
   */
  async getTableById(tableId) {
    try {
      const response = await api.get(`${this.baseURL}/${tableId}`);
      return response.data.data.table;
    } catch (error) {
      console.error('Error obteniendo mesa:', error);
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
      const response = await api.post(this.baseURL, tableData);
      return response.data.data.table;
    } catch (error) {
      console.error('Error creando mesa:', error);
      throw this.handleError(error);
    }
  }

  /**
   * Actualizar una mesa existente
   * @param {string} tableId - ID de la mesa
   * @param {Object} tableData - Datos actualizados
   * @returns {Promise<Object>} Mesa actualizada
   */
  async updateTable(tableId, tableData) {
    try {
      const response = await api.put(`${this.baseURL}/${tableId}`, tableData);
      return response.data.data.table;
    } catch (error) {
      console.error('Error actualizando mesa:', error);
      throw this.handleError(error);
    }
  }

  /**
   * Eliminar una mesa
   * @param {string} tableId - ID de la mesa
   * @returns {Promise<void>}
   */
  async deleteTable(tableId) {
    try {
      await api.delete(`${this.baseURL}/${tableId}`);
    } catch (error) {
      console.error('Error eliminando mesa:', error);
      throw this.handleError(error);
    }
  }

  /**
   * Actualizar el estado de una mesa
   * @param {string} tableId - ID de la mesa
   * @param {string} status - Nuevo estado
   * @param {Object} additionalData - Datos adicionales
   * @returns {Promise<Object>} Mesa actualizada
   */
  async updateTableStatus(tableId, status, additionalData = {}) {
    try {
      const response = await api.patch(`${this.baseURL}/${tableId}/status`, {
        status,
        ...additionalData
      });
      return response.data.data.table;
    } catch (error) {
      console.error('Error actualizando estado de mesa:', error);
      throw this.handleError(error);
    }
  }

  /**
   * Obtener mesas disponibles
   * @param {number} capacity - Capacidad mínima
   * @returns {Promise<Array>} Lista de mesas disponibles
   */
  async getAvailableTables(capacity = null) {
    const filters = { status: 'disponible' };
    if (capacity) {
      filters.capacity = capacity;
    }
    
    return this.getTables(filters);
  }

  /**
   * Obtener mesas ocupadas
   * @returns {Promise<Array>} Lista de mesas ocupadas
   */
  async getOccupiedTables() {
    return this.getTables({ status: 'ocupada' });
  }

  /**
   * Obtener mesas reservadas
   * @returns {Promise<Array>} Lista de mesas reservadas
   */
  async getReservedTables() {
    return this.getTables({ status: 'reservada' });
  }

  /**
   * Obtener mesas en mantenimiento
   * @returns {Promise<Array>} Lista de mesas en mantenimiento
   */
  async getMaintenanceTables() {
    return this.getTables({ status: 'mantenimiento' });
  }

  /**
   * Establecer mesa como ocupada
   * @param {string} tableId - ID de la mesa
   * @param {string} orderId - ID de la orden
   * @returns {Promise<Object>} Mesa actualizada
   */
  async setTableOccupied(tableId, orderId) {
    return this.updateTableStatus(tableId, 'ocupada', { currentOrder: orderId });
  }

  /**
   * Establecer mesa como disponible
   * @param {string} tableId - ID de la mesa
   * @returns {Promise<Object>} Mesa actualizada
   */
  async setTableAvailable(tableId) {
    return this.updateTableStatus(tableId, 'disponible');
  }

  /**
   * Crear reserva para mesa
   * @param {string} tableId - ID de la mesa
   * @param {Date} reservationTime - Hora de reserva
   * @param {Object} customerInfo - Información del cliente
   * @returns {Promise<Object>} Mesa actualizada
   */
  async createReservation(tableId, reservationTime, customerInfo) {
    return this.updateTableStatus(tableId, 'reservada', {
      reservationTime,
      reservationCustomer: customerInfo
    });
  }

  /**
   * Establecer mesa en mantenimiento
   * @param {string} tableId - ID de la mesa
   * @returns {Promise<Object>} Mesa actualizada
   */
  async setTableMaintenance(tableId) {
    return this.updateTableStatus(tableId, 'mantenimiento');
  }
}

export default new TableService();
