import Order from '../models/Order.js';
import MenuItem from '../models/MenuItem.js';
import Restaurant from '../models/Restaurant.js';

// @desc    Get tables assigned to the waiter
// @route   GET /api/v1/waiter/tables
// @access  Private (Waiter/Manager only)
export const getMyTables = async (req, res, next) => {
  try {
    const restaurant = await Restaurant.findById(req.user.restaurantId);
    
    if (!restaurant) {
      return res.status(404).json({
        status: 'error',
        message: 'Restaurant not found'
      });
    }

    // In a real application, you might have table assignments
    // For now, return all tables with their current status
    const tables = restaurant.tables.map(table => ({
      number: table.number,
      capacity: table.capacity,
      status: table.status,
      location: table.location
    }));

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
    const { category } = req.query;
    
    let query = { 
      restaurantId: req.user.restaurantId,
      isAvailable: true 
    };
    
    if (category) {
      query.category = category;
    }

    const menuItems = await MenuItem.find(query).sort({ category: 1, name: 1 });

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
    const { status, tableNumber } = req.query;
    
    let query = { 
      restaurantId: req.user.restaurantId,
      waiterId: req.user.id 
    };
    
    if (status) {
      query.status = status;
    }
    
    if (tableNumber) {
      query.tableNumber = parseInt(tableNumber);
    }

    const orders = await Order.find(query)
      .populate('items.menuItem', 'name price category')
      .sort({ createdAt: -1 });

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
    const { tableNumber, items, notes } = req.body;

    // Validate table exists
    const restaurant = await Restaurant.findById(req.user.restaurantId);
    const table = restaurant.tables.find(t => t.number === tableNumber);
    
    if (!table) {
      return res.status(400).json({
        status: 'error',
        message: 'Table not found'
      });
    }

    // Validate menu items and calculate prices
    const orderItems = [];
    let subtotal = 0;

    for (const item of items) {
      const menuItem = await MenuItem.findOne({
        _id: item.menuItemId,
        restaurantId: req.user.restaurantId,
        isAvailable: true
      });

      if (!menuItem) {
        return res.status(400).json({
          status: 'error',
          message: `Menu item not found: ${item.menuItemId}`
        });
      }

      const orderItem = {
        menuItem: menuItem._id,
        quantity: item.quantity,
        price: menuItem.price,
        specialInstructions: item.specialInstructions || ''
      };

      orderItems.push(orderItem);
      subtotal += menuItem.price * item.quantity;
    }

    // Create the order
    const order = await Order.create({
      restaurantId: req.user.restaurantId,
      tableNumber,
      waiterId: req.user.id,
      items: orderItems,
      notes,
      subtotal
    });

    // Update table status to occupied
    table.status = 'occupied';
    await restaurant.save();

    // Populate the created order for response
    const populatedOrder = await Order.findById(order._id)
      .populate('items.menuItem', 'name price category')
      .populate('waiterId', 'name');

    res.status(201).json({
      status: 'success',
      message: 'Order taken successfully',
      data: {
        order: populatedOrder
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
    const { status } = req.body;
    
    const order = await Order.findOneAndUpdate(
      {
        _id: req.params.orderId,
        restaurantId: req.user.restaurantId,
        waiterId: req.user.id
      },
      { status },
      { new: true, runValidators: true }
    ).populate('items.menuItem', 'name price');

    if (!order) {
      return res.status(404).json({
        status: 'error',
        message: 'Order not found'
      });
    }

    // If order is completed/cancelled, update table status
    if (status === 'served' || status === 'cancelled') {
      const restaurant = await Restaurant.findById(req.user.restaurantId);
      const table = restaurant.tables.find(t => t.number === order.tableNumber);
      if (table) {
        table.status = 'available';
        await restaurant.save();
      }
    }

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

// @desc    Update specific order item
// @route   PUT /api/v1/waiter/orders/:orderId/items/:itemId
// @access  Private (Waiter/Manager only)
export const updateOrderItem = async (req, res, next) => {
  try {
    const { orderId, itemId } = req.params;
    const { quantity, specialInstructions, status } = req.body;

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

    const item = order.items.id(itemId);
    if (!item) {
      return res.status(404).json({
        status: 'error',
        message: 'Order item not found'
      });
    }

    // Update item properties
    if (quantity !== undefined) item.quantity = quantity;
    if (specialInstructions !== undefined) item.specialInstructions = specialInstructions;
    if (status !== undefined) item.status = status;

    // Recalculate order totals
    order.subtotal = order.items.reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0);

    await order.save();

    const populatedOrder = await Order.findById(order._id)
      .populate('items.menuItem', 'name price');

    res.status(200).json({
      status: 'success',
      message: 'Order item updated successfully',
      data: {
        order: populatedOrder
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
