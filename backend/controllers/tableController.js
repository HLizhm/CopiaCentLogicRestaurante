import TableService from '../services/TableService.js';

// @desc    Obtener todas las mesas del restaurante
// @route   GET /api/v1/tables
// @access  Privado (Todo el personal)
export const getTables = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const { status, capacity } = req.query;
    const filters = {};
    
    if (status) filters.status = status;
    if (capacity) filters.capacity = { $gte: parseInt(capacity) };
    
    const tables = await TableService.getTablesByRestaurant(restaurantId, filters);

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

// @desc    Obtener una mesa específica
// @route   GET /api/v1/tables/:id
// @access  Privado (Todo el personal)
export const getTable = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const table = await TableService.getTableById(req.params.id, restaurantId);

    res.status(200).json({
      status: 'success',
      data: {
        table
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Crear nueva mesa
// @route   POST /api/v1/tables
// @access  Privado (Solo manager)
export const createTable = async (req, res, next) => {
  try {
    // Check if user is manager
    if (req.user.role !== 'manager') {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied. Manager role required.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const tableData = { ...req.body, restaurantId };
    const table = await TableService.createTable(tableData);

    res.status(201).json({
      status: 'success',
      message: 'Table created successfully',
      data: {
        table
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Actualizar mesa
// @route   PUT /api/v1/tables/:id
// @access  Privado (Solo manager)
export const updateTable = async (req, res, next) => {
  try {
    // Check if user is manager
    if (req.user.role !== 'manager') {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied. Manager role required.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const table = await TableService.updateTable(req.params.id, req.body, restaurantId);

    res.status(200).json({
      status: 'success',
      message: 'Table updated successfully',
      data: {
        table
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Eliminar mesa
// @route   DELETE /api/v1/tables/:id
// @access  Privado (Solo manager)
export const deleteTable = async (req, res, next) => {
  try {
    // Check if user is manager
    if (req.user.role !== 'manager') {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied. Manager role required.'
      });
    }

    const restaurantId = req.user.restaurantId;
    await TableService.deleteTable(req.params.id, restaurantId);

    res.status(200).json({
      status: 'success',
      message: 'Table deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Actualizar estado de mesa
// @route   PATCH /api/v1/tables/:id/status
// @access  Privado (Mesero y Manager)
export const updateTableStatus = async (req, res, next) => {
  try {
    // Check if user has permission (waiter or manager)
    if (!['waiter', 'manager'].includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied. Waiter or Manager role required.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const { status, orderId, reservationTime, reservationCustomer } = req.body;
    
    const table = await TableService.updateTableStatus(
      req.params.id, 
      status, 
      { orderId, reservationTime, reservationCustomer },
      restaurantId
    );

    res.status(200).json({
      status: 'success',
      message: 'Table status updated successfully',
      data: {
        table
      }
    });
  } catch (error) {
    next(error);
  }
};
