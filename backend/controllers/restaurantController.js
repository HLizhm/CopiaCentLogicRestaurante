import RestaurantService from '../services/RestaurantService.js';
import jwt from 'jsonwebtoken';

/**
 * @desc    Obtener detalles del restaurante con mesas y menú
 * @route   GET /api/v1/restaurant
 * @access  Privado (Todo el personal)
 */
export const getRestaurant = async (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        status: 'error',
        message: 'Token de autenticación requerido'
      });
    }

    const restaurantId = req.user.restaurantId;
    const restaurant = await RestaurantService.getRestaurantWithDetails(restaurantId);

    res.status(200).json({
      status: 'success',
      data: {
        restaurant
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Actualizar configuración del restaurante
 * @route   PUT /api/v1/restaurant/settings
 * @access  Privado (Solo gerente)
 */
export const updateRestaurantSettings = async (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        status: 'error',
        message: 'Token de autenticación requerido'
      });
    }

    if (req.user.role !== 'gerente') {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de gerente.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const restaurant = await RestaurantService.updateSettings(restaurantId, req.body);

    res.status(200).json({
      status: 'success',
      message: 'Configuración del restaurante actualizada exitosamente',
      data: {
        restaurant
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Obtener análisis/reportes del restaurante
 * @route   GET /api/v1/restaurant/analytics
 * @access  Privado (Solo gerente)
 */
export const getRestaurantAnalytics = async (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        status: 'error',
        message: 'Token de autenticación requerido'
      });
    }

    // Verificar que el usuario es gerente
    if (req.user.role !== 'gerente') {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de gerente.'
      });
    }

    const { period = 'today' } = req.query;
    const restaurantId = req.user.restaurantId;
    
    const analytics = await RestaurantService.getAnalytics(restaurantId, period);

    res.status(200).json({
      status: 'success',
      data: analytics
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Crear un nuevo restaurante
 * @route   POST /api/v1/restaurant
 * @access  Privado (Solo gerente y owner)
 */
export const createRestaurant = async (req, res, next) => {
  try {
    // Verificar que el usuario está autenticado
    if (!req.user) {
      return res.status(401).json({
        status: 'error',
        message: 'Token de autenticación requerido'
      });
    }

    // Verificar roles permitidos
    if (req.user.role !== 'gerente' && req.user.role !== 'owner') {
      return res.status(403).json({
        status: 'error',
        message: 'Solo los gerentes y propietarios pueden crear restaurantes'
      });
    }

    // Verificar que el usuario no esté ya asociado a un restaurante
    if (req.user.restaurantId) {
      return res.status(400).json({
        status: 'error',
        message: 'El usuario ya está asociado a un restaurante'
      });
    }

    // Pasar el usuario completo en lugar de solo el ID
    const restaurant = await RestaurantService.createRestaurant(req.body, req.user);

    // Generar nuevo token JWT con el restaurantId actualizado
    const tokenPayload = {
      id: req.user._id,
      restaurantId: restaurant.restaurant._id
    };

    const newToken = jwt.sign(
      tokenPayload,
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    res.status(201).json({
      status: 'success',
      message: 'Restaurante creado exitosamente',
      data: {
        restaurant,
        token: newToken
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Configurar plan de suscripción para el restaurante
 * @route   POST /api/v1/restaurant/setup-plan
 * @access  Privado (Solo owner)
 */
export const setupSubscriptionPlan = async (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        status: 'error',
        message: 'Token de autenticación requerido'
      });
    }

    if (req.user.role !== 'owner') {
      return res.status(403).json({
        status: 'error',
        message: 'Solo el propietario puede configurar el plan de suscripción'
      });
    }

    const { planTier } = req.body;

    if (!planTier) {
      return res.status(400).json({
        status: 'error',
        message: 'El tier del plan es requerido (tier1, tier2, tier3, enterprise)'
      });
    }

    const result = await RestaurantService.setupSubscriptionPlan(req.user, planTier);

    res.status(200).json({
      status: 'success',
      message: 'Plan de suscripción configurado exitosamente',
      data: result
    });
  } catch (error) {
    next(error);
  }
};
