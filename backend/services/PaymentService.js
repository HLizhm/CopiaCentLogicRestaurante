import BaseService from './BaseService.js';
import PaymentRepository from '../repositories/PaymentRepository.js';
import OrderRepository from '../repositories/OrderRepository.js';

/**
 * Servicio de Pagos
 * Maneja el procesamiento de pagos y la lógica de negocio relacionada con pagos
 */
class PaymentService extends BaseService {
  constructor() {
    super(PaymentRepository);
    this.orderRepository = OrderRepository;
  }

  /**
   * Procesar pago para una orden
   * @param {String} restaurantId - ID del restaurante
   * @param {String} orderId - ID de la orden
   * @param {Object} paymentData - Datos del pago
   * @returns {Promise<Object>} Pago procesado
   */
  async processPayment(restaurantId, orderId, paymentData) {
    try {
      const { amount, paymentMethod, transactionId, cardDetails, digitalPaymentDetails, processedBy, notes } = paymentData;

      this._validatePaymentMethod(paymentMethod);

      const order = await this.orderRepository.findById(orderId);
      if (!order) {
        throw this.createError('Orden no encontrada', 404, 'NotFoundError');
      }

      if (order.restaurantId.toString() !== restaurantId) {
        throw this.createError('La orden no pertenece a este restaurante', 403, 'AuthorizationError');
      }

      if (order.isPaid) {
        throw this.createError('La orden ya está pagada', 400, 'ValidationError');
      }

      if (amount < order.total) {
        throw this.createError('El monto del pago es menor que el total de la orden', 400, 'ValidationError');
      }

      if (cardDetails && cardDetails.cardType) {
        this._validateCardType(cardDetails.cardType);
      }

      if (digitalPaymentDetails && digitalPaymentDetails.provider) {
        this._validateDigitalProvider(digitalPaymentDetails.provider);
      }

      const payment = await this.repository.create({
        orderId,
        amount,
        paymentMethod,
        transactionId,
        cardDetails,
        digitalPaymentDetails,
        restaurantId,
        processedBy,
        notes,
        status: 'completado'
      });

      await this.orderRepository.findByIdAndUpdate(orderId, { 
        isPaid: true,
        paidAt: new Date(),
        status: order.status === 'listo' ? 'servido' : order.status
      });

      return payment;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Obtener detalles del pago
   * @param {String} restaurantId - ID del restaurante
   * @param {String} paymentId - ID del pago
   * @returns {Promise<Object>} Detalles del pago
   */
  async getPaymentDetails(restaurantId, paymentId) {
    try {
      const payment = await this.repository.findById(paymentId, 'orderId processedBy');
      if (!payment) {
        throw this.createError('Pago no encontrado', 404, 'NotFoundError');
      }

      if (payment.restaurantId.toString() !== restaurantId) {
        throw this.createError('El pago no pertenece a este restaurante', 403, 'AuthorizationError');
      }

      return payment;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Obtener pagos con filtros y paginación
   * @param {String} restaurantId - ID del restaurante
   * @param {Object} filters - Opciones de filtro
   * @returns {Promise<Object>} Pagos con paginación
   */
  async getPayments(restaurantId, filters = {}) {
    try {
      const { startDate, endDate, paymentMethod, page = 1, limit = 20 } = filters;
      
      let criteria = { restaurantId };
      
      if (paymentMethod) {
        this._validatePaymentMethod(paymentMethod);
        criteria.paymentMethod = paymentMethod;
      }
      
      if (startDate || endDate) {
        criteria.createdAt = {};
        if (startDate) criteria.createdAt.$gte = new Date(startDate);
        if (endDate) criteria.createdAt.$lte = new Date(endDate);
      }

      const options = {
        sort: { createdAt: -1 },
        limit: parseInt(limit),
        skip: (parseInt(page) - 1) * parseInt(limit)
      };

      const payments = await this.repository.find(criteria, options, 'orderId processedBy');
      const total = await this.repository.countDocuments(criteria);

      return {
        payments,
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
   * Procesar reembolso
   * @param {String} restaurantId - ID del restaurante
   * @param {String} paymentId - ID del pago
   * @param {Object} refundData - Datos del reembolso
   * @returns {Promise<Object>} Detalles del reembolso
   */
  async processRefund(restaurantId, paymentId, refundData) {
    try {
      const { amount, reason, processedBy } = refundData;

      const payment = await this.repository.findById(paymentId);
      if (!payment) {
        throw this.createError('Pago no encontrado', 404, 'NotFoundError');
      }

      if (payment.restaurantId.toString() !== restaurantId) {
        throw this.createError('El pago no pertenece a este restaurante', 403, 'AuthorizationError');
      }

      if (payment.status !== 'completado') {
        throw this.createError('No se puede reembolsar un pago incompleto', 400, 'ValidationError');
      }

      const availableRefundAmount = payment.amount - payment.totalRefunded;
      if (amount > availableRefundAmount) {
        throw this.createError('El monto del reembolso excede el monto disponible', 400, 'ValidationError');
      }

      const refund = {
        amount,
        reason,
        processedBy,
        refundMethod: payment.paymentMethod
      };

      payment.refunds.push(refund);
      await payment.save();

      return refund;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Validar método de pago
   * @param {String} paymentMethod - Método de pago a validar
   * @throws {ValidationError} Si el método de pago no es válido
   * @private
   */
  _validatePaymentMethod(paymentMethod) {
    const validMethods = ['efectivo', 'tarjeta', 'digital'];
    if (!validMethods.includes(paymentMethod)) {
      throw this.createError(
        `Método de pago inválido. Los métodos válidos son: ${validMethods.join(', ')}`,
        400,
        'ValidationError'
      );
    }
  }

  /**
   * Validar estado de pago
   * @param {String} status - Estado de pago a validar
   * @throws {ValidationError} Si el estado no es válido
   * @private
   */
  _validatePaymentStatus(status) {
    const validStatuses = ['pendiente', 'completado', 'fallido', 'reembolsado', 'parcialmente_reembolsado'];
    if (!validStatuses.includes(status)) {
      throw this.createError(
        `Estado de pago inválido. Los estados válidos son: ${validStatuses.join(', ')}`,
        400,
        'ValidationError'
      );
    }
  }

  /**
   * Validar tipo de tarjeta
   * @param {String} cardType - Tipo de tarjeta a validar
   * @throws {ValidationError} Si el tipo de tarjeta no es válido
   * @private
   */
  _validateCardType(cardType) {
    const validCardTypes = ['visa', 'mastercard', 'amex', 'discover'];
    if (!validCardTypes.includes(cardType)) {
      throw this.createError(
        `Tipo de tarjeta inválido. Los tipos válidos son: ${validCardTypes.join(', ')}`,
        400,
        'ValidationError'
      );
    }
  }

  /**
   * Validar proveedor de pago digital
   * @param {String} provider - Proveedor a validar
   * @throws {ValidationError} Si el proveedor no es válido
   * @private
   */
  _validateDigitalProvider(provider) {
    const validProviders = ['paypal', 'stripe', 'square', 'apple_pay', 'google_pay'];
    if (!validProviders.includes(provider)) {
      throw this.createError(
        `Proveedor de pago digital inválido. Los proveedores válidos son: ${validProviders.join(', ')}`,
        400,
        'ValidationError'
      );
    }
  }
}

export default new PaymentService();
