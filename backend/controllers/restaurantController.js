import RestaurantService from '../services/RestaurantService.js';

// @desc    Get restaurant details with tables and menu
// @route   GET /api/v1/restaurant
// @access  Private (All staff)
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

// @desc    Update restaurant settings
// @route   PUT /api/v1/restaurant/settings
// @access  Private (Manager only)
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

// @desc    Get restaurant analytics/reports
// @route   GET /api/v1/restaurant/analytics
// @access  Private (Manager only)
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

// @desc    Get dashboard data
// @route   GET /api/v1/restaurant/dashboard
// @access  Private (All staff)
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
