import UserSubscriptionRepository from '../repositories/UserSubscriptionRepository.js';

/**
 * Subscription Limit Middleware
 * Validates subscription limits before allowing actions
 */
class SubscriptionLimitMiddleware {
  
  /**
   * Check waiters limit
   * @param {Number} requestedAmount - Number of waiters to add (default: 1)
   */
  static checkWaitersLimit(requestedAmount = 1) {
    return async (req, res, next) => {
      try {
        const restaurantId = req.user.restaurantId || req.body.restaurantId;
        
        if (!restaurantId) {
          return res.status(400).json({
            success: false,
            message: 'ID del restaurante es requerido'
          });
        }

        const limitCheck = await UserSubscriptionRepository.checkLimit(
          restaurantId, 
          'waiters', 
          requestedAmount
        );

        if (!limitCheck.allowed) {
          return res.status(403).json({
            success: false,
            message: limitCheck.reason || 'Límite de meseros excedido',
            limit: limitCheck.limit,
            current: limitCheck.current,
            remaining: limitCheck.remaining
          });
        }

        req.subscriptionCheck = limitCheck;
        next();
      } catch (error) {
        return res.status(500).json({
          success: false,
          message: 'Error al verificar límites de meseros',
          error: error.message
        });
      }
    };
  }

  /**
   * Check menu items limit
   * @param {Number} requestedAmount - Number of items to add (default: 1)
   */
  static checkMenuItemsLimit(requestedAmount = 1) {
    return async (req, res, next) => {
      try {
        const restaurantId = req.user.restaurantId || req.body.restaurantId;
        
        if (!restaurantId) {
          return res.status(400).json({
            success: false,
            message: 'ID del restaurante es requerido'
          });
        }

        const limitCheck = await UserSubscriptionRepository.checkLimit(
          restaurantId, 
          'menuItems', 
          requestedAmount
        );

        if (!limitCheck.allowed) {
          return res.status(403).json({
            success: false,
            message: 'Límite de elementos del menú excedido',
            limit: limitCheck.limit,
            current: limitCheck.current,
            remaining: limitCheck.remaining
          });
        }

        req.subscriptionCheck = limitCheck;
        next();
      } catch (error) {
        return res.status(500).json({
          success: false,
          message: 'Error al verificar límites de elementos del menú',
          error: error.message
        });
      }
    };
  }

  /**
   * Check branches limit
   * @param {Number} requestedAmount - Number of branches to add (default: 1)
   */
  static checkBranchesLimit(requestedAmount = 1) {
    return async (req, res, next) => {
      try {
        const restaurantId = req.user.restaurantId || req.body.restaurantId;
        
        if (!restaurantId) {
          return res.status(400).json({
            success: false,
            message: 'ID del restaurante es requerido'
          });
        }

        const limitCheck = await UserSubscriptionRepository.checkLimit(
          restaurantId, 
          'branches', 
          requestedAmount
        );

        if (!limitCheck.allowed) {
          return res.status(403).json({
            success: false,
            message: 'Límite de sucursales excedido',
            limit: limitCheck.limit,
            current: limitCheck.current,
            remaining: limitCheck.remaining
          });
        }

        req.subscriptionCheck = limitCheck;
        next();
      } catch (error) {
        return res.status(500).json({
          success: false,
          message: 'Error al verificar límites de sucursales',
          error: error.message
        });
      }
    };
  }

  /**
   * Check inventory access
   */
  static checkInventoryAccess() {
    return async (req, res, next) => {
      try {
        const restaurantId = req.user.restaurantId || req.body.restaurantId;
        
        if (!restaurantId) {
          return res.status(400).json({
            success: false,
            message: 'ID del restaurante es requerido'
          });
        }

        const limitCheck = await UserSubscriptionRepository.checkLimit(
          restaurantId, 
          'inventory'
        );

        if (!limitCheck.allowed) {
          return res.status(403).json({
            success: false,
            message: 'Acceso al inventario no disponible en tu plan de suscripción'
          });
        }

        req.inventoryLevel = limitCheck.level;
        next();
      } catch (error) {
        return res.status(500).json({
          success: false,
          message: 'Error al verificar acceso al inventario',
          error: error.message
        });
      }
    };
  }

  /**
   * Check digital payments access
   */
  static checkDigitalPaymentsAccess() {
    return async (req, res, next) => {
      try {
        const restaurantId = req.user.restaurantId || req.body.restaurantId;
        
        if (!restaurantId) {
          return res.status(400).json({
            success: false,
            message: 'ID del restaurante es requerido'
          });
        }

        const limitCheck = await UserSubscriptionRepository.checkLimit(
          restaurantId, 
          'digitalPayments'
        );

        if (!limitCheck.allowed) {
          return res.status(403).json({
            success: false,
            message: 'Pagos digitales no disponibles en tu plan de suscripción'
          });
        }

        next();
      } catch (error) {
        return res.status(500).json({
          success: false,
          message: 'Error al verificar acceso a pagos digitales',
          error: error.message
        });
      }
    };
  }

  /**
   * Check reservations access
   */
  static checkReservationsAccess() {
    return async (req, res, next) => {
      try {
        const restaurantId = req.user.restaurantId || req.body.restaurantId;
        
        if (!restaurantId) {
          return res.status(400).json({
            success: false,
            message: 'ID del restaurante es requerido'
          });
        }

        const limitCheck = await UserSubscriptionRepository.checkLimit(
          restaurantId, 
          'reservations'
        );

        if (!limitCheck.allowed) {
          return res.status(403).json({
            success: false,
            message: 'Reservaciones no disponibles en tu plan de suscripción'
          });
        }

        next();
      } catch (error) {
        return res.status(500).json({
          success: false,
          message: 'Error al verificar acceso a reservaciones',
          error: error.message
        });
      }
    };
  }

  /**
   * Generic feature access checker
   * @param {String} feature - Feature name to check
   */
  static checkFeatureAccess(feature) {
    return async (req, res, next) => {
      try {
        const restaurantId = req.user.restaurantId || req.body.restaurantId;
        
        if (!restaurantId) {
          return res.status(400).json({
            success: false,
            message: 'ID del restaurante es requerido'
          });
        }

        const limitCheck = await UserSubscriptionRepository.checkLimit(
          restaurantId, 
          feature
        );

        if (!limitCheck.allowed) {
          return res.status(403).json({
            success: false,
            message: `${feature} no disponible en tu plan de suscripción`,
            reason: limitCheck.reason
          });
        }

        req.subscriptionCheck = limitCheck;
        next();
      } catch (error) {
        return res.status(500).json({
          success: false,
          message: `Error al verificar acceso a ${feature}`,
          error: error.message
        });
      }
    };
  }

  /**
   * Get subscription info middleware
   * Adds subscription info to request for use in controllers
   */
  static getSubscriptionInfo() {
    return async (req, res, next) => {
      try {
        const restaurantId = req.user.restaurantId || req.body.restaurantId;
        
        if (!restaurantId) {
          return next(); // Continue without subscription info if no restaurant
        }

        const subscription = await UserSubscriptionRepository.getWithDetails(restaurantId);
        req.subscription = subscription;
        
        next();
      } catch (error) {
        // Don't block request if subscription check fails
        console.error('Error getting subscription info:', error);
        next();
      }
    };
  }
}

export default SubscriptionLimitMiddleware;
