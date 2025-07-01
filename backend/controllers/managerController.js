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
    const menuItems = await MenuItem.find({
      restaurantId: req.user.restaurantId
    });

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
    req.body.restaurantId = req.user.restaurantId;

    const menuItem = await MenuItem.create(req.body);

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
    const menuItem = await MenuItem.findOneAndUpdate(
      { 
        _id: req.params.id, 
        restaurantId: req.user.restaurantId 
      },
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!menuItem) {
      return res.status(404).json({
        status: 'error',
        message: 'Menu item not found'
      });
    }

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
    const menuItem = await MenuItem.findOneAndDelete({
      _id: req.params.id,
      restaurantId: req.user.restaurantId
    });

    if (!menuItem) {
      return res.status(404).json({
        status: 'error',
        message: 'Menu item not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Menu item deleted successfully',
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
    
    let query = { restaurantId: req.user.restaurantId };
    
    if (status) {
      query.status = status;
    }
    
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      query.createdAt = { $gte: startDate, $lt: endDate };
    }

    const orders = await Order.find(query)
      .populate('waiterId', 'name')
      .populate('items.menuItem', 'name price')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Order.countDocuments(query);

    res.status(200).json({
      status: 'success',
      count: orders.length,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      },
      data: {
        orders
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
    
    let startDate, endDate;
    const now = new Date();
    
    switch (period) {
      case 'today':
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        endDate = new Date(startDate);
        endDate.setDate(endDate.getDate() + 1);
        break;
      case 'week':
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7);
        endDate = now;
        break;
      case 'month':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        endDate = new Date(now.getFullYear(), now.getMonth() + 1, 1);
        break;
      case 'year':
        startDate = new Date(now.getFullYear(), 0, 1);
        endDate = new Date(now.getFullYear() + 1, 0, 1);
        break;
      default:
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        endDate = new Date(startDate);
        endDate.setDate(endDate.getDate() + 1);
    }

    // Get orders for the period
    const orders = await Order.find({
      restaurantId,
      createdAt: { $gte: startDate, $lt: endDate },
      isPaid: true
    }).populate('items.menuItem', 'name category');

    // Calculate metrics
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    const totalOrders = orders.length;
    const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

    // Top selling items
    const itemSales = {};
    orders.forEach(order => {
      order.items.forEach(item => {
        const itemName = item.menuItem.name;
        if (!itemSales[itemName]) {
          itemSales[itemName] = { quantity: 0, revenue: 0 };
        }
        itemSales[itemName].quantity += item.quantity;
        itemSales[itemName].revenue += item.price * item.quantity;
      });
    });

    const topItems = Object.entries(itemSales)
      .map(([name, data]) => ({ name, ...data }))
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 10);

    res.status(200).json({
      status: 'success',
      data: {
        period,
        dateRange: { startDate, endDate },
        metrics: {
          totalRevenue,
          totalOrders,
          averageOrderValue
        },
        topSellingItems: topItems
      }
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
    const restaurant = await Restaurant.findById(req.user.restaurantId);

    if (!restaurant) {
      return res.status(404).json({
        status: 'error',
        message: 'Restaurant not found'
      });
    }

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
    const restaurant = await Restaurant.findByIdAndUpdate(
      req.user.restaurantId,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!restaurant) {
      return res.status(404).json({
        status: 'error',
        message: 'Restaurant not found'
      });
    }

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
