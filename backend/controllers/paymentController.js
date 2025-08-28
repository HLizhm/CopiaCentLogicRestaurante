import PaymentService from '../services/PaymentService.js';
import PrintJobService from '../services/PrintJobService.js';

/**
 * @desc    Obtener todos los pagos del restaurante
 * @route   GET /api/v1/payments
 * @access  Privado (gerente y Cajero)
 */
export const getPayments = async (req, res, next) => {
  try {
    if (!['gerente', 'cajero'].includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de gerente o cajero.'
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

/**
 * @desc    Obtener un pago específico
 * @route   GET /api/v1/payments/:id
 * @access  Privado (gerente y Cajero)
 */
export const getPayment = async (req, res, next) => {
  try {
    if (!['gerente', 'cajero'].includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de gerente o cajero.'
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

/**
 * @desc    Procesar un pago
 * @route   POST /api/v1/payments/process
 * @access  Privado (Solo cajero)
 */
export const processPayment = async (req, res, next) => {
  try {
    // Verificar que el usuario es cajero
    if (req.user.role !== 'cajero') {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de cajero.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const paymentData = {
      ...req.body,
      restaurantId,
      cajeroId: req.user._id
    };

    // NOTE: PaymentService expects (restaurantId, orderId, paymentData)
    const payment = await PaymentService.processPayment(
      restaurantId,
      paymentData.orderId,
      paymentData
    );

    // Crear trabajo de impresión de recibo (best-effort)
    try {
      await PrintJobService.createReceiptFromPayment(payment);
    } catch (e) {
      console.error('Error creando trabajo de impresión:', e.message);
    }

    res.status(201).json({
      status: 'success',
      message: 'Pago procesado exitosamente',
      data: {
        payment
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Procesar un reembolso
 * @route   POST /api/v1/payments/:id/refund
 * @access  Privado (Solo gerente)
 */
export const refundPayment = async (req, res, next) => {
  try {
    // Verificar que el usuario es gerente
    if (req.user.role !== 'gerente') {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de gerente.'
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
      message: 'Reembolso procesado exitosamente',
      data: {
        payment
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Obtener métodos de pago disponibles
 * @route   GET /api/v1/payments/methods
 * @access  Privado (Todo el personal)
 */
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

/**
 * @desc    Obtener resumen diario de pagos
 * @route   GET /api/v1/payments/daily-summary
 * @access  Privado (gerente y cajero)
 */
export const getDailyPaymentSummary = async (req, res, next) => {
  try {
    // Verificar que el usuario tiene permisos
    if (!['gerente', 'cajero'].includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de gerente o cajero.'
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
