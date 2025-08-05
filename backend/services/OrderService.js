import BaseService from './BaseService.js';
import OrderRepository from '../repositories/OrderRepository.js';
import MenuItemRepository from '../repositories/MenuItemRepository.js';
import IngredientRepository from '../repositories/IngredientRepository.js';

/**
 * Servicio de Órdenes
 * Maneja la lógica de negocio relacionada con órdenes y permisos basados en roles
 */
class OrderService extends BaseService {
  constructor() {
    super(OrderRepository);
    this.menuItemRepository = MenuItemRepository;
    this.ingredientRepository = IngredientRepository;
  }

  /**
   * Obtener órdenes con filtrado basado en rol
   * @param {String} restaurantId - ID del restaurante
   * @param {Object} filters - Opciones de filtro
   * @returns {Promise<Object>} Órdenes con paginación
   */
  async getOrders(restaurantId, filters = {}) {
    try {
      const { status, tableNumber, waiterId, page = 1, limit = 20 } = filters;
      
      let criteria = { restaurantId };
      
      if (status) {
        this._validateOrderStatus(status);
        criteria.status = status;
      }
      if (tableNumber) criteria.tableNumber = tableNumber;
      if (waiterId) criteria.waiterId = waiterId;

      const options = {
        sort: { createdAt: -1 },
        limit: parseInt(limit),
        skip: (parseInt(page) - 1) * parseInt(limit)
      };

      const orders = await this.repository.findByRestaurant(restaurantId, criteria, options);
      const total = await this.repository.countDocuments({ restaurantId, ...criteria });

      return {
        orders,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit))
        }
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Crear nueva orden con soporte para personalización de ingredientes
   * @param {Object} orderData - Datos de la orden
   * @returns {Promise<Object>} Orden creada
   */
  async createOrder(orderData) {
    try {
      const { items, tableNumber, restaurantId, waiterId, notes } = orderData;

      if (!items || !Array.isArray(items) || items.length === 0) {
        throw this.createError('La orden debe contener al menos un elemento', 400, 'ValidationError');
      }

      if (!tableNumber) {
        throw this.createError('El número de mesa es obligatorio', 400, 'ValidationError');
      }

      let total = 0;
      const validatedItems = [];

      for (const item of items) {
        const menuItem = await this.menuItemRepository.findById(item.menuItemId);
        
        if (!menuItem) {
          throw this.createError(`Elemento del menú ${item.menuItemId} no encontrado`, 404, 'NotFoundError');
        }

        if (menuItem.restaurantId.toString() !== restaurantId) {
          throw this.createError('El elemento del menú no pertenece a este restaurante', 403, 'AuthorizationError');
        }

        if (!menuItem.isAvailable) {
          throw this.createError(`El elemento del menú ${menuItem.name} no está disponible`, 400, 'ValidationError');
        }

        const basePrice = menuItem.calculatedPrice || menuItem.basePrice || 0;
        
        let customIngredients = [];
        let priceAdjustment = 0;

        if (item.customIngredients && Array.isArray(item.customIngredients)) {
          for (const customIng of item.customIngredients) {
            this._validateIngredientAction(customIng.action);
            
            const ingredient = await this.ingredientRepository.findById(customIng.ingredientId);
            
            if (!ingredient) {
              throw this.createError(`Ingrediente ${customIng.ingredientId} no encontrado`, 404, 'NotFoundError');
            }

            if (ingredient.restaurantId.toString() !== restaurantId) {
              throw this.createError('El ingrediente no pertenece a este restaurante', 403, 'AuthorizationError');
            }

            if (!ingredient.isAvailable) {
              throw this.createError(`El ingrediente ${ingredient.name} no está disponible`, 400, 'ValidationError');
            }

            if (['agregar', 'extra'].includes(customIng.action)) {
              const requiredQuantity = customIng.quantity || 1;
              if (ingredient.stockQuantity < requiredQuantity) {
                throw this.createError(`Stock insuficiente para ${ingredient.name}. Disponible: ${ingredient.stockQuantity}, Requerido: ${requiredQuantity}`, 400, 'ValidationError');
              }
            }

            let adjustment = 0;
            if (customIng.action === 'agregar' || customIng.action === 'extra') {
              adjustment = ingredient.basePrice * (customIng.quantity || 1) * 0.5;
            } else if (customIng.action === 'sustituir') {
              if (customIng.substituteWith) {
                const substituteIngredient = await this.ingredientRepository.findById(customIng.substituteWith);
                if (substituteIngredient && substituteIngredient.isAvailable) {
                  adjustment = (substituteIngredient.basePrice - ingredient.basePrice) * (customIng.quantity || 1);
                }
              }
            }

            customIngredients.push({
              ingredient: ingredient._id,
              action: customIng.action,
              quantity: customIng.quantity || 1,
              substituteWith: customIng.substituteWith || null,
              priceAdjustment: adjustment,
              notes: customIng.notes || ''
            });

            priceAdjustment += adjustment;
          }
        }

        const quantity = parseInt(item.quantity) || 1;
        const finalPrice = Math.round((basePrice + priceAdjustment) * 100) / 100;
        const itemTotal = finalPrice * quantity;
        total += itemTotal;

        validatedItems.push({
          menuItem: menuItem._id,
          quantity,
          basePrice,
          finalPrice,
          customIngredients,
          specialInstructions: item.specialInstructions || ''
        });
      }

      const order = await this.repository.create({
        restaurantId,
        waiterId,
        tableNumber,
        items: validatedItems,
        total,
        notes: notes || '',
        status: 'pendiente'
      });

      await this.processIngredientUsage(order.items);

      return await this.repository.findById(order._id, 'waiterId items.menuItem items.customIngredients.ingredient');
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Procesar uso de ingredientes para una orden
   * @param {Array} orderItems - Elementos de orden con ingredientes personalizados
   * @returns {Promise<void>}
   */
  async processIngredientUsage(orderItems) {
    const ingredientUsage = [];

    for (const item of orderItems) {
      if (item.customIngredients && item.customIngredients.length > 0) {
        for (const customIng of item.customIngredients) {
          if (['agregar', 'extra'].includes(customIng.action)) {
            ingredientUsage.push({
              ingredientId: customIng.ingredient,
              quantity: -Math.abs(customIng.quantity * item.quantity)
            });
          }
        }
      }
    }

    if (ingredientUsage.length > 0) {
      await this.ingredientRepository.bulkUpdateStock(ingredientUsage);
    }
  }

  /**
   * Actualizar estado de orden con permisos basados en rol
   * @param {String} restaurantId - ID del restaurante
   * @param {String} orderId - ID de la orden
   * @param {String} newStatus - Nuevo estado
   * @param {String} userRole - Rol del usuario
   * @param {String} userId - ID del usuario
   * @returns {Promise<Object>} Orden actualizada
   */
  async updateOrderStatus(restaurantId, orderId, newStatus, userRole, userId) {
    try {
      this._validateOrderStatus(newStatus);

      const order = await this.repository.findById(orderId);
      if (!order) {
        throw this.createError('Orden no encontrada', 404, 'NotFoundError');
      }

      if (order.restaurantId.toString() !== restaurantId) {
        throw this.createError('La orden no pertenece a este restaurante', 403, 'AuthorizationError');
      }

      if (userRole === 'mesero') {
        if (order.waiterId.toString() !== userId) {
          throw this.createError('Los meseros solo pueden actualizar sus propias órdenes', 403, 'AuthorizationError');
        }
        
        const allowedWaiterStatuses = ['preparando', 'cancelado'];
        if (!allowedWaiterStatuses.includes(newStatus)) {
          throw this.createError('Los meseros solo pueden confirmar o cancelar órdenes', 403, 'AuthorizationError');
        }
      }

      const updatedOrder = await this.repository.updateStatus(orderId, newStatus);
      return updatedOrder;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Agregar elementos a orden existente
   * @param {String} restaurantId - ID del restaurante
   * @param {String} orderId - ID de la orden
   * @param {Array} items - Nuevos elementos a agregar
   * @param {String} userId - ID del usuario (para verificación de permisos)
   * @returns {Promise<Object>} Orden actualizada
   */
  async addItemsToOrder(restaurantId, orderId, items, userId) {
    try {
      const order = await this.repository.findById(orderId);
      if (!order) {
        throw this.createError('Orden no encontrada', 404, 'NotFoundError');
      }

      if (order.restaurantId.toString() !== restaurantId) {
        throw this.createError('La orden no pertenece a este restaurante', 403, 'AuthorizationError');
      }

      if (!['pendiente', 'preparando'].includes(order.status)) {
        throw this.createError('No se pueden agregar elementos a órdenes que están siendo preparadas o completadas', 400, 'ValidationError');
      }

      let additionalTotal = 0;
      const validatedItems = [];

      for (const item of items) {
        const menuItem = await this.menuItemRepository.findById(item.menuItemId);
        
        if (!menuItem || !menuItem.isAvailable) {
          throw this.createError(`Elemento del menú ${item.menuItemId} no está disponible`, 400, 'ValidationError');
        }

        const quantity = parseInt(item.quantity) || 1;
        const itemTotal = menuItem.basePrice * quantity;
        additionalTotal += itemTotal;

        validatedItems.push({
          menuItem: menuItem._id,
          quantity,
          basePrice: menuItem.basePrice,
          finalPrice: menuItem.basePrice,
          specialInstructions: item.specialInstructions || ''
        });
      }

      order.items.push(...validatedItems);
      order.total += additionalTotal;
      await order.save();

      return await this.repository.findById(orderId, 'waiterId items.menuItem');
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Obtener detalles de orden con acceso basado en rol
   * @param {String} restaurantId - ID del restaurante
   * @param {String} orderId - ID de la orden
   * @param {String} userRole - Rol del usuario
   * @param {String} userId - ID del usuario
   * @returns {Promise<Object>} Detalles de la orden
   */
  async getOrderDetails(restaurantId, orderId, userRole, userId) {
    try {
      const order = await this.repository.findById(orderId, 'waiterId items.menuItem');
      if (!order) {
        throw this.createError('Orden no encontrada', 404, 'NotFoundError');
      }

      if (order.restaurantId.toString() !== restaurantId) {
        throw this.createError('La orden no pertenece a este restaurante', 403, 'AuthorizationError');
      }

      if (userRole === 'mesero' && order.waiterId.toString() !== userId) {
        throw this.createError('Los meseros solo pueden ver sus propias órdenes', 403, 'AuthorizationError');
      }

      return order;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Obtener órdenes por mesa
   * @param {String} restaurantId - ID del restaurante
   * @param {Number} tableNumber - Número de mesa
   * @param {String} status - Filtro de estado opcional
   * @returns {Promise<Array>} Array de órdenes
   */
  async getOrdersByTable(restaurantId, tableNumber, status = null) {
    try {
      if (status) {
        this._validateOrderStatus(status);
      }
      return await this.repository.findByTable(restaurantId, tableNumber, status);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Cancelar orden
   * @param {String} restaurantId - ID del restaurante
   * @param {String} orderId - ID de la orden
   * @param {String} userRole - Rol del usuario
   * @param {String} userId - ID del usuario
   * @param {String} reason - Razón de cancelación
   * @returns {Promise<Object>} Orden cancelada
   */
  async cancelOrder(restaurantId, orderId, userRole, userId, reason) {
    try {
      const order = await this.repository.findById(orderId);
      if (!order) {
        throw this.createError('Orden no encontrada', 404, 'NotFoundError');
      }

      if (order.restaurantId.toString() !== restaurantId) {
        throw this.createError('La orden no pertenece a este restaurante', 403, 'AuthorizationError');
      }

      if (['servido', 'cancelado'].includes(order.status)) {
        throw this.createError('La orden no puede ser cancelada', 400, 'ValidationError');
      }

      if (userRole === 'mesero' && order.waiterId.toString() !== userId) {
        throw this.createError('Los meseros solo pueden cancelar sus propias órdenes', 403, 'AuthorizationError');
      }

      order.status = 'cancelado';
      order.notes = `${order.notes} | Cancelada: ${reason}`;
      order.cancelledAt = new Date();
      await order.save();

      return order;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Actualizar una orden (método unificado para controlador)
   * @param {String} orderId - ID de la orden
   * @param {Object} updateData - Datos de actualización
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Object>} Orden actualizada
   */
  async updateOrder(orderId, updateData, restaurantId) {
    try {
      const order = await this.repository.findById(orderId);
      if (!order) {
        throw this.createError('Orden no encontrada', 404, 'NotFoundError');
      }

      if (order.restaurantId.toString() !== restaurantId) {
        throw this.createError('La orden no pertenece a este restaurante', 403, 'AuthorizationError');
      }

      if (updateData.status) {
        this._validateOrderStatus(updateData.status);
      }

      const allowedUpdates = ['status', 'notes', 'specialInstructions'];
      Object.keys(updateData).forEach(key => {
        if (allowedUpdates.includes(key)) {
          order[key] = updateData[key];
        }
      });

      await order.save();
      return order;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Agregar elemento a orden existente
   * @param {String} orderId - ID de la orden
   * @param {Object} itemData - Datos del elemento a agregar
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Object>} Orden actualizada
   */
  async addOrderItem(orderId, itemData, restaurantId) {
    try {
      const order = await this.repository.findById(orderId);
      if (!order) {
        throw this.createError('Orden no encontrada', 404, 'NotFoundError');
      }

      if (order.restaurantId.toString() !== restaurantId) {
        throw this.createError('La orden no pertenece a este restaurante', 403, 'AuthorizationError');
      }

      if (['servido', 'cancelado'].includes(order.status)) {
        throw this.createError('No se puede modificar una orden completada o cancelada', 400, 'ValidationError');
      }

      const menuItem = await this.menuItemRepository.findById(itemData.menuItem);
      if (!menuItem) {
        throw this.createError('Elemento del menú no encontrado', 404, 'NotFoundError');
      }

      order.items.push({
        menuItem: itemData.menuItem,
        quantity: itemData.quantity,
        basePrice: menuItem.basePrice,
        finalPrice: menuItem.basePrice,
        specialInstructions: itemData.specialInstructions
      });

      order.total = order.items.reduce((total, item) => total + (item.finalPrice * item.quantity), 0);
      
      await order.save();
      return order;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Actualizar elemento específico de orden
   * @param {String} orderId - ID de la orden
   * @param {String} itemId - ID del elemento
   * @param {Object} updateData - Datos de actualización
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Object>} Orden actualizada
   */
  async updateOrderItem(orderId, itemId, updateData, restaurantId) {
    try {
      const order = await this.repository.findById(orderId);
      if (!order) {
        throw this.createError('Orden no encontrada', 404, 'NotFoundError');
      }

      if (order.restaurantId.toString() !== restaurantId) {
        throw this.createError('La orden no pertenece a este restaurante', 403, 'AuthorizationError');
      }

      const item = order.items.id(itemId);
      if (!item) {
        throw this.createError('Elemento de orden no encontrado', 404, 'NotFoundError');
      }

      if (updateData.quantity) item.quantity = updateData.quantity;
      if (updateData.specialInstructions) item.specialInstructions = updateData.specialInstructions;
      if (updateData.status) {
        this._validateOrderStatus(updateData.status);
        item.status = updateData.status;
      }

      order.total = order.items.reduce((total, item) => total + (item.finalPrice * item.quantity), 0);
      
      await order.save();
      return order;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Remover elemento de orden
   * @param {String} orderId - ID de la orden
   * @param {String} itemId - ID del elemento
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Object>} Orden actualizada
   */
  async removeOrderItem(orderId, itemId, restaurantId) {
    try {
      const order = await this.repository.findById(orderId);
      if (!order) {
        throw this.createError('Orden no encontrada', 404, 'NotFoundError');
      }

      if (order.restaurantId.toString() !== restaurantId) {
        throw this.createError('La orden no pertenece a este restaurante', 403, 'AuthorizationError');
      }

      order.items.id(itemId).remove();

      order.total = order.items.reduce((total, item) => total + (item.finalPrice * item.quantity), 0);
      
      await order.save();
      return order;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Obtener órdenes activas para restaurante
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Array>} Órdenes activas
   */
  async getActiveOrders(restaurantId) {
    try {
      return await this.repository.find({
        restaurantId,
        status: { $in: ['pendiente', 'preparando', 'listo'] }
      }).sort({ createdAt: -1 });
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Calcular costo de menú personalizado sin crear orden
   * @param {String} restaurantId - ID del restaurante
   * @param {Array} ingredients - Array de ingredientes
   * @returns {Promise<Object>} Desglose del cálculo de costo
   */
  async calculateCustomMenuCost(restaurantId, ingredients) {
    try {
      if (!ingredients || !Array.isArray(ingredients) || ingredients.length === 0) {
        throw this.createError('Se requiere un array de ingredientes para el cálculo de costo', 400, 'ValidationError');
      }

      let totalCost = 0;
      const breakdown = [];

      for (const ingredientItem of ingredients) {
        const { ingredientId, ingredientName, quantity } = ingredientItem;

        if ((!ingredientId && !ingredientName) || !quantity || quantity <= 0) {
          throw this.createError('Cada ingrediente debe tener un ID o nombre válido y cantidad positiva', 400, 'ValidationError');
        }

        let ingredient;
        
        if (ingredientId) {
          ingredient = await this.ingredientRepository.findById(ingredientId);
        } else if (ingredientName) {
          ingredient = await this.ingredientRepository.findByNameAndRestaurant(ingredientName, restaurantId);
        }
        
        if (!ingredient) {
          const identifier = ingredientId || ingredientName;
          throw this.createError(`Ingrediente "${identifier}" no encontrado`, 404, 'NotFoundError');
        }

        if (ingredient.restaurantId.toString() !== restaurantId) {
          throw this.createError('El ingrediente no pertenece a este restaurante', 403, 'AuthorizationError');
        }

        if (!ingredient.isAvailable) {
          throw this.createError(`El ingrediente ${ingredient.name} no está disponible`, 400, 'ValidationError');
        }

        if (ingredient.stockQuantity < quantity) {
          throw this.createError(`Stock insuficiente para ${ingredient.name}. Disponible: ${ingredient.stockQuantity}, Requerido: ${quantity}`, 400, 'ValidationError');
        }

        const ingredientCost = ingredient.basePrice * quantity;
        totalCost += ingredientCost;

        breakdown.push({
          id: ingredient._id,
          name: ingredient.name,
          quantity: quantity,
          unit: ingredient.unit,
          unitPrice: ingredient.basePrice,
          totalPrice: ingredientCost,
          category: ingredient.category,
          allergens: ingredient.allergens
        });
      }

      return {
        totalCost: Math.round(totalCost * 100) / 100,
        breakdown,
        summary: {
          totalIngredients: ingredients.length,
          estimatedPreparationTime: this.calculatePreparationTime(ingredients.length),
          allergens: await this.getAllergensFromIngredients(ingredients.map(i => i.ingredientId))
        }
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Obtener ingredientes disponibles para creación de menú personalizado
   * @param {String} restaurantId - ID del restaurante
   * @param {Object} filters - Opciones de filtro
   * @returns {Promise<Array>} Ingredientes disponibles
   */
  async getAvailableIngredients(restaurantId, filters = {}) {
    try {
      const { category, search } = filters;
      
      const queryFilters = {
        isAvailable: true,
        stockQuantity: { $gt: 0 }
      };
      
      if (category) {
        queryFilters.category = category;
      }
      
      if (search) {
        queryFilters.search = search;
      }

      const ingredients = await this.ingredientRepository.findByRestaurant(
        restaurantId, 
        queryFilters,
        { sort: { category: 1, name: 1 } }
      );

      return ingredients.map(ingredient => ({
        id: ingredient._id,
        name: ingredient.name,
        description: ingredient.description,
        category: ingredient.category,
        basePrice: ingredient.basePrice,
        unit: ingredient.unit,
        stockQuantity: ingredient.stockQuantity,
        allergens: ingredient.allergens,
        nutritionalInfo: ingredient.nutritionalInfo,
        isLowStock: ingredient.isLowStock
      }));
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Crear orden de menú personalizado usando ingredientes individuales
   * @param {Object} customMenuData - Datos del menú personalizado
   * @returns {Promise<Object>} Orden creada con desglose de costo
   */
  async createCustomMenuOrder(customMenuData) {
    try {
      const { 
        ingredients, 
        tableNumber, 
        restaurantId, 
        waiterId, 
        notes,
        customMenuName = 'Menú Personalizado'
      } = customMenuData;

      if (!ingredients || !Array.isArray(ingredients) || ingredients.length === 0) {
        throw this.createError('El menú personalizado debe contener al menos un ingrediente', 400, 'ValidationError');
      }

      if (!tableNumber) {
        throw this.createError('El número de mesa es requerido', 400, 'ValidationError');
      }

      let totalCost = 0;
      const breakdown = [];
      const validatedIngredients = [];

      for (const ingredientItem of ingredients) {
        const { ingredientId, ingredientName, quantity, notes: ingredientNotes } = ingredientItem;

        if ((!ingredientId && !ingredientName) || !quantity || quantity <= 0) {
          throw this.createError('Cada ingrediente debe tener un ID o nombre válido y cantidad positiva', 400, 'ValidationError');
        }

        let ingredient;
        
        if (ingredientId) {
          ingredient = await this.ingredientRepository.findById(ingredientId);
        } else if (ingredientName) {
          ingredient = await this.ingredientRepository.findByNameAndRestaurant(ingredientName, restaurantId);
        }
        
        if (!ingredient) {
          const identifier = ingredientId || ingredientName;
          throw this.createError(`Ingrediente "${identifier}" no encontrado`, 404, 'NotFoundError');
        }

        if (ingredient.restaurantId.toString() !== restaurantId) {
          throw this.createError('El ingrediente no pertenece a este restaurante', 403, 'AuthorizationError');
        }

        if (!ingredient.isAvailable) {
          throw this.createError(`El ingrediente ${ingredient.name} no está disponible`, 400, 'ValidationError');
        }

        if (ingredient.stockQuantity < quantity) {
          throw this.createError(`Stock insuficiente para ${ingredient.name}. Disponible: ${ingredient.stockQuantity}, Requerido: ${quantity}`, 400, 'ValidationError');
        }

        const ingredientCost = ingredient.basePrice * quantity;
        totalCost += ingredientCost;

        breakdown.push({
          name: ingredient.name,
          quantity: quantity,
          unit: ingredient.unit,
          unitPrice: ingredient.basePrice,
          totalPrice: ingredientCost,
          category: ingredient.category
        });

        validatedIngredients.push({
          ingredient: ingredient._id,
          action: 'agregar',
          quantity: quantity,
          priceAdjustment: ingredient.basePrice * quantity,
          notes: ingredientNotes
        });
      }

      const orderItem = {
        menuItem: null,
        quantity: 1,
        basePrice: 0,
        finalPrice: totalCost,
        customIngredients: validatedIngredients,
        specialInstructions: `Menú personalizado: ${customMenuName}. ${notes || ''}`.trim(),
        status: 'pendiente'
      };

      const orderData = {
        restaurantId,
        tableNumber,
        waiterId,
        items: [orderItem],
        notes: `Orden de menú personalizado: ${customMenuName}`
      };

      const order = await this.repository.create(orderData);

      for (let i = 0; i < ingredients.length; i++) {
        const ingredientItem = ingredients[i];
        const ingredientId = validatedIngredients[i].ingredient;
        await this.ingredientRepository.updateStock(
          ingredientId, 
          -ingredientItem.quantity
        );
      }

      return {
        order,
        totalCost: Math.round(totalCost * 100) / 100,
        breakdown,
        summary: {
          totalIngredients: ingredients.length,
          estimatedPreparationTime: this.calculatePreparationTime(ingredients.length),
          allergens: await this.getAllergensFromIngredients(ingredients.map(i => i.ingredientId))
        }
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Calcular tiempo de preparación estimado basado en número de ingredientes
   * @param {Number} ingredientCount - Número de ingredientes
   * @returns {Number} Tiempo estimado en minutos
   */
  calculatePreparationTime(ingredientCount) {
    const baseTime = 10;
    const timePerIngredient = 2;
    return baseTime + (ingredientCount * timePerIngredient);
  }

  /**
   * Obtener todos los alérgenos de una lista de IDs de ingredientes
   * @param {Array} ingredientIds - Array de IDs de ingredientes
   * @returns {Promise<Array>} Array de alérgenos únicos
   */
  async getAllergensFromIngredients(ingredientIds) {
    try {
      const ingredients = await this.ingredientRepository.findByIds(ingredientIds);
      const allergens = new Set();
      
      ingredients.forEach(ingredient => {
        if (ingredient.allergens && ingredient.allergens.length > 0) {
          ingredient.allergens.forEach(allergen => allergens.add(allergen));
        }
      });
      
      return Array.from(allergens);
    } catch (error) {
      return [];
    }
  }

  /**
   * Validar estado de orden
   * @private
   * @param {String} status - Estado a validar
   * @throws {Error} Si el estado no es válido
   */
  _validateOrderStatus(status) {
    const validStatuses = ['pendiente', 'preparando', 'listo', 'servido', 'cancelado'];
    if (!validStatuses.includes(status)) {
      throw this.createError(
        `Estado de orden inválido. Debe ser uno de: ${validStatuses.join(', ')}`, 
        400, 
        'ValidationError'
      );
    }
  }

  /**
   * Validar acción de ingrediente
   * @private
   * @param {String} action - Acción a validar
   * @throws {Error} Si la acción no es válida
   */
  _validateIngredientAction(action) {
    const validActions = ['agregar', 'quitar', 'sustituir', 'extra'];
    if (!validActions.includes(action)) {
      throw this.createError(
        `Acción de ingrediente inválida. Debe ser una de: ${validActions.join(', ')}`, 
        400, 
        'ValidationError'
      );
    }
  }
}

export default new OrderService();
