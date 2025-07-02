import ManagerService from '../services/ManagerService.js';
import RestaurantService from '../services/RestaurantService.js';

// @desc    Get manager dashboard data
// @route   GET /api/v1/manager/dashboard
// @access  Private (Manager only)
export const getDashboard = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const data = await ManagerService.getDashboardData(restaurantId);

    res.status(200).json({
      status: 'success',
      data
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all staff members
// @route   GET /api/v1/manager/staff
// @access  Private (Manager only)
export const getStaff = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const filters = req.query;
    const staff = await ManagerService.getStaff(restaurantId, filters);

    res.status(200).json({
      status: 'success',
      count: staff.length,
      data: {
        staff
      }

    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new staff member
// @route   POST /api/v1/manager/staff
// @access  Private (Manager only)
export const createStaff = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const staff = await ManagerService.createStaff(req.body, restaurantId);

    res.status(201).json({
      status: 'success',
      message: 'Staff member created successfully',
      data: {
        staff
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update staff member
// @route   PUT /api/v1/manager/staff/:id
// @access  Private (Manager only)
export const updateStaff = async (req, res, next) => {
  try {
    const staffId = req.params.id;
    const restaurantId = req.user.restaurantId;
    const staff = await ManagerService.updateStaff(staffId, req.body, restaurantId);

    res.status(200).json({
      status: 'success',
      message: 'Staff member updated successfully',
      data: {
        staff
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete staff member
// @route   DELETE /api/v1/manager/staff/:id
// @access  Private (Manager only)
export const deleteStaff = async (req, res, next) => {
  try {
    const staffId = req.params.id;
    const restaurantId = req.user.restaurantId;
    const result = await ManagerService.deleteStaff(staffId, restaurantId);

    res.status(200).json({
      status: 'success',
      message: result.message,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle staff active status
// @route   POST /api/v1/manager/staff/:id/toggle-status
// @access  Private (Manager only)
export const toggleStaffStatus = async (req, res, next) => {
  try {
    const staffId = req.params.id;
    const restaurantId = req.user.restaurantId;
    const staff = await ManagerService.toggleStaffStatus(staffId, restaurantId);

    res.status(200).json({
      status: 'success',
      message: 'Staff status updated successfully',
      data: {
        staff
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all menu items
// @route   GET /api/v1/manager/menu
// @access  Private (Manager only)
export const getMenuItems = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const menuItems = await ManagerService.getMenuItems(restaurantId);

    res.status(200).json({
      status: 'success',
      count: menuItems.length,
      data: {
        menuItems
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new menu item
// @route   POST /api/v1/manager/menu
// @access  Private (Manager only)
export const createMenuItem = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const menuItem = await ManagerService.createMenuItem(req.body, restaurantId);

    res.status(201).json({
      status: 'success',
      message: 'Menu item created successfully',
      data: {
        menuItem
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update menu item
// @route   PUT /api/v1/manager/menu/:id
// @access  Private (Manager only)
export const updateMenuItem = async (req, res, next) => {
  try {
    const menuItemId = req.params.id;
    const restaurantId = req.user.restaurantId;
    const menuItem = await ManagerService.updateMenuItem(menuItemId, req.body, restaurantId);

    res.status(200).json({
      status: 'success',
      message: 'Menu item updated successfully',
      data: {
        menuItem
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete menu item
// @route   DELETE /api/v1/manager/menu/:id
// @access  Private (Manager only)
export const deleteMenuItem = async (req, res, next) => {
  try {
    const menuItemId = req.params.id;
    const restaurantId = req.user.restaurantId;
    const result = await ManagerService.deleteMenuItem(menuItemId, restaurantId);

    res.status(200).json({
      status: 'success',
      message: result.message,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all orders
// @route   GET /api/v1/manager/orders
// @access  Private (Manager only)
export const getOrders = async (req, res, next) => {
  try {
    const { status, date, page = 1, limit = 20 } = req.query;
    const restaurantId = req.user.restaurantId;
    const filters = { status, date, page, limit };
    
    const result = await ManagerService.getOrders(restaurantId, filters);

    res.status(200).json({
      status: 'success',
      count: result.orders.length,
      pagination: result.pagination,
      data: {
        orders: result.orders
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get business reports
// @route   GET /api/v1/manager/reports
// @access  Private (Manager only)
export const getReports = async (req, res, next) => {
  try {
    const { period = 'today' } = req.query;
    const restaurantId = req.user.restaurantId;
    
    const reportData = await ManagerService.getReports(restaurantId, period);

    res.status(200).json({
      status: 'success',
      data: reportData
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get restaurant settings
// @route   GET /api/v1/manager/settings
// @access  Private (Manager only)
export const getRestaurantSettings = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const restaurant = await RestaurantService.getById(restaurantId);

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
// @route   PUT /api/v1/manager/settings
// @access  Private (Manager only)
export const updateRestaurantSettings = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const restaurant = await RestaurantService.update(restaurantId, req.body);

    res.status(200).json({
      status: 'success',
      message: 'Restaurant settings updated successfully',
      data: {
        restaurant
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new restaurant
// @route   POST /api/v1/manager/restaurants
// @access  Private (Manager only)
export const createRestaurant = async (req, res, next) => {
  try {
    const restaurant = await RestaurantService.createRestaurant(req.body);

    res.status(201).json({
      status: 'success',
      message: 'Restaurant created successfully',
      data: {
        restaurant
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle menu item availability
// @route   PATCH /api/v1/manager/menu/:id/toggle-availability
// @access  Private (Manager only)
export const toggleMenuItemAvailability = async (req, res, next) => {
  try {
    const menuItem = await RestaurantService.toggleMenuItemAvailability(
      req.params.id,
      req.user.restaurantId
    );

    res.status(200).json({
      status: 'success',
      message: 'Menu item availability updated successfully',
      data: {
        menuItem
      }
    });
  } catch (error) {
    next(error);
  }
};
