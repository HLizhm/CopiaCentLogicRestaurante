import IngredientService from '../services/IngredientService.js';

/**
 * @desc    Obtener todos los ingredientes de un restaurante
 * @route   GET /api/restaurants/:restaurantId/ingredients
 * @access  Privado (Todos los roles)
 */
export const getIngredients = async (req, res, next) => {
  try {
    const { restaurantId } = req.params;
    
    const filters = {
      category: req.query.category,
      isAvailable: req.query.isAvailable === 'true' ? true : req.query.isAvailable === 'false' ? false : undefined,
      isLowStock: req.query.isLowStock === 'true',
      search: req.query.search,
      page: req.query.page,
      limit: req.query.limit
    };

    const result = await IngredientService.getIngredients(restaurantId, filters, req.user.role);

    res.status(200).json({
      status: 'success',
      data: result
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Obtener ingrediente por ID
 * @route   GET /api/restaurants/:restaurantId/ingredients/:id
 * @access  Privado (Todos los roles)
 */
export const getIngredient = async (req, res, next) => {
  try {
    const { restaurantId, id } = req.params;
    
    const ingredient = await IngredientService.getById(id);
    
    if (!ingredient) {
      return res.status(404).json({
        status: 'error',
        message: 'Ingrediente no encontrado'
      });
    }

    if (ingredient.restaurantId.toString() !== restaurantId) {
      return res.status(403).json({
        status: 'error',
        message: 'El ingrediente no pertenece a este restaurante'
      });
    }

    const filteredIngredients = IngredientService.filterIngredientsByRole([ingredient], req.user.role);

    res.status(200).json({
      status: 'success',
      data: filteredIngredients[0]
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Crear nuevo ingrediente
 * @route   POST /api/restaurants/:restaurantId/ingredients
 * @access  Privado (Solo gerente)
 */
export const createIngredient = async (req, res, next) => {
  try {
    const { restaurantId } = req.params;
    
    const ingredientData = {
      ...req.body,
      restaurantId
    };

    const ingredient = await IngredientService.createIngredient(ingredientData, req.user.role);

    res.status(201).json({
      status: 'success',
      message: 'Ingrediente creado exitosamente',
      data: ingredient
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Actualizar ingrediente
 * @route   PUT /api/restaurants/:restaurantId/ingredients/:id
 * @access  Privado (Gerente/Personal con restricciones)
 */
export const updateIngredient = async (req, res, next) => {
  try {
    const { restaurantId, id } = req.params;

    const ingredient = await IngredientService.updateIngredient(
      restaurantId,
      id,
      req.body,
      req.user.role
    );

    res.status(200).json({
      status: 'success',
      message: 'Ingrediente actualizado exitosamente',
      data: ingredient
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Eliminar ingrediente (eliminación suave)
 * @route   DELETE /api/restaurants/:restaurantId/ingredients/:id
 * @access  Privado (Solo gerente)
 */
export const deleteIngredient = async (req, res, next) => {
  try {
    if (req.user.role !== 'gerente') {
      return res.status(403).json({
        status: 'error',
        message: 'Solo gerentes pueden eliminar ingredientes'
      });
    }

    const { restaurantId, id } = req.params;

    const ingredient = await IngredientService.updateIngredient(
      restaurantId,
      id,
      { isActive: false },
      req.user.role
    );

    res.status(200).json({
      status: 'success',
      message: 'Ingrediente eliminado exitosamente',
      data: ingredient
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Obtener ingredientes por categoría
 * @route   GET /api/restaurants/:restaurantId/ingredients/category/:category
 * @access  Privado (Todos los roles)
 */
export const getIngredientsByCategory = async (req, res, next) => {
  try {
    const { restaurantId, category } = req.params;

    const ingredients = await IngredientService.getIngredientsByCategory(
      restaurantId,
      category,
      req.user.role
    );

    res.status(200).json({
      status: 'success',
      data: ingredients
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Actualizar stock de ingrediente
 * @route   PATCH /api/restaurants/:restaurantId/ingredients/:id/stock
 * @access  Privado (Gerente/Mesero)
 */
export const updateIngredientStock = async (req, res, next) => {
  try {
    const { restaurantId, id } = req.params;
    const { quantity, reason } = req.body;

    if (typeof quantity !== 'number') {
      return res.status(400).json({
        status: 'error',
        message: 'La cantidad debe ser un número'
      });
    }

    const ingredient = await IngredientService.updateStock(
      restaurantId,
      id,
      quantity,
      req.user.role,
      reason || 'Ajuste manual'
    );

    res.status(200).json({
      status: 'success',
      message: 'Stock actualizado exitosamente',
      data: ingredient
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Obtener ingredientes con stock bajo
 * @route   GET /api/restaurants/:restaurantId/ingredients/low-stock
 * @access  Privado (Gerente/Mesero)
 */
export const getLowStockIngredients = async (req, res, next) => {
  try {
    const { restaurantId } = req.params;

    const ingredients = await IngredientService.getLowStockIngredients(
      restaurantId,
      req.user.role
    );

    res.status(200).json({
      status: 'success',
      data: ingredients
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Verificar disponibilidad de ingredientes para orden
 * @route   POST /api/restaurants/:restaurantId/ingredients/check-availability
 * @access  Privado (Todos los roles)
 */
export const checkIngredientAvailability = async (req, res, next) => {
  try {
    const { restaurantId } = req.params;
    const { ingredientChecks } = req.body;

    if (!Array.isArray(ingredientChecks)) {
      return res.status(400).json({
        status: 'error',
        message: 'ingredientChecks debe ser un array'
      });
    }

    const availability = await IngredientService.checkOrderAvailability(
      restaurantId,
      ingredientChecks
    );

    res.status(200).json({
      status: 'success',
      data: availability
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Obtener estadísticas de uso de ingredientes
 * @route   GET /api/restaurants/:restaurantId/ingredients/usage-stats
 * @access  Privado (Solo gerente)
 */
export const getIngredientUsageStats = async (req, res, next) => {
  try {
    const { restaurantId } = req.params;
    
    const dateRange = {
      startDate: req.query.startDate,
      endDate: req.query.endDate
    };

    const stats = await IngredientService.getUsageStatistics(
      restaurantId,
      dateRange,
      req.user.role
    );

    res.status(200).json({
      status: 'success',
      data: stats
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Actualización masiva de stocks de ingredientes
 * @route   PATCH /api/restaurants/:restaurantId/ingredients/bulk-stock-update
 * @access  Privado (Solo gerente)
 */
export const bulkUpdateIngredientStock = async (req, res, next) => {
  try {
    if (req.user.role !== 'gerente') {
      return res.status(403).json({
        status: 'error',
        message: 'Solo gerentes pueden actualizar stocks masivamente'
      });
    }

    const { restaurantId } = req.params;
    const { updates } = req.body;

    if (!Array.isArray(updates)) {
      return res.status(400).json({
        status: 'error',
        message: 'Las actualizaciones deben ser un array'
      });
    }

    const results = await IngredientService.processIngredientUsage(restaurantId, updates);

    res.status(200).json({
      status: 'success',
      message: 'Stocks actualizados exitosamente',
      data: results
    });
  } catch (error) {
    next(error);
  }
};
