import WaiterService from '../services/WaiterService.js';

// @desc    Get waiter dashboard data
// @route   GET /api/v1/waiter/dashboard
// @access  Private (Waiter only)
export const getDashboard = async (req, res, next) => {
  try {
    const waiterId = req.user.id;
    const restaurantId = req.user.restaurantId;
    const data = await WaiterService.getDashboardData(waiterId, restaurantId);

    res.status(200).json({
      status: 'success',
      data
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get tables assigned to the waiter
// @route   GET /api/v1/waiter/tables
// @access  Private (Waiter/Manager only)
export const getMyTables = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const waiterId = req.user.id;
    const tables = await WaiterService.getTableStatus(restaurantId, waiterId);

    res.status(200).json({
      status: 'success',
      count: tables.length,
      data: {
        tables
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get menu items available for ordering
// @route   GET /api/v1/waiter/menu
// @access  Private (Waiter/Manager only)
export const getMenu = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const filters = req.query;
    const menuItems = await WaiterService.getMenuItems(restaurantId, filters);

    // Group by category
    const groupedMenu = menuItems.reduce((acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = [];
      }
      acc[item.category].push(item);
      return acc;
    }, {});

    res.status(200).json({
      status: 'success',
      count: menuItems.length,
      data: {
        menuItems: groupedMenu
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get orders assigned to the waiter
// @route   GET /api/v1/waiter/orders
// @access  Private (Waiter/Manager only)
export const getMyOrders = async (req, res, next) => {
  try {
    const waiterId = req.user.id;
    const filters = req.query;
    const orders = await WaiterService.getMyOrders(waiterId, filters);

    res.status(200).json({
      status: 'success',
      count: orders.length,
      data: {
        orders
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Take a new order
// @route   POST /api/v1/waiter/orders
// @access  Private (Waiter/Manager only)
export const takeOrder = async (req, res, next) => {
  try {
    const waiterId = req.user.id;
    const restaurantId = req.user.restaurantId;
    const order = await WaiterService.createOrder(req.body, waiterId, restaurantId);

    res.status(201).json({
      status: 'success',
      message: 'Order created successfully',
      data: {
        order
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update order status
// @route   PUT /api/v1/waiter/orders/:orderId/status
// @access  Private (Waiter/Manager only)
export const updateOrderStatus = async (req, res, next) => {
  try {
    const orderId = req.params.orderId;
    const status = req.body.status;
    const waiterId = req.user.id;
    const restaurantId = req.user.restaurantId;

    const order = await WaiterService.updateOrderStatus(orderId, status, waiterId, restaurantId);

    res.status(200).json({
      status: 'success',
      message: 'Order status updated successfully',
      data: {
        order
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get order details
// @route   GET /api/v1/waiter/orders/:orderId
// @access  Private (Waiter only)
export const getOrderDetails = async (req, res, next) => {
  try {
    const orderId = req.params.orderId;
    const waiterId = req.user.id;
    const order = await WaiterService.getOrderDetails(orderId, waiterId);

    res.status(200).json({
      status: 'success',
      data: {
        order
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add items to existing order
// @route   POST /api/v1/waiter/orders/:orderId/items
// @access  Private (Waiter only)
export const addItemsToOrder = async (req, res, next) => {
  try {
    const orderId = req.params.orderId;
    const newItems = req.body.items;
    const waiterId = req.user.id;
    const restaurantId = req.user.restaurantId;

    const order = await WaiterService.addItemsToOrder(orderId, newItems, waiterId, restaurantId);

    res.status(200).json({
      status: 'success',
      message: 'Items added to order successfully',
      data: {
        order
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Send notification to kitchen
// @route   POST /api/v1/waiter/kitchen/notify
// @access  Private (Waiter/Manager only)
export const notifyKitchen = async (req, res, next) => {
  try {
    const { orderId, message, priority = 'normal' } = req.body;

    // Verify order exists and belongs to this waiter
    const order = await Order.findOne({
      _id: orderId,
      restaurantId: req.user.restaurantId,
      waiterId: req.user.id
    });

    if (!order) {
      return res.status(404).json({
        status: 'error',
        message: 'Order not found'
      });
    }

    // In a real application, this would send a notification to the kitchen
    // For now, just log the notification
    const notification = {
      orderId,
      orderNumber: order.orderNumber,
      tableNumber: order.tableNumber,
      waiter: req.user.name,
      message,
      priority,
      timestamp: new Date()
    };

    res.status(200).json({
      status: 'success',
      message: 'Kitchen notification sent successfully',
      data: {
        notification
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get table status
// @route   GET /api/v1/waiter/tables/:tableNumber/status
// @access  Private (Waiter/Manager only)
export const getTableStatus = async (req, res, next) => {
  try {
    const { tableNumber } = req.params;
    
    const restaurant = await Restaurant.findById(req.user.restaurantId);
    const table = restaurant.tables.find(t => t.number === parseInt(tableNumber));
    
    if (!table) {
      return res.status(404).json({
        status: 'error',
        message: 'Table not found'
      });
    }

    // Get current order for this table if any
    const currentOrder = await Order.findOne({
      restaurantId: req.user.restaurantId,
      tableNumber: parseInt(tableNumber),
      status: { $in: ['pending', 'preparing', 'ready'] }
    }).populate('waiterId', 'name');

    res.status(200).json({
      status: 'success',
      data: {
        table: {
          number: table.number,
          capacity: table.capacity,
          status: table.status,
          location: table.location
        },
        currentOrder
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update table status
// @route   PUT /api/v1/waiter/tables/:tableNumber/status
// @access  Private (Waiter/Manager only)
export const updateTableStatus = async (req, res, next) => {
  try {
    const { tableNumber } = req.params;
    const { status } = req.body;
    
    const restaurant = await Restaurant.findById(req.user.restaurantId);
    const table = restaurant.tables.find(t => t.number === parseInt(tableNumber));
    
    if (!table) {
      return res.status(404).json({
        status: 'error',
        message: 'Table not found'
      });
    }

    table.status = status;
    await restaurant.save();

    res.status(200).json({
      status: 'success',
      message: 'Table status updated successfully',
      data: {
        table: {
          number: table.number,
          capacity: table.capacity,
          status: table.status,
          location: table.location
        }
      }
    });
  } catch (error) {
    next(error);
  }
};
