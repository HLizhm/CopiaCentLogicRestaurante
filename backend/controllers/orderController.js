import OrderService from '../services/OrderService.js';

// @desc    Obtener todas las órdenes del restaurante
// @route   GET /api/v1/orders
// @access  Privado (Todo el personal)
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

    const orders = await OrderService.getOrdersByRestaurant(restaurantId, filters);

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

// @desc    Obtener una orden específica
// @route   GET /api/v1/orders/:id
// @access  Privado (Todo el personal)
export const getOrder = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const order = await OrderService.getOrderById(req.params.id, restaurantId);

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

// @desc    Crear nueva orden
// @route   POST /api/v1/orders
// @access  Privado (Solo meseros)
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

// @desc    Actualizar orden
// @route   PUT /api/v1/orders/:id
// @access  Privado (Solo meseros)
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

// @desc    Cancelar orden
// @route   DELETE /api/v1/orders/:id
// @access  Privado (Gerente y meseros)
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
    await OrderService.cancelOrder(req.params.id, restaurantId);

    res.status(200).json({
      status: 'success',
      message: 'Order cancelled successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Actualizar estado de orden
// @route   PATCH /api/v1/orders/:id/status
// @access  Privado (Todo el personal)
export const updateOrderStatus = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const { status } = req.body;
    
    const order = await OrderService.updateOrderStatus(req.params.id, status, restaurantId);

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

// @desc    Agregar elemento a la orden
// @route   POST /api/v1/orders/:id/items
// @access  Privado (Solo meseros)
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

// @desc    Actualizar elemento de orden
// @route   PUT /api/v1/orders/:id/items/:itemId
// @access  Privado (Solo meseros)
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

// @desc    Eliminar elemento de la orden
// @route   DELETE /api/v1/orders/:id/items/:itemId
// @access  Privado (Solo meseros)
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

// @desc    Obtener órdenes de una mesa específica
// @route   GET /api/v1/orders/table/:tableId
// @access  Privado (Todo el personal)
export const getOrdersByTable = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const orders = await OrderService.getOrdersByTable(req.params.tableId, restaurantId);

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

// @desc    Obtener todas las órdenes activas
// @route   GET /api/v1/orders/active
// @access  Privado (Todo el personal)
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
