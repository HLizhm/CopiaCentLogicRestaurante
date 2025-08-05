import BaseRepository from './BaseRepository.js';
import Order from '../models/Order.js';

/**
 * Repositorio de Órdenes
 * Maneja todas las operaciones de base de datos relacionadas con órdenes
 */
class OrderRepository extends BaseRepository {
  constructor() {
    super(Order);
  }

  /**
   * Busca órdenes por ID de restaurante
   * @param {String} restaurantId - ID del restaurante
   * @param {Object} filters - Filtros adicionales
   * @param {Object} options - Opciones de consulta
   * @returns {Promise<Array>} Array de órdenes
   */
  async findByRestaurant(restaurantId, filters = {}, options = {}) {
    const criteria = { restaurantId, ...filters };
    return await this.find(criteria, options, 'waiterId items.menuItem');
  }

  /**
   * Busca las órdenes de hoy para un restaurante
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Array>} Array de órdenes de hoy
   */
  async findTodayOrders(restaurantId) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return await this.model.find({
      restaurantId,
      createdAt: { $gte: today }
    }).populate('waiterId', 'name').populate('items.menuItem', 'name price');
  }

  /**
   * Busca órdenes recientes para un restaurante
   * @param {String} restaurantId - ID del restaurante
   * @param {Number} limit - Número de órdenes a retornar
   * @returns {Promise<Array>} Array de órdenes recientes
   */
  async findRecentOrders(restaurantId, limit = 10) {
    return await this.model.find({ restaurantId })
      .populate('waiterId', 'name')
      .populate('items.menuItem', 'name price')
      .sort({ createdAt: -1 })
      .limit(limit);
  }

  /**
   * Busca órdenes por mesero
   * @param {String} waiterId - ID del mesero
   * @param {Object} filters - Filtros adicionales
   * @returns {Promise<Array>} Array de órdenes
   */
  async findByWaiter(waiterId, filters = {}) {
    const criteria = { waiterId, ...filters };
    return await this.model.find(criteria)
      .populate('items.menuItem', 'name price')
      .sort({ createdAt: -1 });
  }

  /**
   * Busca órdenes por estado
   * @param {String} restaurantId - ID del restaurante
   * @param {String} status - Estado de la orden
   * @returns {Promise<Array>} Array de órdenes con el estado especificado
   */
  async findByStatus(restaurantId, status) {
    return await this.model.find({
      restaurantId,
      status
    })
    .populate('waiterId', 'name')
    .populate('items.menuItem', 'name price')
    .sort({ createdAt: -1 });
  }

  /**
   * Actualiza el estado de la orden
   * @param {String} orderId - ID de la orden
   * @param {String} status - Nuevo estado
   * @returns {Promise<Object|null>} Orden actualizada o null
   */
  async updateStatus(orderId, status) {
    return await this.model.findByIdAndUpdate(
      orderId,
      { status, updatedAt: new Date() },
      { new: true }
    ).populate('waiterId', 'name').populate('items.menuItem', 'name price');
  }

  /**
   * Calcula los ingresos diarios
   * @param {String} restaurantId - ID del restaurante
   * @param {Date} date - Fecha para calcular los ingresos
   * @returns {Promise<Number>} Ingresos totales del día
   */
  async calculateDailyRevenue(restaurantId, date = new Date()) {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const result = await this.model.aggregate([
      {
        $match: {
          restaurantId,
          createdAt: { $gte: startOfDay, $lte: endOfDay },
          status: { $in: ['completado', 'pagado'] }
        }
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$total' }
        }
      }
    ]);

    return result.length > 0 ? result[0].totalRevenue : 0;
  }

  /**
   * Obtiene estadísticas de órdenes para un rango de fechas
   * @param {String} restaurantId - ID del restaurante
   * @param {Date} startDate - Fecha de inicio
   * @param {Date} endDate - Fecha de fin
   * @returns {Promise<Object>} Estadísticas de órdenes
   */
  async getOrderStatistics(restaurantId, startDate, endDate) {
    return await this.model.aggregate([
      {
        $match: {
          restaurantId,
          createdAt: { $gte: startDate, $lte: endDate }
        }
      },
      {
        $group: {
          _id: null,
          totalOrders: { $sum: 1 },
          totalRevenue: { $sum: '$total' },
          averageOrderValue: { $avg: '$total' },
          completedOrders: {
            $sum: { $cond: [{ $eq: ['$status', 'completado'] }, 1, 0] }
          }
        }
      }
    ]);
  }

  /**
   * Busca órdenes pendientes para cocina
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Array>} Array de órdenes pendientes
   */
  async findPendingForKitchen(restaurantId) {
    return await this.model.find({
      restaurantId,
      status: { $in: ['pendiente', 'confirmado'] }
    })
    .populate('waiterId', 'name')
    .populate('items.menuItem', 'name')
    .sort({ createdAt: 1 });
  }

  /**
   * Busca órdenes por número de mesa
   * @param {String} restaurantId - ID del restaurante
   * @param {Number} tableNumber - Número de mesa
   * @param {String} status - Estado de la orden (opcional)
   * @returns {Promise<Array>} Array de órdenes para la mesa
   */
  async findByTable(restaurantId, tableNumber, status = null) {
    const criteria = { restaurantId, tableNumber };
    if (status) {
      criteria.status = status;
    }
    
    return await this.model.find(criteria)
      .populate('waiterId', 'name')
      .populate('items.menuItem', 'name price')
      .sort({ createdAt: -1 });
  }
}

export default new OrderRepository();
