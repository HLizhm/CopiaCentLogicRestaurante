import CashierService from '../services/CashierService.js';

// @desc    Get cashier dashboard data
// @route   GET /api/v1/cashier/dashboard
// @access  Private (Cashier only)
export const getDashboard = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const data = await CashierService.getDashboardData(restaurantId);

    res.status(200).json({
      status: 'success',
      data
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get orders ready for payment
// @route   GET /api/v1/cashier/orders/payment
// @access  Private (Cashier/Manager only)
export const getOrdersForPayment = async (req, res, next) => {
  try {
    const restaurantId = req.user.restaurantId;
    const orders = await CashierService.getOrdersReadyForPayment(restaurantId);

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
    const orderId = req.body.orderId;
    const paymentData = req.body;
    const restaurantId = req.user.restaurantId;

    const result = await CashierService.processPayment(orderId, paymentData, restaurantId);

    res.status(200).json({
      status: 'success',
      message: 'Payment processed successfully',
      data: result
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get order for payment
// @route   GET /api/v1/cashier/orders/:orderId
// @access  Private (Cashier/Manager only)
export const getOrderForPayment = async (req, res, next) => {
  try {
    const orderId = req.params.orderId;
    const restaurantId = req.user.restaurantId;
    const order = await CashierService.getOrderForPayment(orderId, restaurantId);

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

// @desc    Generate receipt for an order
// @route   GET /api/v1/cashier/receipt/:orderId
// @access  Private (Cashier/Manager only)
export const generateReceipt = async (req, res, next) => {
  try {
    const orderId = req.params.orderId;
    const restaurantId = req.user.restaurantId;
    const receipt = await CashierService.generateReceipt(orderId, restaurantId);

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
    const restaurantId = req.user.restaurantId;
    const date = req.query.date ? new Date(req.query.date) : new Date();
    
    const salesReport = await CashierService.getDailySalesReport(restaurantId, date);

    res.status(200).json({
      status: 'success',
      data: salesReport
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

// @desc    Apply discount to order
// @route   POST /api/v1/cashier/orders/:orderId/discount
// @access  Private (Cashier/Manager only)
export const applyDiscount = async (req, res, next) => {
  try {
    const orderId = req.params.orderId;
    const { discountPercentage, reason } = req.body;
    const restaurantId = req.user.restaurantId;

    const order = await CashierService.applyDiscount(orderId, discountPercentage, reason, restaurantId);

    res.status(200).json({
      status: 'success',
      message: 'Discount applied successfully',
      data: {
        order
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Void/cancel an order
// @route   POST /api/v1/cashier/orders/:orderId/void
// @access  Private (Cashier/Manager only)
export const voidOrder = async (req, res, next) => {
  try {
    const orderId = req.params.orderId;
    const { reason } = req.body;
    const restaurantId = req.user.restaurantId;

    const order = await CashierService.voidOrder(orderId, reason, restaurantId);

    res.status(200).json({
      status: 'success',
      message: 'Order voided successfully',
      data: {
        order
      }
    });
  } catch (error) {
    next(error);
  }
};
