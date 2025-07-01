import User from '../models/User.js';
import MenuItem from '../models/MenuItem.js';
import Order from '../models/Order.js';
import Restaurant from '../models/Restaurant.js';

// @desc    Get manager dashboard data
// @route   GET /api/v1/manager/dashboard
// @access  Private (Manager only)
export const getDashboard = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Get today's orders
    const todayOrders = await Order.find({
      restaurantId,
      createdAt: { $gte: today }
    });

    // Calculate metrics
    const totalOrders = todayOrders.length;
    const totalRevenue = todayOrders.reduce((sum, order) => sum + order.total, 0);
    
    // Get active staff count
    const activeStaff = await User.countDocuments({
      restaurantId,
      isActive: true,
      role: { $in: ['cashier', 'waiter'] }
    });

    // Get restaurant with tables
    const restaurant = await Restaurant.findById(restaurantId);
    const occupiedTables = restaurant.tables.filter(table => table.status === 'occupied').length;

    // Get recent orders
    const recentOrders = await Order.find({ restaurantId })
      .populate('waiterId', 'name')
      .populate('items.menuItem', 'name')
      .sort({ createdAt: -1 })
      .limit(10);

    res.status(200).json({
      status: 'success',
      data: {
        metrics: {
          totalOrders,
          totalRevenue,
          activeStaff,
          occupiedTables,
          totalTables: restaurant.tables.length
        },
        recentOrders
      }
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
    const staff = await User.find({
      restaurantId: req.user.restaurantId,
      role: { $in: ['cashier', 'waiter'] }
    }).select('-password');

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
    const { name, email, password, role } = req.body;

    // Add restaurant ID from authenticated manager
    req.body.restaurantId = req.user.restaurantId;

    // Validate role
    if (!['cashier', 'waiter'].includes(role)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid role. Must be cashier or waiter'
      });
    }

    const staff = await User.create(req.body);

    res.status(201).json({
      status: 'success',
      message: 'Staff member created successfully',
      data: {
        staff: {
          id: staff._id,
          name: staff.name,
          email: staff.email,
          role: staff.role,
          isActive: staff.isActive
        }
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
    const staff = await User.findOneAndUpdate(
      { 
        _id: req.params.id, 
        restaurantId: req.user.restaurantId,
        role: { $in: ['cashier', 'waiter'] }
      },
      req.body,
      {
        new: true,
        runValidators: true
      }
    ).select('-password');

    if (!staff) {
      return res.status(404).json({
        status: 'error',
        message: 'Staff member not found'
      });
    }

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
    const staff = await User.findOneAndDelete({
      _id: req.params.id,
      restaurantId: req.user.restaurantId,
      role: { $in: ['cashier', 'waiter'] }
    });

    if (!staff) {
      return res.status(404).json({
        status: 'error',
        message: 'Staff member not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Staff member deleted successfully',
      data: {}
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
