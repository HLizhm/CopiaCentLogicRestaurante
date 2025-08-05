import BaseRepository from './BaseRepository.js';
import Payment from '../models/Payment.js';

/**
 * Repositorio de Pagos
 * Maneja todas las operaciones de base de datos relacionadas con pagos
 */
class PaymentRepository extends BaseRepository {
  constructor() {
    super(Payment);
  }

  /**
   * Busca pagos por restaurante con rango de fechas
   * @param {String} restaurantId - ID del restaurante
   * @param {Date} startDate - Fecha de inicio
   * @param {Date} endDate - Fecha de fin
   * @returns {Promise<Array>} Array de pagos
   */
  async findByDateRange(restaurantId, startDate, endDate) {
    return await this.model.find({
      restaurantId,
      createdAt: { $gte: startDate, $lte: endDate }
    }).populate('orderId processedBy', 'tableNumber total name');
  }

  /**
   * Busca pagos por orden
   * @param {String} orderId - ID de la orden
   * @returns {Promise<Array>} Array de pagos para la orden
   */
  async findByOrder(orderId) {
    return await this.model.find({ orderId });
  }

  /**
   * Calcula los ingresos totales para un período
   * @param {String} restaurantId - ID del restaurante
   * @param {Date} startDate - Fecha de inicio
   * @param {Date} endDate - Fecha de fin
   * @returns {Promise<Number>} Ingresos totales
   */
  async calculateRevenue(restaurantId, startDate, endDate) {
    const result = await this.model.aggregate([
      {
        $match: {
          restaurantId: this.toObjectId(restaurantId),
          status: 'completado',
          createdAt: { $gte: startDate, $lte: endDate }
        }
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$amount' },
          totalRefunded: { $sum: '$totalRefunded' }
        }
      }
    ]);

    const data = result[0] || { totalRevenue: 0, totalRefunded: 0 };
    return data.totalRevenue - data.totalRefunded;
  }

  /**
   * Obtiene estadísticas de pagos
   * @param {String} restaurantId - ID del restaurante
   * @param {Date} startDate - Fecha de inicio
   * @param {Date} endDate - Fecha de fin
   * @returns {Promise<Object>} Estadísticas de pagos
   */
  async getPaymentStatistics(restaurantId, startDate, endDate) {
    return await this.model.aggregate([
      {
        $match: {
          restaurantId: this.toObjectId(restaurantId),
          createdAt: { $gte: startDate, $lte: endDate }
        }
      },
      {
        $group: {
          _id: '$paymentMethod',
          count: { $sum: 1 },
          totalAmount: { $sum: '$amount' },
          totalRefunded: { $sum: '$totalRefunded' }
        }
      }
    ]);
  }
}

export default new PaymentRepository();
