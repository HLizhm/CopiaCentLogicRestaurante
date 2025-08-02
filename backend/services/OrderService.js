import BaseService from './BaseService.js';
import OrderRepository from '../repositories/OrderRepository.js';
import MenuItemRepository from '../repositories/MenuItemRepository.js';
import IngredientRepository from '../repositories/IngredientRepository.js';

/**
 * Order Service
 * Handles order-related business logic with role-based permissions
 */
class OrderService extends BaseService {
  constructor() {
    super(OrderRepository);
    this.menuItemRepository = MenuItemRepository;
    this.ingredientRepository = IngredientRepository;
  }

  /**
   * Get orders with role-based filtering
   * @param {String} restaurantId - Restaurant ID
   * @param {Object} filters - Filter options
   * @returns {Promise<Object>} Orders with pagination
   */
  async getOrders(restaurantId, filters = {}) {
    try {
      const { status, tableNumber, waiterId, page = 1, limit = 20 } = filters;
      
      let criteria = { restaurantId };
      
      if (status) criteria.status = status;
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
   * Create new order with ingredient customization support
   * @param {Object} orderData - Order data
   * @returns {Promise<Object>} Created order
   */
  async createOrder(orderData) {
    try {
      const { items, tableNumber, restaurantId, waiterId, notes } = orderData;

      // Validate required fields
      if (!items || !Array.isArray(items) || items.length === 0) {
        throw this.createError('Order must contain at least one item', 400, 'ValidationError');
      }

      if (!tableNumber) {
        throw this.createError('Table number is required', 400, 'ValidationError');
      }

      // Validate and calculate order total
      let total = 0;
      const validatedItems = [];

      for (const item of items) {
        const menuItem = await this.menuItemRepository.findById(item.menuItemId);
        
        if (!menuItem) {
          throw this.createError(`Menu item ${item.menuItemId} not found`, 404, 'NotFoundError');
        }

        if (menuItem.restaurantId.toString() !== restaurantId) {
          throw this.createError('Menu item does not belong to this restaurant', 403, 'AuthorizationError');
        }

        if (!menuItem.isAvailable) {
          throw this.createError(`Menu item ${menuItem.name} is not available`, 400, 'ValidationError');
        }

        // Calculate base price (use calculated price if ingredients are populated)
        const basePrice = menuItem.calculatedPrice || menuItem.basePrice || 0;
        
        // Process custom ingredients if provided
        let customIngredients = [];
        let priceAdjustment = 0;

        if (item.customIngredients && Array.isArray(item.customIngredients)) {
          for (const customIng of item.customIngredients) {
            const ingredient = await this.ingredientRepository.findById(customIng.ingredientId);
            
            if (!ingredient) {
              throw this.createError(`Ingredient ${customIng.ingredientId} not found`, 404, 'NotFoundError');
            }

            if (ingredient.restaurantId.toString() !== restaurantId) {
              throw this.createError('Ingredient does not belong to this restaurant', 403, 'AuthorizationError');
            }

            if (!ingredient.isAvailable) {
              throw this.createError(`Ingredient ${ingredient.name} is not available`, 400, 'ValidationError');
            }

            // Check stock availability for add/extra actions
            if (['add', 'extra'].includes(customIng.action)) {
              const requiredQuantity = customIng.quantity || 1;
              if (ingredient.stockQuantity < requiredQuantity) {
                throw this.createError(`Insufficient stock for ${ingredient.name}. Available: ${ingredient.stockQuantity}, Required: ${requiredQuantity}`, 400, 'ValidationError');
              }
            }

            // Calculate price adjustment
            let adjustment = 0;
            if (customIng.action === 'add' || customIng.action === 'extra') {
              adjustment = ingredient.basePrice * (customIng.quantity || 1) * 0.5; // 50% markup for additions
            } else if (customIng.action === 'substitute') {
              // Check substitute ingredient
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

      // Create order
      const order = await this.repository.create({
        restaurantId,
        waiterId,
        tableNumber,
        items: validatedItems,
        total,
        notes: notes || '',
        status: 'pending'
      });

      // Update ingredient stocks for custom additions
      await this.processIngredientUsage(order.items);

      // Populate the created order
      return await this.repository.findById(order._id, 'waiterId items.menuItem items.customIngredients.ingredient');
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Process ingredient usage for an order
   * @param {Array} orderItems - Order items with custom ingredients
   * @returns {Promise<void>}
   */
  async processIngredientUsage(orderItems) {
    const ingredientUsage = [];

    for (const item of orderItems) {
      if (item.customIngredients && item.customIngredients.length > 0) {
        for (const customIng of item.customIngredients) {
          if (['add', 'extra'].includes(customIng.action)) {
            ingredientUsage.push({
              ingredientId: customIng.ingredient,
              quantity: -Math.abs(customIng.quantity * item.quantity) // Negative for usage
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
   * Update order status with role-based permissions
   * @param {String} restaurantId - Restaurant ID
   * @param {String} orderId - Order ID
   * @param {String} newStatus - New status
   * @param {String} userRole - User role
   * @param {String} userId - User ID
   * @returns {Promise<Object>} Updated order
   */
  async updateOrderStatus(restaurantId, orderId, newStatus, userRole, userId) {
    try {
      const validStatuses = ['pending', 'confirmed', 'preparing', 'ready', 'completed', 'cancelled'];
      if (!validStatuses.includes(newStatus)) {
        throw this.createError('Invalid order status', 400, 'ValidationError');
      }

      // Get existing order
      const order = await this.repository.findById(orderId);
      if (!order) {
        throw this.createError('Order not found', 404, 'NotFoundError');
      }

      if (order.restaurantId.toString() !== restaurantId) {
        throw this.createError('Order does not belong to this restaurant', 403, 'AuthorizationError');
      }

      // Role-based permission checks
      if (userRole === 'waiter') {
        // Waiters can only update their own orders and limited status changes
        if (order.waiterId.toString() !== userId) {
          throw this.createError('Waiters can only update their own orders', 403, 'AuthorizationError');
        }
        
        const allowedWaiterStatuses = ['confirmed', 'cancelled'];
        if (!allowedWaiterStatuses.includes(newStatus)) {
          throw this.createError('Waiters can only confirm or cancel orders', 403, 'AuthorizationError');
        }
      }

      // Update order status
      const updatedOrder = await this.repository.updateStatus(orderId, newStatus);
      return updatedOrder;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Add items to existing order
   * @param {String} restaurantId - Restaurant ID
   * @param {String} orderId - Order ID
   * @param {Array} items - New items to add
   * @param {String} userId - User ID (for permission check)
   * @returns {Promise<Object>} Updated order
   */
  async addItemsToOrder(restaurantId, orderId, items, userId) {
    try {
      const order = await this.repository.findById(orderId);
      if (!order) {
        throw this.createError('Order not found', 404, 'NotFoundError');
      }

      if (order.restaurantId.toString() !== restaurantId) {
        throw this.createError('Order does not belong to this restaurant', 403, 'AuthorizationError');
      }

      // Only allow adding items to pending or confirmed orders
      if (!['pending', 'confirmed'].includes(order.status)) {
        throw this.createError('Cannot add items to orders that are being prepared or completed', 400, 'ValidationError');
      }

      // Validate new items
      let additionalTotal = 0;
      const validatedItems = [];

      for (const item of items) {
        const menuItem = await this.menuItemRepository.findById(item.menuItemId);
        
        if (!menuItem || !menuItem.isAvailable) {
          throw this.createError(`Menu item ${item.menuItemId} is not available`, 400, 'ValidationError');
        }

        const quantity = parseInt(item.quantity) || 1;
        const itemTotal = menuItem.price * quantity;
        additionalTotal += itemTotal;

        validatedItems.push({
          menuItem: menuItem._id,
          quantity,
          price: menuItem.price,
          notes: item.notes || ''
        });
      }

      // Update order
      order.items.push(...validatedItems);
      order.total += additionalTotal;
      await order.save();

      return await this.repository.findById(orderId, 'waiterId items.menuItem');
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get order details with role-based access
   * @param {String} restaurantId - Restaurant ID
   * @param {String} orderId - Order ID
   * @param {String} userRole - User role
   * @param {String} userId - User ID
   * @returns {Promise<Object>} Order details
   */
  async getOrderDetails(restaurantId, orderId, userRole, userId) {
    try {
      const order = await this.repository.findById(orderId, 'waiterId items.menuItem');
      if (!order) {
        throw this.createError('Order not found', 404, 'NotFoundError');
      }

      if (order.restaurantId.toString() !== restaurantId) {
        throw this.createError('Order does not belong to this restaurant', 403, 'AuthorizationError');
      }

      // Role-based access control
      if (userRole === 'waiter' && order.waiterId.toString() !== userId) {
        throw this.createError('Waiters can only view their own orders', 403, 'AuthorizationError');
      }

      return order;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get orders by table
   * @param {String} restaurantId - Restaurant ID
   * @param {Number} tableNumber - Table number
   * @param {String} status - Optional status filter
   * @returns {Promise<Array>} Array of orders
   */
  async getOrdersByTable(restaurantId, tableNumber, status = null) {
    try {
      return await this.repository.findByTable(restaurantId, tableNumber, status);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Cancel order
   * @param {String} restaurantId - Restaurant ID
   * @param {String} orderId - Order ID
   * @param {String} userRole - User role
   * @param {String} userId - User ID
   * @param {String} reason - Cancellation reason
   * @returns {Promise<Object>} Cancelled order
   */
  async cancelOrder(restaurantId, orderId, userRole, userId, reason) {
    try {
      const order = await this.repository.findById(orderId);
      if (!order) {
        throw this.createError('Order not found', 404, 'NotFoundError');
      }

      if (order.restaurantId.toString() !== restaurantId) {
        throw this.createError('Order does not belong to this restaurant', 403, 'AuthorizationError');
      }

      // Check if order can be cancelled
      if (['completed', 'cancelled'].includes(order.status)) {
        throw this.createError('Order cannot be cancelled', 400, 'ValidationError');
      }

      // Role-based permission check
      if (userRole === 'waiter' && order.waiterId.toString() !== userId) {
        throw this.createError('Waiters can only cancel their own orders', 403, 'AuthorizationError');
      }

      // Update order status and add cancellation reason
      order.status = 'cancelled';
      order.notes = `${order.notes} | Cancelled: ${reason}`;
      await order.save();

      return order;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Update an order (unified method for controller)
   * @param {String} orderId - Order ID
   * @param {Object} updateData - Update data
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Updated order
   */
  async updateOrder(orderId, updateData, restaurantId) {
    try {
      const order = await this.repository.findById(orderId);
      if (!order) {
        throw this.createError('Order not found', 404, 'NotFoundError');
      }

      if (order.restaurantId.toString() !== restaurantId) {
        throw this.createError('Order does not belong to this restaurant', 403, 'AuthorizationError');
      }

      // Update allowed fields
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
   * Add item to existing order
   * @param {String} orderId - Order ID
   * @param {Object} itemData - Item data to add
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Updated order
   */
  async addOrderItem(orderId, itemData, restaurantId) {
    try {
      const order = await this.repository.findById(orderId);
      if (!order) {
        throw this.createError('Order not found', 404, 'NotFoundError');
      }

      if (order.restaurantId.toString() !== restaurantId) {
        throw this.createError('Order does not belong to this restaurant', 403, 'AuthorizationError');
      }

      // Check if order can be modified
      if (['completed', 'cancelled'].includes(order.status)) {
        throw this.createError('Cannot modify completed or cancelled order', 400, 'ValidationError');
      }

      // Validate menu item exists
      const menuItem = await this.menuItemRepository.findById(itemData.menuItem);
      if (!menuItem) {
        throw this.createError('Menu item not found', 404, 'NotFoundError');
      }

      // Add item to order
      order.items.push({
        menuItem: itemData.menuItem,
        quantity: itemData.quantity,
        price: menuItem.price,
        specialInstructions: itemData.specialInstructions
      });

      // Recalculate total
      order.totalAmount = order.items.reduce((total, item) => total + (item.price * item.quantity), 0);
      
      await order.save();
      return order;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Update specific order item
   * @param {String} orderId - Order ID
   * @param {String} itemId - Item ID
   * @param {Object} updateData - Update data
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Updated order
   */
  async updateOrderItem(orderId, itemId, updateData, restaurantId) {
    try {
      const order = await this.repository.findById(orderId);
      if (!order) {
        throw this.createError('Order not found', 404, 'NotFoundError');
      }

      if (order.restaurantId.toString() !== restaurantId) {
        throw this.createError('Order does not belong to this restaurant', 403, 'AuthorizationError');
      }

      // Find the item to update
      const item = order.items.id(itemId);
      if (!item) {
        throw this.createError('Order item not found', 404, 'NotFoundError');
      }

      // Update allowed fields
      if (updateData.quantity) item.quantity = updateData.quantity;
      if (updateData.specialInstructions) item.specialInstructions = updateData.specialInstructions;
      if (updateData.status) item.status = updateData.status;

      // Recalculate total
      order.totalAmount = order.items.reduce((total, item) => total + (item.price * item.quantity), 0);
      
      await order.save();
      return order;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Remove item from order
   * @param {String} orderId - Order ID
   * @param {String} itemId - Item ID
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Updated order
   */
  async removeOrderItem(orderId, itemId, restaurantId) {
    try {
      const order = await this.repository.findById(orderId);
      if (!order) {
        throw this.createError('Order not found', 404, 'NotFoundError');
      }

      if (order.restaurantId.toString() !== restaurantId) {
        throw this.createError('Order does not belong to this restaurant', 403, 'AuthorizationError');
      }

      // Remove the item
      order.items.id(itemId).remove();

      // Recalculate total
      order.totalAmount = order.items.reduce((total, item) => total + (item.price * item.quantity), 0);
      
      await order.save();
      return order;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get active orders for restaurant
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Array>} Active orders
   */
  async getActiveOrders(restaurantId) {
    try {
      return await this.repository.find({
        restaurantId,
        status: { $in: ['pending', 'preparing', 'ready'] }
      }).sort({ createdAt: -1 });
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Calculate custom menu cost without creating order
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Cost calculation breakdown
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
   * Get available ingredients for custom menu creation
   * @param {String} restaurantId - Restaurant ID
   * @param {Object} filters - Filter options
   * @returns {Promise<Array>} Available ingredients
   */
  async getAvailableIngredients(restaurantId, filters = {}) {
    try {
      const ingredients = await this.ingredientRepository.findByRestaurant(
        restaurantId, 
        {
          isAvailable: true,
          ...filters
        },
        { sort: { category: 1, name: 1 } }
      );

      // Format ingredients for custom menu use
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
        image: ingredient.image,
        isLowStock: ingredient.isLowStock
      }));
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Create custom menu order using individual ingredients
   * @param {Object} customMenuData - Custom menu data
   * @returns {Promise<Object>} Created order with cost breakdown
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
   * Get available ingredients for custom menu creation
   * @param {String} restaurantId - Restaurant ID
   * @param {Object} filters - Filter options
   * @returns {Promise<Array>} Available ingredients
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

      // Format ingredients for API response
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
   * Calculate estimated preparation time based on number of ingredients
   * @param {Number} ingredientCount - Number of ingredients
   * @returns {Number} Estimated time in minutes
   */
  calculatePreparationTime(ingredientCount) {
    const baseTime = 10;
    const timePerIngredient = 2;
    return baseTime + (ingredientCount * timePerIngredient);
  }

  /**
   * Get all allergens from a list of ingredient IDs
   * @param {Array} ingredientIds - Array of ingredient IDs
   * @returns {Promise<Array>} Array of unique allergens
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
}

export default new OrderService();
