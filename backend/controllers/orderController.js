import OrderService from '../services/OrderService.js';

// @desc    Get all orders for restaurant
// @route   GET /api/v1/orders
// @access  Private (All staff)
export const getOrders = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const { status, tableId, date } = req.query;
    
    const filters = {};
    if (status) filters.status = status;
    if (tableId) filters.tableId = tableId;
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(startDate);
      endDate.setDate(endDate.getDate() + 1);
      filters.orderTime = { $gte: startDate, $lt: endDate };
    }

    const result = await OrderService.getOrders(restaurantId, filters);
    const orders = result.orders;

    res.status(200).json({
      status: 'success',
      count: orders.length,
      pagination: result.pagination,
      data: {
        orders
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get a specific order
// @route   GET /api/v1/orders/:id
// @access  Private (All staff)
export const getOrder = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const order = await OrderService.getOrderDetails(restaurantId, req.params.id, req.user.role, req.user._id);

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

// @desc    Create new order
// @route   POST /api/v1/orders
// @access  Private (Waiter only)
export const createOrder = async (req, res, next) => {
  try {
    // Check if user is waiter
    if (req.user.role !== 'waiter') {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied. Waiter role required.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const orderData = {
      ...req.body,
      restaurantId,
      waiterId: req.user._id
    };

    const order = await OrderService.createOrder(orderData);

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

// @desc    Update order
// @route   PUT /api/v1/orders/:id
// @access  Private (Waiter only)
export const updateOrder = async (req, res, next) => {
  try {
    // Check if user is waiter
    if (req.user.role !== 'waiter') {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied. Waiter role required.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const order = await OrderService.updateOrder(req.params.id, req.body, restaurantId);

    res.status(200).json({
      status: 'success',
      message: 'Order updated successfully',
      data: {
        order
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Cancel order
// @route   DELETE /api/v1/orders/:id
// @access  Private (Manager and Waiter)
export const deleteOrder = async (req, res, next) => {
  try {
    // Check if user has permission
    if (!['manager', 'waiter'].includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied. Manager or Waiter role required.'
      });
    }

    const restaurantId = req.user.restaurantId;
    await OrderService.cancelOrder(restaurantId, req.params.id, req.user.role, req.user._id, req.body.reason || 'Cancelled by staff');

    res.status(200).json({
      status: 'success',
      message: 'Order cancelled successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update order status
// @route   PATCH /api/v1/orders/:id/status
// @access  Private (All staff)
export const updateOrderStatus = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const { status } = req.body;
    
    const order = await OrderService.updateOrderStatus(restaurantId, req.params.id, status, req.user.role, req.user._id);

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

// @desc    Add item to order
// @route   POST /api/v1/orders/:id/items
// @access  Private (Waiter only)
export const addOrderItem = async (req, res, next) => {
  try {
    // Check if user is waiter
    if (req.user.role !== 'waiter') {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied. Waiter role required.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const order = await OrderService.addOrderItem(req.params.id, req.body, restaurantId);

    res.status(200).json({
      status: 'success',
      message: 'Item added to order successfully',
      data: {
        order
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update order item
// @route   PUT /api/v1/orders/:id/items/:itemId
// @access  Private (Waiter only)
export const updateOrderItem = async (req, res, next) => {
  try {
    // Check if user is waiter
    if (req.user.role !== 'waiter') {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied. Waiter role required.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const order = await OrderService.updateOrderItem(
      req.params.id, 
      req.params.itemId, 
      req.body, 
      restaurantId
    );

    res.status(200).json({
      status: 'success',
      message: 'Order item updated successfully',
      data: {
        order
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove item from order
// @route   DELETE /api/v1/orders/:id/items/:itemId
// @access  Private (Waiter only)
export const removeOrderItem = async (req, res, next) => {
  try {
    // Check if user is waiter
    if (req.user.role !== 'waiter') {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied. Waiter role required.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const order = await OrderService.removeOrderItem(
      req.params.id, 
      req.params.itemId, 
      restaurantId
    );

    res.status(200).json({
      status: 'success',
      message: 'Item removed from order successfully',
      data: {
        order
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get orders for a specific table
// @route   GET /api/v1/orders/table/:tableId
// @access  Private (All staff)
export const getOrdersByTable = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const orders = await OrderService.getOrdersByTable(restaurantId, req.params.tableId);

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

// @desc    Get all active orders
// @route   GET /api/v1/orders/active
// @access  Private (All staff)
export const getActiveOrders = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const orders = await OrderService.getActiveOrders(restaurantId);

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
