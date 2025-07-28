import RestaurantService from '../services/RestaurantService.js';

// @desc    Obtener detalles del restaurante con mesas y menú
// @route   GET /api/v1/restaurant
// @access  Privado (Todo el personal)
export const getRestaurant = async (req, res, next) => {
  try {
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

// @desc    Actualizar configuración del restaurante
// @route   PUT /api/v1/restaurant/settings
// @access  Privado (Solo manager)
export const updateRestaurantSettings = async (req, res, next) => {
  try {
    // Check if user is manager
    if (req.user.role !== 'manager') {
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

// @desc    Obtener análisis/reportes del restaurante
// @route   GET /api/v1/restaurant/analytics
// @access  Privado (Solo manager)
export const getRestaurantAnalytics = async (req, res, next) => {
  try {
    // Check if user is manager
    if (req.user.role !== 'manager') {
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

// @desc    Obtener datos del dashboard
// @route   GET /api/v1/restaurant/dashboard
// @access  Privado (Todo el personal)
export const getDashboard = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const userRole = req.user.role;
    const userId = req.user._id;
    
    const dashboardData = await RestaurantService.getDashboardData(restaurantId, userRole, userId);

    res.status(200).json({
      status: 'success',
      data: dashboardData
    });
  } catch (error) {
    next(error);
  }
};
