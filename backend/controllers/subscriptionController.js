import SubscriptionService from '../services/SubscriptionService.js';

/**
 * @desc    Obtener todos los planes de suscripción disponibles
 * @route   GET /api/subscriptions/plans
 * @access  Público
 */
export const getPlans = async (req, res, next) => {
  try {
    const result = await SubscriptionService.getAvailablePlans();
    
    res.status(200).json({
      status: 'success',
      data: result
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Obtener plan de suscripción específico
 * @route   GET /api/subscriptions/plans/:tier
 * @access  Público
 */
export const getPlan = async (req, res, next) => {
  try {
    const { tier } = req.params;
    const result = await SubscriptionService.getPlanByTier(tier);
    
    res.status(200).json({
      status: 'success',
      data: result
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Crear nueva suscripción
 * @route   POST /api/subscriptions
 * @access  Privado (Solo owner)
 */
export const createSubscription = async (req, res, next) => {
  try {
    if (req.user.role !== 'owner') {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de propietario.'
      });
    }

    const { restaurantId, subscriptionTier, billingCycle, options } = req.body;
    
    const targetRestaurantId = restaurantId || req.user.restaurantId;
    
    if (!targetRestaurantId) {
      return res.status(400).json({
        status: 'error',
        message: 'ID del restaurante es requerido'
      });
    }

    const result = await SubscriptionService.createSubscription(
      targetRestaurantId,
      subscriptionTier,
      billingCycle,
      options
    );
    
    res.status(201).json({
      status: 'success',
      message: 'Suscripción creada exitosamente',
      data: result
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Obtener suscripción actual
 * @route   GET /api/subscriptions/current
 * @access  Privado (Todo el personal)
 */
export const getCurrentSubscription = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    
    if (!restaurantId) {
      return res.status(400).json({
        status: 'error',
        message: 'ID del restaurante es requerido'
      });
    }

    const result = await SubscriptionService.getCurrentSubscription(restaurantId);
    
    res.status(200).json({
      status: 'success',
      data: result
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Cambiar suscripción (upgrade/downgrade)
 * @route   PUT /api/subscriptions/change
 * @access  Privado (Solo owner)
 */
export const changeSubscription = async (req, res, next) => {
  try {
    if (req.user.role !== 'owner') {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de propietario.'
      });
    }

    const { newTier, options } = req.body;
    const restaurantId = req.user.restaurantId;
    
    if (!restaurantId) {
      return res.status(400).json({
        status: 'error',
        message: 'ID del restaurante es requerido'
      });
    }

    if (!newTier) {
      return res.status(400).json({
        status: 'error',
        message: 'Nuevo nivel de suscripción es requerido'
      });
    }

    const result = await SubscriptionService.changeSubscription(
      restaurantId,
      newTier,
      options
    );
    
    res.status(200).json({
      status: 'success',
      message: 'Suscripción cambiada exitosamente',
      data: result
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Cancelar suscripción
 * @route   DELETE /api/subscriptions/cancel
 * @access  Privado (Solo owner)
 */
export const cancelSubscription = async (req, res, next) => {
  try {
    if (req.user.role !== 'owner') {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de propietario.'
      });
    }

    const { options } = req.body;
    const restaurantId = req.user.restaurantId;
    
    if (!restaurantId) {
      return res.status(400).json({
        status: 'error',
        message: 'ID del restaurante es requerido'
      });
    }

    const result = await SubscriptionService.cancelSubscription(restaurantId, options);
    
    res.status(200).json({
      status: 'success',
      message: 'Suscripción cancelada exitosamente',
      data: result
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Verificar límites de suscripción
 * @route   GET /api/subscriptions/limits/:limitType
 * @access  Privado (Todo el personal)
 */
export const checkLimits = async (req, res, next) => {
  try {
    const { limitType } = req.params;
    const { requestedAmount = 1 } = req.query;
    const restaurantId = req.user.restaurantId;
    
    if (!restaurantId) {
      return res.status(400).json({
        status: 'error',
        message: 'ID del restaurante es requerido'
      });
    }

    const result = await SubscriptionService.checkLimits(
      restaurantId,
      limitType,
      parseInt(requestedAmount)
    );
    
    res.status(200).json({
      status: 'success',
      data: result
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Actualizar estadísticas de uso
 * @route   POST /api/subscriptions/usage
 * @access  Privado (Todo el personal)
 */
export const updateUsage = async (req, res, next) => {
  try {
    const { usageType, increment = 1 } = req.body;
    const restaurantId = req.user.restaurantId;
    
    if (!restaurantId) {
      return res.status(400).json({
        status: 'error',
        message: 'ID del restaurante es requerido'
      });
    }

    if (!usageType) {
      return res.status(400).json({
        status: 'error',
        message: 'Tipo de uso es requerido'
      });
    }

    const result = await SubscriptionService.updateUsage(
      restaurantId,
      usageType,
      increment
    );
    
    res.status(200).json({
      status: 'success',
      message: 'Uso actualizado exitosamente',
      data: result
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Obtener análisis de suscripción
 * @route   GET /api/subscriptions/analytics
 * @access  Privado (Solo owner y gerente)
 */
export const getAnalytics = async (req, res, next) => {
  try {
    if (!['owner', 'gerente'].includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de propietario o gerente.'
      });
    }

    const restaurantId = req.user.restaurantId;
    
    if (!restaurantId) {
      return res.status(400).json({
        status: 'error',
        message: 'ID del restaurante es requerido'
      });
    }

    const result = await SubscriptionService.getAnalytics(restaurantId);
    
    res.status(200).json({
      status: 'success',
      data: result
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Inicializar suscripción predeterminada (usado al crear restaurante)
 * @route   POST /api/subscriptions/initialize
 * @access  Privado (Solo owner)
 */
export const initializeSubscription = async (req, res, next) => {
  try {
    if (req.user.role !== 'owner') {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de propietario.'
      });
    }

    const { restaurantId, defaultTier = 'tier1' } = req.body;
    
    const targetRestaurantId = restaurantId || req.user.restaurantId;
    
    if (!targetRestaurantId) {
      return res.status(400).json({
        status: 'error',
        message: 'ID del restaurante es requerido'
      });
    }

    const result = await SubscriptionService.initializeDefaultSubscription(
      targetRestaurantId,
      defaultTier
    );
    
    res.status(201).json({
      status: 'success',
      message: 'Suscripción inicializada exitosamente',
      data: result
    });
  } catch (error) {
    next(error);
  }
};

export default {
  getPlans,
  getPlan,
  createSubscription,
  getCurrentSubscription,
  changeSubscription,
  cancelSubscription,
  checkLimits,
  updateUsage,
  getAnalytics,
  initializeSubscription
};
