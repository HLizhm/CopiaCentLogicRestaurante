import BaseService from './BaseService.js';
import PrintJobRepository from '../repositories/PrintJobRepository.js';
import Order from '../models/Order.js';

class PrintJobService extends BaseService {
  constructor() {
    super(PrintJobRepository);
  }

  /**
   * Crea un trabajo de impresión de recibo a partir de un pago
   * @param {Object} payment - Documento de pago
   */
  async createReceiptFromPayment(payment) {
    try {
      const order = await Order.findById(payment.orderId).populate('items.menuItem', 'name');
      if (!order) {
        throw this.createError('Orden no encontrada para el pago', 404, 'NotFoundError');
      }

      const payload = {
        orderNumber: order.orderNumber,
        tableNumber: order.tableNumber,
        createdAt: order.createdAt,
        items: order.items.map(it => ({
          name: it.menuItem?.name || 'Item',
          quantity: it.quantity,
          unitPrice: it.finalPrice,
          total: it.finalPrice * it.quantity
        })),
        subtotal: order.subtotal,
        tax: order.tax,
        total: order.total,
        payment: {
          amount: payment.amount,
            method: payment.paymentMethod,
            paidAt: payment.createdAt
        }
      };

      const job = await this.repository.create({
        restaurantId: payment.restaurantId,
        orderId: payment.orderId,
        paymentId: payment._id,
        type: 'recibo',
        status: 'pendiente',
        payload
      });

      // Intenta enviar inmediatamente si el gestor de impresión está inicializado
      try {
        const { broadcastJob } = await import('../realtime/printManager.js');
        broadcastJob(job);
      } catch (err) {
        // Si no se puede enviar, permanecerá en pending
        console.error('Print broadcast error (continuing):', err.message);
      }

      return job;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async markJobSent(jobId) {
    return this.repository.findByIdAndUpdate(jobId, { status: 'enviado', attempts: 1, lastAttemptAt: new Date() });
  }

  async ackJob(jobId) {
    return this.repository.findByIdAndUpdate(jobId, { status: 'impreso', printedAt: new Date() });
  }
}

export default new PrintJobService();
