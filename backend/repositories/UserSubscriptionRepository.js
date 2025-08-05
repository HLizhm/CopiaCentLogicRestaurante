import BaseRepository from './BaseRepository.js';
import UserSubscription from '../models/UserSubscription.js';

/**
 * Repositorio de Suscripciones de Usuario
 * Maneja operaciones de base de datos para suscripciones de usuario
 */
class UserSubscriptionRepository extends BaseRepository {
  constructor() {
    super(UserSubscription);
  }

  /**
   * Obtiene suscripción activa para restaurante
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Object>} Suscripción activa o null
   */
  async getActiveByRestaurant(restaurantId) {
    return await this.model
      .findOne({ 
        restaurantId, 
        isActive: true,
        $or: [
          { status: 'activa' },
          { 
            status: 'prueba',
            'trial.trialEndDate': { $gt: new Date() }
          }
        ]
      })
      .populate('subscriptionId')
      .exec();
  }

  /**
   * Obtiene suscripción con detalles completos
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Object>} Suscripción con límites y uso
   */
  async getWithDetails(restaurantId) {
    return await this.model
      .findOne({ restaurantId, isActive: true })
      .populate({
        path: 'subscriptionId',
        select: 'name displayName limits features'
      })
      .exec();
  }

  /**
   * Crea nueva suscripción para restaurante
   * @param {Object} subscriptionData - Datos de la suscripción
   * @returns {Promise<Object>} Suscripción creada
   */
  async createSubscription(subscriptionData) {
    await this.model.updateMany(
      { restaurantId: subscriptionData.restaurantId },
      { isActive: false }
    );

    const subscription = new this.model(subscriptionData);
    return await subscription.save();
  }

  /**
   * Actualiza el estado de la suscripción
   * @param {String} subscriptionId - ID de la suscripción
   * @param {String} status - Nuevo estado
   * @returns {Promise<Object>} Suscripción actualizada
   */
  async updateStatus(subscriptionId, status) {
    return await this.model.findByIdAndUpdate(
      subscriptionId,
      { status },
      { new: true }
    );
  }

  /**
   * Actualiza estadísticas de uso
   * @param {String} restaurantId - ID del restaurante
   * @param {Object} usage - Datos de uso
   * @returns {Promise<Object>} Suscripción actualizada
   */
  async updateUsage(restaurantId, usage) {
    return await this.model.findOneAndUpdate(
      { restaurantId, isActive: true },
      { $set: { usage } },
      { new: true }
    );
  }

  /**
   * Incrementa contador de uso
   * @param {String} restaurantId - ID del restaurante
   * @param {String} usageType - Tipo de uso (waiters, menuItems, etc.)
   * @param {Number} increment - Cantidad a incrementar (por defecto: 1)
   * @returns {Promise<Object>} Suscripción actualizada
   */
  async incrementUsage(restaurantId, usageType, increment = 1) {
    const updatePath = `usage.${usageType}`;
    
    return await this.model.findOneAndUpdate(
      { restaurantId, isActive: true },
      { $inc: { [updatePath]: increment } },
      { new: true }
    );
  }

  /**
   * Verifica si el restaurante puede realizar una acción basada en límites
   * @param {String} restaurantId - ID del restaurante
   * @param {String} limitType - Tipo de límite a verificar
   * @param {Number} requestedAmount - Cantidad solicitada (por defecto: 1)
   * @returns {Promise<Object>} Resultado de verificación de límite
   */
  async checkLimit(restaurantId, limitType, requestedAmount = 1) {
    const subscription = await this.getWithDetails(restaurantId);
    
    if (!subscription || !subscription.subscriptionId) {
      return {
        allowed: false,
        reason: 'No se encontró suscripción activa'
      };
    }

    const limits = subscription.subscriptionId.limits;
    const usage = subscription.usage;

    switch (limitType) {
      case 'waiters':
        const waiterLimit = limits.waiters.max;
        const currentWaiters = usage.waiters.current || 0;
        
        if (waiterLimit === -1) {
          return { allowed: true, unlimited: true };
        }
        
        return {
          allowed: (currentWaiters + requestedAmount) <= waiterLimit,
          current: currentWaiters,
          limit: waiterLimit,
          remaining: Math.max(0, waiterLimit - currentWaiters)
        };

      case 'menuItems':
        const itemLimit = limits.menuItems.total;
        const currentItems = usage.menuItems.total || 0;
        
        if (itemLimit === -1) {
          return { allowed: true, unlimited: true };
        }
        
        return {
          allowed: (currentItems + requestedAmount) <= itemLimit,
          current: currentItems,
          limit: itemLimit,
          remaining: Math.max(0, itemLimit - currentItems)
        };

      case 'branches':
        const branchLimit = limits.branches.max;
        const currentBranches = usage.branches.current || 1;
        
        if (branchLimit === -1) {
          return { allowed: true, unlimited: true };
        }
        
        return {
          allowed: (currentBranches + requestedAmount) <= branchLimit,
          current: currentBranches,
          limit: branchLimit,
          remaining: Math.max(0, branchLimit - currentBranches)
        };

      case 'inventory':
        return {
          allowed: limits.inventory.enabled,
          level: limits.inventory.advanced ? 'advanced' : 
                 limits.inventory.basic ? 'basic' : 'none'
        };

      case 'digitalPayments':
        return {
          allowed: limits.digitalPayments
        };

      case 'reservations':
        return {
          allowed: limits.reservations.enabled
        };

      default:
        return {
          allowed: false,
          reason: 'Tipo de límite desconocido'
        };
    }
  }

  /**
   * Obtiene suscripciones que expiran pronto
   * @param {Number} days - Días antes de la expiración
   * @returns {Promise<Array>} Suscripciones que expiran
   */
  async getExpiringSubscriptions(days = 7) {
    const expirationDate = new Date();
    expirationDate.setDate(expirationDate.getDate() + days);

    return await this.model
      .find({
        isActive: true,
        $or: [
          {
            status: 'prueba',
            'trial.trialEndDate': { $lte: expirationDate }
          },
          {
            status: 'activa',
            'billing.nextBillingDate': { $lte: expirationDate }
          }
        ]
      })
      .populate('restaurantId', 'name email')
      .populate('subscriptionId', 'displayName')
      .exec();
  }

  /**
   * Obtiene historial de suscripciones para restaurante
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Array>} Historial de suscripciones
   */
  async getHistory(restaurantId) {
    return await this.model
      .find({ restaurantId })
      .populate('subscriptionId', 'displayName')
      .sort({ createdAt: -1 })
      .exec();
  }
}

export default new UserSubscriptionRepository();
