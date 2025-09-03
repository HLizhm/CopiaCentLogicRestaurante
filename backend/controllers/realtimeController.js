import { websocketManager } from '../realtime/websocketManager.js';
import { systemRealtimeService } from '../realtime/systemRealtimeService.js';

/**
 * @desc    Obtener clientes conectados por WebSocket
 * @route   GET /api/v1/realtime/clients
 * @access  Privado (gerente y admin)
 */
export const getConnectedClients = async (req, res, next) => {
  try {
    if (!['gerente', 'admin'].includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de gerente o admin.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const clients = websocketManager.getConnectedClients(restaurantId);

    res.status(200).json({
      status: 'success',
      count: clients.length,
      data: {
        clients
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Enviar notificación del sistema
 * @route   POST /api/v1/realtime/system-notification
 * @access  Privado (gerente y admin)
 */
export const sendSystemNotification = async (req, res, next) => {
  try {
    if (!['gerente', 'admin'].includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de gerente o admin.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const { level, title, description, actionRequired } = req.body;

    systemRealtimeService.notifyEmergencyAlert(restaurantId, {
      level: level || 'medium',
      title,
      description,
      actionRequired: actionRequired || false
    });

    res.status(200).json({
      status: 'success',
      message: 'Notificación del sistema enviada'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Obtener estadísticas en tiempo real del restaurante
 * @route   GET /api/v1/realtime/stats
 * @access  Privado (Todo el personal)
 */
export const getRealtimeStats = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    
    // Aquí se obtienen las estadísticas reales del restaurante
    // Por ahora enviamos datos de ejemplo
    const statsData = {
      activeOrders: 12,
      tablesOccupied: 8,
      averageOrderTime: 25,
      dailySales: 1250.75,
      topSellingItems: [
        { name: 'Hamburguesa Clásica', quantity: 15 },
        { name: 'Pizza Margherita', quantity: 12 },
        { name: 'Ensalada César', quantity: 8 }
      ]
    };

    // Enviar estadísticas a todos los clientes conectados
    systemRealtimeService.notifyRealtimeStats(restaurantId, statsData);

    res.status(200).json({
      status: 'success',
      data: statsData
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Actualizar display de cocina
 * @route   POST /api/v1/realtime/kitchen-display
 * @access  Privado (chef y cocina)
 */
export const updateKitchenDisplay = async (req, res, next) => {
  try {
    if (!['chef', 'cocina', 'gerente'].includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de chef, cocina o gerente.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const { activeOrders, completedOrders, averageWaitTime } = req.body;

    const displayData = {
      activeOrders: activeOrders || [],
      completedOrders: completedOrders || [],
      averageWaitTime: averageWaitTime || 0
    };

    systemRealtimeService.notifyKitchenDisplayUpdate(restaurantId, displayData);

    res.status(200).json({
      status: 'success',
      message: 'Display de cocina actualizado'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Notificar cambio de estado de mesa
 * @route   POST /api/v1/realtime/table-status
 * @access  Privado (mesero y gerente)
 */
export const notifyTableStatusChange = async (req, res, next) => {
  try {
    if (!['mesero', 'gerente'].includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de mesero o gerente.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const { tableId, oldStatus, newStatus, tableData } = req.body;

    const tableInfo = {
      _id: tableId,
      number: tableData.number,
      capacity: tableData.capacity,
      restaurantId
    };

    systemRealtimeService.notifyTableStatusChange(tableInfo, oldStatus, newStatus);

    res.status(200).json({
      status: 'success',
      message: 'Cambio de estado de mesa notificado'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Notificar alerta de stock de ingredientes
 * @route   POST /api/v1/realtime/ingredient-alert
 * @access  Privado (chef y gerente)
 */
export const notifyIngredientAlert = async (req, res, next) => {
  try {
    if (!['chef', 'gerente', 'admin'].includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de chef, gerente o admin.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const { ingredientData, alertLevel } = req.body;

    const ingredientInfo = {
      ...ingredientData,
      restaurantId
    };

    systemRealtimeService.notifyIngredientStockAlert(ingredientInfo, alertLevel);

    res.status(200).json({
      status: 'success',
      message: 'Alerta de ingrediente enviada'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Test de conexión WebSocket
 * @route   POST /api/v1/realtime/test-connection
 * @access  Privado (Todo el personal)
 */
export const testWebSocketConnection = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const { message } = req.body;

    const testMessage = {
      type: 'test_message',
      data: {
        message: message || 'Prueba de conexión WebSocket',
        from: req.user.email,
        timestamp: new Date().toISOString()
      }
    };

    websocketManager.broadcastToRestaurant(restaurantId, testMessage);

    res.status(200).json({
      status: 'success',
      message: 'Mensaje de prueba enviado a todos los clientes conectados'
    });
  } catch (error) {
    next(error);
  }
};
