import SubscriptionRepository from '../repositories/SubscriptionRepository.js';
import UserSubscriptionRepository from '../repositories/UserSubscriptionRepository.js';
import BaseService from './BaseService.js';

/**
 * Servicio de Suscripciones
 * Maneja la lógica de negocio de suscripciones
 */
class SubscriptionService extends BaseService {
  constructor() {
    super(SubscriptionRepository);
  }

  /**
   * Obtener todos los planes de suscripción disponibles
   * @returns {Promise<Array>} Planes de suscripción disponibles
   */
  async getAvailablePlans() {
    try {
      const plans = await SubscriptionRepository.getActivePlans();
      
      return {
        success: true,
        data: plans,
        count: plans.length
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Obtener plan de suscripción por nivel
   * @param {String} tier - Nombre del nivel (tier1, tier2, tier3, enterprise)
   * @returns {Promise<Object>} Plan de suscripción
   */
  async getPlanByTier(tier) {
    try {
      this._validateSubscriptionTier(tier);
      
      const plan = await SubscriptionRepository.getByTier(tier);
      
      if (!plan) {
        throw this.createError('Plan de suscripción no encontrado', 404, 'NotFoundError');
      }

      return {
        success: true,
        data: plan
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Crear suscripción para restaurante
   * @param {String} restaurantId - ID del restaurante
   * @param {String} subscriptionTier - Nivel de suscripción
   * @param {String} billingCycle - Ciclo de facturación (mensual/anual)
   * @param {Object} options - Opciones adicionales
   * @returns {Promise<Object>} Suscripción creada
   */
  async createSubscription(restaurantId, subscriptionTier, billingCycle = 'mensual', options = {}) {
    try {
      this._validateSubscriptionTier(subscriptionTier);
      this._validateBillingCycle(billingCycle);

      if (options.paymentMethod) {
        this._validatePaymentMethod(options.paymentMethod);
      }

      const plan = await SubscriptionRepository.getByTier(subscriptionTier);
      if (!plan) {
        throw this.createError('Nivel de suscripción inválido', 400, 'ValidationError');
      }

      const now = new Date();
      const trialDays = options.trialDays || 14;
      const trialEndDate = new Date(now.getTime() + (trialDays * 24 * 60 * 60 * 1000));
      
      const amount = billingCycle === 'anual' ? plan.price.yearly : plan.price.monthly;
      
      const nextBillingDate = new Date(trialEndDate);
      if (billingCycle === 'anual') {
        nextBillingDate.setFullYear(nextBillingDate.getFullYear() + 1);
      } else {
        nextBillingDate.setMonth(nextBillingDate.getMonth() + 1);
      }

      const subscriptionData = {
        restaurantId,
        subscriptionId: plan._id,
        status: 'prueba',
        billing: {
          cycle: billingCycle,
          amount,
          currency: 'MXN',
          nextBillingDate
        },
        trial: {
          isTrialActive: true,
          trialStartDate: now,
          trialEndDate,
          trialDays
        },
        usage: {
          waiters: { current: 0 },
          devices: { pos: 0, tablets: 0 },
          menuItems: { total: 0 },
          branches: { current: 1 }
        },
        startDate: now,
        autoRenew: options.autoRenew !== false,
        paymentMethod: options.paymentMethod || 'tarjeta'
      };

      const subscription = await UserSubscriptionRepository.createSubscription(subscriptionData);

      return {
        success: true,
        data: subscription,
        message: `Suscripción ${plan.displayName} creada exitosamente con ${trialDays} días de prueba`
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Obtener suscripción actual del restaurante
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Object>} Suscripción actual
   */
  async getCurrentSubscription(restaurantId) {
    try {
      const subscription = await UserSubscriptionRepository.getWithDetails(restaurantId);
      
      if (!subscription) {
        return {
          success: false,
          message: 'No se encontró suscripción activa'
        };
      }

      const now = new Date();
      const isTrialValid = subscription.trial.isTrialActive && 
                          now <= subscription.trial.trialEndDate;
      
      const trialDaysRemaining = isTrialValid ? 
        Math.ceil((subscription.trial.trialEndDate - now) / (1000 * 60 * 60 * 24)) : 0;

      return {
        success: true,
        data: {
          ...subscription.toObject(),
          isTrialValid,
          trialDaysRemaining,
          isActive: subscription.isCurrentlyActive
        }
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Mejorar/degradar suscripción
   * @param {String} restaurantId - ID del restaurante
   * @param {String} newTier - Nuevo nivel de suscripción
   * @param {Object} options - Opciones de mejora
   * @returns {Promise<Object>} Suscripción actualizada
   */
  async changeSubscription(restaurantId, newTier, options = {}) {
    try {
      this._validateSubscriptionTier(newTier);

      if (options.billingCycle) {
        this._validateBillingCycle(options.billingCycle);
      }

      const currentSubscription = await UserSubscriptionRepository.getActiveByRestaurant(restaurantId);
      
      if (!currentSubscription) {
        throw this.createError('No se encontró suscripción activa', 404, 'NotFoundError');
      }

      const newPlan = await SubscriptionRepository.getByTier(newTier);
      if (!newPlan) {
        throw this.createError('Nuevo nivel de suscripción inválido', 400, 'ValidationError');
      }

      const billingCycle = options.billingCycle || currentSubscription.billing.cycle;
      const newAmount = billingCycle === 'anual' ? newPlan.price.yearly : newPlan.price.monthly;

      const updatedSubscription = await UserSubscriptionRepository.updateById(
        currentSubscription._id,
        {
          subscriptionId: newPlan._id,
          'billing.amount': newAmount,
          'billing.cycle': billingCycle,
          status: options.immediateUpgrade ? 'activa' : currentSubscription.status
        }
      );

      return {
        success: true,
        data: updatedSubscription,
        message: `Suscripción cambiada a ${newPlan.displayName}`
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Cancelar suscripción
   * @param {String} restaurantId - ID del restaurante
   * @param {Object} options - Opciones de cancelación
   * @returns {Promise<Object>} Resultado de la cancelación
   */
  async cancelSubscription(restaurantId, options = {}) {
    try {
      const subscription = await UserSubscriptionRepository.getActiveByRestaurant(restaurantId);
      
      if (!subscription) {
        throw this.createError('No se encontró suscripción activa', 404, 'NotFoundError');
      }

      const cancelDate = options.immediate ? new Date() : subscription.billing.nextBillingDate;
      
      const updatedSubscription = await UserSubscriptionRepository.updateById(
        subscription._id,
        {
          status: options.immediate ? 'cancelada' : 'activa',
          endDate: cancelDate,
          autoRenew: false,
          notes: options.reason || 'Suscripción cancelada por el usuario'
        }
      );

      return {
        success: true,
        data: updatedSubscription,
        message: options.immediate ? 
          'Suscripción cancelada inmediatamente' : 
          `La suscripción será cancelada el ${cancelDate.toDateString()}`
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Verificar límites de suscripción
   * @param {String} restaurantId - ID del restaurante
   * @param {String} limitType - Tipo de límite a verificar
   * @param {Number} requestedAmount - Cantidad solicitada
   * @returns {Promise<Object>} Resultado de la verificación de límite
   */
  async checkLimits(restaurantId, limitType, requestedAmount = 1) {
    try {
      const result = await UserSubscriptionRepository.checkLimit(
        restaurantId, 
        limitType, 
        requestedAmount
      );

      return {
        success: true,
        data: result
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Actualizar estadísticas de uso
   * @param {String} restaurantId - ID del restaurante
   * @param {String} usageType - Tipo de uso
   * @param {Number} increment - Cantidad a incrementar
   * @returns {Promise<Object>} Uso actualizado
   */
  async updateUsage(restaurantId, usageType, increment = 1) {
    try {
      const subscription = await UserSubscriptionRepository.incrementUsage(
        restaurantId, 
        usageType, 
        increment
      );

      if (!subscription) {
        throw this.createError('No se encontró suscripción activa', 404, 'NotFoundError');
      }

      return {
        success: true,
        data: subscription.usage,
        message: `Uso de ${usageType} actualizado`
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Obtener analíticas de suscripción
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Object>} Analíticas de suscripción
   */
  async getAnalytics(restaurantId) {
    try {
      const subscription = await UserSubscriptionRepository.getWithDetails(restaurantId);
      
      if (!subscription) {
        throw this.createError('No se encontró suscripción', 404, 'NotFoundError');
      }

      const limits = subscription.subscriptionId.limits;
      const usage = subscription.usage;

      const analytics = {
        subscription: {
          tier: subscription.subscriptionId.name,
          displayName: subscription.subscriptionId.displayName,
          status: subscription.status,
          isTrialActive: subscription.trial.isTrialActive
        },
        usage: {
          waiters: {
            current: usage.waiters.current,
            limit: limits.waiters.max,
            percentage: limits.waiters.max === -1 ? 0 : 
                       Math.round((usage.waiters.current / limits.waiters.max) * 100)
          },
          menuItems: {
            current: usage.menuItems.total,
            limit: limits.menuItems.total,
            percentage: limits.menuItems.total === -1 ? 0 : 
                       Math.round((usage.menuItems.total / limits.menuItems.total) * 100)
          },
          branches: {
            current: usage.branches.current,
            limit: limits.branches.max,
            percentage: limits.branches.max === -1 ? 0 : 
                       Math.round((usage.branches.current / limits.branches.max) * 100)
          }
        },
        features: {
          inventory: limits.inventory.enabled,
          digitalPayments: limits.digitalPayments,
          reservations: limits.reservations.enabled,
          advancedReports: limits.reports.advanced
        }
      };

      return {
        success: true,
        data: analytics
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Inicializar suscripción por defecto para nuevo restaurante
   * @param {String} restaurantId - ID del restaurante
   * @param {String} defaultTier - Nivel por defecto (default: 'tier1')
   * @returns {Promise<Object>} Suscripción creada
   */
  async initializeDefaultSubscription(restaurantId, defaultTier = 'tier1') {
    try {
      return await this.createSubscription(restaurantId, defaultTier, 'mensual', {
        trialDays: 14,
        autoRenew: true
      });
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Validar nivel de suscripción
   * @param {String} tier - Nivel a validar
   * @throws {ValidationError} Si el nivel no es válido
   * @private
   */
  _validateSubscriptionTier(tier) {
    const validTiers = ['tier1', 'tier2', 'tier3', 'enterprise'];
    if (!validTiers.includes(tier)) {
      throw this.createError(
        `Nivel de suscripción inválido. Los niveles válidos son: ${validTiers.join(', ')}`,
        400,
        'ValidationError'
      );
    }
  }

  /**
   * Validar ciclo de facturación
   * @param {String} billingCycle - Ciclo a validar
   * @throws {ValidationError} Si el ciclo no es válido
   * @private
   */
  _validateBillingCycle(billingCycle) {
    const validCycles = ['mensual', 'anual'];
    if (!validCycles.includes(billingCycle)) {
      throw this.createError(
        `Ciclo de facturación inválido. Los ciclos válidos son: ${validCycles.join(', ')}`,
        400,
        'ValidationError'
      );
    }
  }

  /**
   * Validar método de pago
   * @param {String} paymentMethod - Método de pago a validar
   * @throws {ValidationError} Si el método no es válido
   * @private
   */
  _validatePaymentMethod(paymentMethod) {
    const validMethods = ['tarjeta', 'transferencia', 'paypal', 'otro'];
    if (!validMethods.includes(paymentMethod)) {
      throw this.createError(
        `Método de pago inválido. Los métodos válidos son: ${validMethods.join(', ')}`,
        400,
        'ValidationError'
      );
    }
  }

  /**
   * Validar estado de suscripción
   * @param {String} status - Estado a validar
   * @throws {ValidationError} Si el estado no es válido
   * @private
   */
  _validateSubscriptionStatus(status) {
    const validStatuses = ['prueba', 'activa', 'cancelada', 'expirada', 'suspendida'];
    if (!validStatuses.includes(status)) {
      throw this.createError(
        `Estado de suscripción inválido. Los estados válidos son: ${validStatuses.join(', ')}`,
        400,
        'ValidationError'
      );
    }
  }
}

export default new SubscriptionService();
