import PaymentService from '../services/PaymentService.js';

// @desc    Obtener todos los pagos del restaurante
// @route   GET /api/v1/payments
// @access  Privado (Manager y Cajero)
export const getPayments = async (req, res, next) => {
  try {
    // Check if user has permission
    if (!['manager', 'cashier'].includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied. Manager or Cashier role required.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const { status, method, date, orderId } = req.query;
    
    const filters = {};
    if (status) filters.status = status;
    if (method) filters.method = method;
    if (orderId) filters.orderId = orderId;
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(startDate);
      endDate.setDate(endDate.getDate() + 1);
      filters.paymentTime = { $gte: startDate, $lt: endDate };
    }

    const payments = await PaymentService.getPaymentsByRestaurant(restaurantId, filters);

    res.status(200).json({
      status: 'success',
      count: payments.length,
      data: {
        payments
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Obtener un pago específico
// @route   GET /api/v1/payments/:id
// @access  Privado (Manager y Cajero)
export const getPayment = async (req, res, next) => {
  try {
    // Check if user has permission
    if (!['manager', 'cashier'].includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied. Manager or Cashier role required.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const payment = await PaymentService.getPaymentById(req.params.id, restaurantId);

    res.status(200).json({
      status: 'success',
      data: {
        payment
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Procesar un pago
// @route   POST /api/v1/payments/process
// @access  Privado (Solo cajero)
export const processPayment = async (req, res, next) => {
  try {
    // Check if user is cashier
    if (req.user.role !== 'cashier') {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied. Cashier role required.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const paymentData = {
      ...req.body,
      restaurantId,
      cashierId: req.user._id
    };

    const payment = await PaymentService.processPayment(paymentData);

    res.status(201).json({
      status: 'success',
      message: 'Payment processed successfully',
      data: {
        payment
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Procesar un reembolso
// @route   POST /api/v1/payments/:id/refund
// @access  Privado (Solo manager)
export const refundPayment = async (req, res, next) => {
  try {
    // Check if user is manager
    if (req.user.role !== 'manager') {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied. Manager role required.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const { reason, amount } = req.body;
    
    const payment = await PaymentService.refundPayment(
      req.params.id, 
      { reason, amount }, 
      restaurantId
    );

    res.status(200).json({
      status: 'success',
      message: 'Refund processed successfully',
      data: {
        payment
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Obtener métodos de pago disponibles
// @route   GET /api/v1/payments/methods
// @access  Privado (Todo el personal)
export const getPaymentMethods = async (req, res, next) => {
  try {
    const methods = await PaymentService.getPaymentMethods();

    res.status(200).json({
      status: 'success',
      data: {
        methods
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Obtener resumen diario de pagos
// @route   GET /api/v1/payments/daily-summary
// @access  Privado (Manager y Cajero)
export const getDailyPaymentSummary = async (req, res, next) => {
  try {
    // Check if user has permission
    if (!['manager', 'cashier'].includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied. Manager or Cashier role required.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const { date } = req.query;
    
    const targetDate = date ? new Date(date) : new Date();
    const summary = await PaymentService.getDailyPaymentSummary(restaurantId, targetDate);

    res.status(200).json({
      status: 'success',
      data: summary
    });
  } catch (error) {
    next(error);
  }
};
