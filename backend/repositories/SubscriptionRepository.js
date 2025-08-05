import BaseRepository from './BaseRepository.js';
import Subscription from '../models/Subscription.js';

/**
 * Repositorio de Suscripciones
 * Maneja operaciones específicas de base de datos para suscripciones
 */
class SubscriptionRepository extends BaseRepository {
  constructor() {
    super(Subscription);
  }

  /**
   * Obtiene todos los planes de suscripción activos
   * @returns {Promise<Array>} Array de suscripciones activas
   */
  async getActivePlans() {
    return await this.model
      .find({ isActive: true })
      .sort({ order: 1 })
      .exec();
  }

  /**
   * Obtiene suscripción por nombre
   * @param {String} name - Nombre de la suscripción (tier1, tier2, etc.)
   * @returns {Promise<Object>} Suscripción o null
   */
  async getByName(name) {
    return await this.model
      .findOne({ name, isActive: true })
      .exec();
  }

  /**
   * Obtiene planes populares
   * @returns {Promise<Array>} Array de suscripciones populares
   */
  async getPopularPlans() {
    return await this.model
      .find({ isActive: true, isPopular: true })
      .sort({ order: 1 })
      .exec();
  }

  /**
   * Obtiene suscripción con características
   * @param {String} subscriptionId - ID de la suscripción
   * @returns {Promise<Object>} Suscripción con detalles completos
   */
  async getWithFeatures(subscriptionId) {
    return await this.model
      .findById(subscriptionId)
      .select('+features')
      .exec();
  }

  /**
   * Actualiza los límites de la suscripción
   * @param {String} subscriptionId - ID de la suscripción
   * @param {Object} limits - Nuevos límites
   * @returns {Promise<Object>} Suscripción actualizada
   */
  async updateLimits(subscriptionId, limits) {
    return await this.model.findByIdAndUpdate(
      subscriptionId,
      { $set: { limits } },
      { new: true, runValidators: true }
    );
  }

  /**
   * Obtiene suscripción por nivel de tier
   * @param {String} tier - Nombre del tier
   * @returns {Promise<Object>} Suscripción
   */
  async getByTier(tier) {
    return await this.getByName(tier);
  }
}

export default new SubscriptionRepository();
