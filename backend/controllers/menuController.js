import MenuService from '../services/MenuService.js';

// @desc    Obtener todos los elementos del menú para el restaurante
// @route   GET /api/v1/menu
// @access  Privado (Todo el personal)
export const getMenuItems = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const { category, available } = req.query;
    
    const filters = {};
    if (category) filters.category = category;
    if (available !== undefined) filters.available = available === 'true';

    const menuItems = await MenuService.getMenuItems(restaurantId, filters);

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

// @desc    Obtener un elemento específico del menú
// @route   GET /api/v1/menu/:id
// @access  Privado (Todo el personal)
export const getMenuItem = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const menuItem = await MenuService.getMenuItemById(req.params.id, restaurantId);

    res.status(200).json({
      status: 'success',
      data: {
        menuItem
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Crear nuevo elemento del menú
// @route   POST /api/v1/menu
// @access  Privado (Solo gerente)
export const createMenuItem = async (req, res, next) => {
  try {
    // Check if user is manager
    if (req.user.role !== 'gerente') {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de gerente.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const menuItemData = { ...req.body, restaurantId };
    const menuItem = await MenuService.createMenuItem(menuItemData);

    res.status(201).json({
      status: 'success',
      message: 'Elemento del menú creado exitosamente',
      data: {
        menuItem
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Actualizar elemento del menú
// @route   PUT /api/v1/menu/:id
// @access  Privado (Solo gerente)
export const updateMenuItem = async (req, res, next) => {
  try {
    // Check if user is manager
    if (req.user.role !== 'gerente') {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de gerente.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const menuItem = await MenuService.updateMenuItem(req.params.id, req.body, restaurantId);

    res.status(200).json({
      status: 'success',
      message: 'Elemento del menú actualizado exitosamente',
      data: {
        menuItem
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Eliminar elemento del menú
// @route   DELETE /api/v1/menu/:id
// @access  Privado (Solo gerente)
export const deleteMenuItem = async (req, res, next) => {
  try {
    // Check if user is manager
    if (req.user.role !== 'gerente') {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de gerente.'
      });
    }

    const restaurantId = req.user.restaurantId;
    await MenuService.deleteMenuItem(req.params.id, restaurantId);

    res.status(200).json({
      status: 'success',
      message: 'Elemento del menú eliminado exitosamente'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update menu item availability
// @route   PATCH /api/v1/menu/:id/availability
// @access  Private (Manager and Waiter)
export const updateMenuItemAvailability = async (req, res, next) => {
  try {
    // Check if user has permission (manager or waiter)
    if (!['gerente', 'mesero'].includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de gerente o mesero.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const { available } = req.body;
    
    const menuItem = await MenuService.updateAvailability(req.params.id, available, restaurantId);

    res.status(200).json({
      status: 'success',
      message: 'Disponibilidad del elemento del menú actualizada exitosamente',
      data: {
        menuItem
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Obtener categorías del menú
// @route   GET /api/v1/menu/categories
// @access  Privado (Todo el personal)
export const getMenuCategories = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const categories = await MenuService.getCategories(restaurantId);

    res.status(200).json({
      status: 'success',
      count: categories.length,
      data: {
        categories
      }
    });
  } catch (error) {
    next(error);
  }
};