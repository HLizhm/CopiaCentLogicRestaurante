import OrderService from '../services/OrderService.js';
import { orderRealtimeService } from '../realtime/orderRealtimeService.js';
import { sendKitchenPrint } from '../realtime/printManager.js';

/**
 * @desc    Calcular costo de menú personalizado
 * @route   POST /api/v1/orders/calculate-custom-cost
 * @access  Privado (Todo el personal)
 */
export const calculateCustomMenuCost = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const { ingredients } = req.body;

    const result = await OrderService.calculateCustomMenuCost(restaurantId, ingredients);

    res.status(200).json({
      status: 'success',
      data: {
        totalCost: result.totalCost,
        breakdown: result.breakdown,
        summary: result.summary
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Obtener ingredientes disponibles
 * @route   GET /api/v1/orders/available-ingredients
 * @access  Privado (Todo el personal)
 */
export const getAvailableIngredients = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const { category, search } = req.query;

    const result = await OrderService.getAvailableIngredients(restaurantId, { category, search });

    res.status(200).json({
      status: 'success',
      count: result.length,
      data: {
        ingredients: result
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Crear menú personalizado
 * @route   POST /api/v1/orders/custom-menu
 * @access  Privado (Solo mesero)
 */
export const createCustomMenu = async (req, res, next) => {
  try {
    if (req.user.role !== 'mesero') {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de mesero.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const customMenuData = {
      ...req.body,
      restaurantId,
      meseroId: req.user._id
    };

    const result = await OrderService.createCustomMenuOrder(customMenuData);
    
    // Notificar creación de orden en tiempo real
    orderRealtimeService.notifyOrderCreated(result.order);

    res.status(201).json({
      status: 'success',
      message: 'Orden de menú personalizado creada exitosamente',
      data: {
        order: result.order,
        totalCost: result.totalCost,
        breakdown: result.breakdown
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Obtener órdenes del restaurante
 * @route   GET /api/v1/orders
 * @access  Privado (Todo el personal)
 */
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

/**
 * @desc    Obtener orden específica
 * @route   GET /api/v1/orders/:id
 * @access  Privado (Todo el personal)
 */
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

/**
 * @desc    Crear nueva orden
 * @route   POST /api/v1/orders
 * @access  Privado (Solo mesero)
 */
export const createOrder = async (req, res, next) => {
  try {
    if (req.user.role !== 'mesero') {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de mesero.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const orderData = {
      ...req.body,
      restaurantId,
      meseroId: req.user._id
    };

    const order = await OrderService.createOrder(orderData);
    
    // Notificar creación de orden en tiempo real
    orderRealtimeService.notifyOrderCreated(order);

    res.status(201).json({
      status: 'success',
      message: 'Orden creada exitosamente',
      data: {
        order
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Actualizar orden
 * @route   PUT /api/v1/orders/:id
 * @access  Privado (Solo meseros)
 */
export const updateOrder = async (req, res, next) => {
  try {
    if (req.user.role !== 'mesero') {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de mesero.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const order = await OrderService.updateOrder(req.params.id, req.body, restaurantId);
    
    // Notificar actualización de orden en tiempo real
    orderRealtimeService.notifyOrderUpdated(order, req.body);

    res.status(200).json({
      status: 'success',
      message: 'Orden actualizada exitosamente',
      data: {
        order
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Cancelar orden
 * @route   DELETE /api/v1/orders/:id
 * @access  Privado (Gerente y mesero)
 */
export const deleteOrder = async (req, res, next) => {
  try {
    if (!['gerente', 'mesero'].includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de gerente o mesero.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const order = await OrderService.cancelOrder(req.params.id, restaurantId);
    
    // Notificar cancelación de orden en tiempo real
    orderRealtimeService.notifyOrderCancelled(order, req.body.reason || 'Cancelada por el personal');

    res.status(200).json({
      status: 'success',
      message: 'Orden cancelada exitosamente'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Actualizar estado de orden
 * @route   PATCH /api/v1/orders/:id/status
 * @access  Privado (Todo el personal)
 */
export const updateOrderStatus = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const { status } = req.body;
    
    const order = await OrderService.updateOrderStatus(req.params.id, status, restaurantId);
    
    // Notificar cambio de estado en tiempo real
    orderRealtimeService.notifyOrderStatusChanged(order, order.status, status);
    
    // Si la orden se confirma, enviar a imprimir a cocina
    if (status === 'confirmada') {
      await sendKitchenPrint(order);
      orderRealtimeService.notifyOrderConfirmed(order);
    }
    
    // Si la orden se completa, notificar
    if (status === 'completada') {
      orderRealtimeService.notifyOrderCompleted(order);
    }

    res.status(200).json({
      status: 'success',
      message: 'Estado de la orden actualizado exitosamente',
      data: {
        order
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Agregar elemento a la orden
 * @route   POST /api/v1/orders/:id/items
 * @access  Privado (Solo meseros)
 */
export const addOrderItem = async (req, res, next) => {
  try {
    if (req.user.role !== 'mesero') {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de mesero.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const order = await OrderService.addOrderItem(req.params.id, req.body, restaurantId);
    
    // Notificar nuevo item agregado en tiempo real
    orderRealtimeService.notifyItemAdded(order, req.body);
    
    // Si la orden está confirmada, enviar nueva impresión a cocina
    if (order.status === 'confirmada') {
      await sendKitchenPrint(order);
    }

    res.status(200).json({
      status: 'success',
      message: 'Item agregado a la orden exitosamente',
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
    if (req.user.role !== 'mesero') {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de mesero.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const oldOrder = await OrderService.getOrderById(req.params.id, restaurantId);
    const oldItem = oldOrder.items.find(item => item._id.toString() === req.params.itemId);
    
    const order = await OrderService.updateOrderItem(
      req.params.id, 
      req.params.itemId, 
      req.body, 
      restaurantId
    );
    
    // Notificar modificación de item en tiempo real
    orderRealtimeService.notifyItemModified(order, req.body, oldItem);

    res.status(200).json({
      status: 'success',
      message: 'Elemento de la orden actualizado exitosamente',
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
    if (req.user.role !== 'mesero') {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de mesero.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const oldOrder = await OrderService.getOrderById(req.params.id, restaurantId);
    const removedItem = oldOrder.items.find(item => item._id.toString() === req.params.itemId);
    
    const order = await OrderService.removeOrderItem(
      req.params.id, 
      req.params.itemId, 
      restaurantId
    );
    
    // Notificar item removido en tiempo real
    orderRealtimeService.notifyItemRemoved(order, removedItem);

    res.status(200).json({
      status: 'success',
      message: 'Item borrado de la orden exitosamente',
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

/**
 * @desc    Confirmar orden y enviar a cocina
 * @route   PATCH /api/v1/orders/:id/confirm
 * @access  Privado (Todo el personal)
 */
export const confirmOrder = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const order = await OrderService.updateOrderStatus(req.params.id, 'confirmada', restaurantId);
    
    // Enviar a imprimir a cocina automáticamente
    await sendKitchenPrint(order);
    
    // Notificar confirmación en tiempo real
    orderRealtimeService.notifyOrderConfirmed(order);

    res.status(200).json({
      status: 'success',
      message: 'Orden confirmada y enviada a cocina',
      data: {
        order
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Actualizar notas de cocina
 * @route   PATCH /api/v1/orders/:id/kitchen-notes
 * @access  Privado (Chef y cocina)
 */
export const updateKitchenNotes = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const { notes } = req.body;
    
    const order = await OrderService.updateOrder(req.params.id, { kitchenNotes: notes }, restaurantId);
    
    // Notificar actualización de cocina en tiempo real
    orderRealtimeService.notifyKitchenUpdate(order, notes);

    res.status(200).json({
      status: 'success',
      message: 'Notas de cocina actualizadas',
      data: {
        order
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Actualizar tiempo estimado
 * @route   PATCH /api/v1/orders/:id/estimated-time
 * @access  Privado (Chef y cocina)
 */
export const updateEstimatedTime = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const { estimatedTime } = req.body;
    
    const order = await OrderService.updateOrder(req.params.id, { estimatedTime }, restaurantId);
    
    // Notificar actualización de tiempo estimado en tiempo real
    orderRealtimeService.notifyEstimatedTimeUpdate(order, estimatedTime);

    res.status(200).json({
      status: 'success',
      message: 'Tiempo estimado actualizado',
      data: {
        order
      }
    });
  } catch (error) {
    next(error);
  }
};
