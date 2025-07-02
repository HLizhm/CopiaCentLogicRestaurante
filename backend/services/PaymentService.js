import BaseService from './BaseService.js';
import PaymentRepository from '../repositories/PaymentRepository.js';
import OrderRepository from '../repositories/OrderRepository.js';

/**
 * Payment Service
 * Handles payment processing and payment-related business logic
 */
class PaymentService extends BaseService {
  constructor() {
    super(PaymentRepository);
    this.orderRepository = OrderRepository;
  }

  /**
   * Process payment for an order
   * @param {String} restaurantId - Restaurant ID
   * @param {String} orderId - Order ID
   * @param {Object} paymentData - Payment data
   * @returns {Promise<Object>} Processed payment
   */
  async processPayment(restaurantId, orderId, paymentData) {
    try {
      const { amount, paymentMethod, transactionId, cardDetails, digitalPaymentDetails, processedBy, notes } = paymentData;

      // Validate order exists and belongs to restaurant
      const order = await this.orderRepository.findById(orderId);
      if (!order) {
        throw this.createError('Order not found', 404, 'NotFoundError');
      }

      if (order.restaurantId.toString() !== restaurantId) {
        throw this.createError('Order does not belong to this restaurant', 403, 'AuthorizationError');
      }

      // Check if order is already paid
      if (order.isPaid) {
        throw this.createError('Order is already paid', 400, 'ValidationError');
      }

      // Validate payment amount
      if (amount < order.total) {
        throw this.createError('Payment amount is less than order total', 400, 'ValidationError');
      }

      // Create payment record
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
        status: 'completed'
      });

      // Update order as paid
      await this.orderRepository.findByIdAndUpdate(orderId, { 
        isPaid: true,
        paidAt: new Date(),
        status: order.status === 'ready' ? 'completed' : order.status
      });

      return payment;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get payment details
   * @param {String} restaurantId - Restaurant ID
   * @param {String} paymentId - Payment ID
   * @returns {Promise<Object>} Payment details
   */
  async getPaymentDetails(restaurantId, paymentId) {
    try {
      const payment = await this.repository.findById(paymentId, 'orderId processedBy');
      if (!payment) {
        throw this.createError('Payment not found', 404, 'NotFoundError');
      }

      if (payment.restaurantId.toString() !== restaurantId) {
        throw this.createError('Payment does not belong to this restaurant', 403, 'AuthorizationError');
      }

      return payment;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get payments with filtering and pagination
   * @param {String} restaurantId - Restaurant ID
   * @param {Object} filters - Filter options
   * @returns {Promise<Object>} Payments with pagination
   */
  async getPayments(restaurantId, filters = {}) {
    try {
      const { startDate, endDate, paymentMethod, page = 1, limit = 20 } = filters;
      
      let criteria = { restaurantId };
      
      if (paymentMethod) criteria.paymentMethod = paymentMethod;
      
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
   * Process refund
   * @param {String} restaurantId - Restaurant ID
   * @param {String} paymentId - Payment ID
   * @param {Object} refundData - Refund data
   * @returns {Promise<Object>} Refund details
   */
  async processRefund(restaurantId, paymentId, refundData) {
    try {
      const { amount, reason, processedBy } = refundData;

      const payment = await this.repository.findById(paymentId);
      if (!payment) {
        throw this.createError('Payment not found', 404, 'NotFoundError');
      }

      if (payment.restaurantId.toString() !== restaurantId) {
        throw this.createError('Payment does not belong to this restaurant', 403, 'AuthorizationError');
      }

      if (payment.status !== 'completed') {
        throw this.createError('Cannot refund incomplete payment', 400, 'ValidationError');
      }

      // Check refund amount
      const availableRefundAmount = payment.amount - payment.totalRefunded;
      if (amount > availableRefundAmount) {
        throw this.createError('Refund amount exceeds available amount', 400, 'ValidationError');
      }

      // Add refund to payment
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
}

export default new PaymentService();
