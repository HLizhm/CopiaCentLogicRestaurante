import Order from '../models/Order.js';

// @desc    Get orders ready for payment
// @route   GET /api/v1/cashier/orders/payment
// @access  Private (Cashier/Manager only)
export const getOrdersForPayment = async (req, res, next) => {
  try {
    const orders = await Order.find({
      restaurantId: req.user.restaurantId,
      status: { $in: ['ready', 'served'] },
      isPaid: false
    })
      .populate('waiterId', 'name')
      .populate('items.menuItem', 'name price')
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

// @desc    Process payment for an order
// @route   POST /api/v1/cashier/payment/process
// @access  Private (Cashier/Manager only)
export const processPayment = async (req, res, next) => {
  try {
    const { orderId, paymentMethod, amountPaid, tip = 0 } = req.body;

    // Find the order
    const order = await Order.findOne({
      _id: orderId,
      restaurantId: req.user.restaurantId,
      isPaid: false
    });

    if (!order) {
      return res.status(404).json({
        status: 'error',
        message: 'Order not found or already paid'
      });
    }

    // Validate payment amount
    const totalDue = order.total + tip;
    if (amountPaid < totalDue) {
      return res.status(400).json({
        status: 'error',
        message: 'Insufficient payment amount',
        data: {
          totalDue,
          amountPaid,
          shortfall: totalDue - amountPaid
        }
      });
    }

    // Process payment
    order.paymentMethod = paymentMethod;
    order.isPaid = true;
    order.paidAt = new Date();
    order.status = 'served';

    // Add tip if provided
    if (tip > 0) {
      order.tip = tip;
      order.total += tip;
    }

    await order.save();

    // Calculate change
    const change = amountPaid - totalDue;

    res.status(200).json({
      status: 'success',
      message: 'Payment processed successfully',
      data: {
        order,
        payment: {
          amountPaid,
          change,
          tip,
          paymentMethod
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Print receipt for an order
// @route   POST /api/v1/cashier/receipt/:orderId
// @access  Private (Cashier/Manager only)
export const printReceipt = async (req, res, next) => {
  try {
    const order = await Order.findOne({
      _id: req.params.orderId,
      restaurantId: req.user.restaurantId,
      isPaid: true
    })
      .populate('restaurantId', 'name address phone')
      .populate('items.menuItem', 'name')
      .populate('waiterId', 'name');

    if (!order) {
      return res.status(404).json({
        status: 'error',
        message: 'Paid order not found'
      });
    }

    // Generate receipt data
    const receipt = {
      restaurant: order.restaurantId,
      orderNumber: order.orderNumber,
      tableNumber: order.tableNumber,
      waiter: order.waiterId.name,
      items: order.items.map(item => ({
        name: item.menuItem.name,
        quantity: item.quantity,
        price: item.price,
        total: item.price * item.quantity
      })),
      subtotal: order.subtotal,
      tax: order.tax,
      tip: order.tip || 0,
      total: order.total,
      paymentMethod: order.paymentMethod,
      paidAt: order.paidAt,
      cashier: req.user.name
    };

    res.status(200).json({
      status: 'success',
      message: 'Receipt data generated successfully',
      data: {
        receipt
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get daily sales summary
// @route   GET /api/v1/cashier/sales/daily
// @access  Private (Cashier/Manager only)
export const getDailySales = async (req, res, next) => {
  try {
    const { date } = req.query;
    
    // Use provided date or today
    const targetDate = date ? new Date(date) : new Date();
    const startDate = new Date(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate());
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + 1);

    // Get paid orders for the day
    const orders = await Order.find({
      restaurantId: req.user.restaurantId,
      isPaid: true,
      paidAt: { $gte: startDate, $lt: endDate }
    });

    // Calculate summary
    const totalSales = orders.reduce((sum, order) => sum + order.total, 0);
    const totalOrders = orders.length;
    const totalTips = orders.reduce((sum, order) => sum + (order.tip || 0), 0);

    // Payment method breakdown
    const paymentMethods = {};
    orders.forEach(order => {
      if (!paymentMethods[order.paymentMethod]) {
        paymentMethods[order.paymentMethod] = { count: 0, amount: 0 };
      }
      paymentMethods[order.paymentMethod].count += 1;
      paymentMethods[order.paymentMethod].amount += order.total;
    });

    res.status(200).json({
      status: 'success',
      data: {
        date: startDate.toDateString(),
        summary: {
          totalSales,
          totalOrders,
          totalTips,
          averageOrderValue: totalOrders > 0 ? totalSales / totalOrders : 0
        },
        paymentMethods
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get available payment methods
// @route   GET /api/v1/cashier/payment-methods
// @access  Private (Cashier/Manager only)
export const getPaymentMethods = async (req, res, next) => {
  try {
    // For now, return static payment methods
    // In a real application, this could be stored in restaurant settings
    const paymentMethods = [
      { method: 'cash', isEnabled: true, displayName: 'Cash' },
      { method: 'card', isEnabled: true, displayName: 'Credit/Debit Card' },
      { method: 'mobile', isEnabled: true, displayName: 'Mobile Payment' }
    ];

    res.status(200).json({
      status: 'success',
      data: {
        paymentMethods
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update payment method settings
// @route   PUT /api/v1/cashier/payment-methods
// @access  Private (Cashier/Manager only)
export const updatePaymentMethod = async (req, res, next) => {
  try {
    const { method, isEnabled } = req.body;

    // In a real application, this would update restaurant settings
    // For now, just return success
    res.status(200).json({
      status: 'success',
      message: `Payment method ${method} ${isEnabled ? 'enabled' : 'disabled'} successfully`,
      data: {
        method,
        isEnabled
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Void a transaction
// @route   POST /api/v1/cashier/transaction/:transactionId/void
// @access  Private (Cashier/Manager only)
export const voidTransaction = async (req, res, next) => {
  try {
    const { transactionId } = req.params;
    const { reason } = req.body;

    // Find the order by transaction ID (using order ID for now)
    const order = await Order.findOne({
      _id: transactionId,
      restaurantId: req.user.restaurantId,
      isPaid: true
    });

    if (!order) {
      return res.status(404).json({
        status: 'error',
        message: 'Transaction not found'
      });
    }

    // Void the transaction
    order.isPaid = false;
    order.status = 'cancelled';
    order.voidedAt = new Date();
    order.voidReason = reason;
    order.voidedBy = req.user.id;

    await order.save();

    res.status(200).json({
      status: 'success',
      message: 'Transaction voided successfully',
      data: {
        order,
        voidDetails: {
          reason,
          voidedAt: order.voidedAt,
          voidedBy: req.user.name
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Process refund for a transaction
// @route   POST /api/v1/cashier/transaction/:transactionId/refund
// @access  Private (Cashier/Manager only)
export const refundTransaction = async (req, res, next) => {
  try {
    const { transactionId } = req.params;
    const { amount, reason } = req.body;

    // Find the order by transaction ID
    const order = await Order.findOne({
      _id: transactionId,
      restaurantId: req.user.restaurantId,
      isPaid: true
    });

    if (!order) {
      return res.status(404).json({
        status: 'error',
        message: 'Transaction not found'
      });
    }

    // Validate refund amount
    if (amount > order.total) {
      return res.status(400).json({
        status: 'error',
        message: 'Refund amount cannot exceed order total'
      });
    }

    // Process refund
    const refund = {
      amount,
      reason,
      refundedAt: new Date(),
      refundedBy: req.user.id
    };

    // Add to refunds array (if it doesn't exist, create it)
    if (!order.refunds) {
      order.refunds = [];
    }
    order.refunds.push(refund);

    // If full refund, mark as cancelled
    if (amount === order.total) {
      order.status = 'cancelled';
      order.isPaid = false;
    }

    await order.save();

    res.status(200).json({
      status: 'success',
      message: 'Refund processed successfully',
      data: {
        order,
        refund: {
          ...refund,
          refundedBy: req.user.name
        }
      }
    });
  } catch (error) {
    next(error);
  }
};
