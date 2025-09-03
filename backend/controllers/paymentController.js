import PaymentService from '../services/PaymentService.js';
import PrintJobService from '../services/PrintJobService.js';
import { paymentRealtimeService } from '../realtime/paymentRealtimeService.js';
import { sendReceiptPrint } from '../realtime/printManager.js';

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

    // Notificar que el pago está en proceso
    paymentRealtimeService.notifyPaymentProcessing(paymentData);

    try {
      // NOTE: PaymentService expects (restaurantId, orderId, paymentData)
      const payment = await PaymentService.processPayment(
        restaurantId,
        paymentData.orderId,
        paymentData
      );

      // Notificar que el pago fue completado
      paymentRealtimeService.notifyPaymentCompleted(payment);

      // Enviar recibo a imprimir automáticamente
      await sendReceiptPrint(payment);

      // Crear trabajo de impresión de recibo (legacy)
      try {
        await PrintJobService.createReceiptFromPayment(payment);
      } catch (e) {
        console.error('Error creando trabajo de impresión legacy:', e.message);
      }

      res.status(201).json({
        status: 'success',
        message: 'Pago procesado exitosamente',
        data: {
          payment
        }
      });

    } catch (error) {
      // Notificar que el pago falló
      paymentRealtimeService.notifyPaymentFailed(paymentData, error.message);
      throw error;
    }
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

    // Notificar reembolso procesado
    paymentRealtimeService.notifyRefundProcessed({
      _id: `refund_${Date.now()}`,
      paymentId: payment._id,
      orderId: payment.orderId,
      amount,
      reason,
      restaurantId
    });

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

    // Notificar que el reporte diario está listo
    paymentRealtimeService.notifyDailyReportReady(restaurantId, {
      date: targetDate.toISOString().split('T')[0],
      totalSales: summary.totalSales,
      totalTransactions: summary.totalTransactions
    });

    res.status(200).json({
      status: 'success',
      data: summary
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Procesar propina
 * @route   POST /api/v1/payments/:id/tip
 * @access  Privado (cajero)
 */
export const processTip = async (req, res, next) => {
  try {
    if (req.user.role !== 'cajero') {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de cajero.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const { tipAmount } = req.body;
    
    const payment = await PaymentService.addTip(req.params.id, tipAmount, restaurantId);
    
    // Notificar propina procesada
    paymentRealtimeService.notifyTipProcessed(payment, tipAmount);

    res.status(200).json({
      status: 'success',
      message: 'Propina procesada exitosamente',
      data: {
        payment
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Reimprimir recibo
 * @route   POST /api/v1/payments/:id/reprint-receipt
 * @access  Privado (cajero y gerente)
 */
export const reprintReceipt = async (req, res, next) => {
  try {
    if (!['cajero', 'gerente'].includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: 'Acceso denegado. Se requiere rol de cajero o gerente.'
      });
    }

    const restaurantId = req.user.restaurantId;
    const payment = await PaymentService.getPaymentById(req.params.id, restaurantId);
    
    // Enviar recibo a imprimir
    const printJob = await sendReceiptPrint(payment);
    
    // Notificar reimpresión
    paymentRealtimeService.notifyReceiptPrinted(payment, {
      receiptNumber: printJob.data.receiptNumber
    });

    res.status(200).json({
      status: 'success',
      message: 'Recibo enviado a imprimir',
      data: {
        printJob
      }
    });
  } catch (error) {
    next(error);
  }
};
