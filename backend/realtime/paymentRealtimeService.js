import { websocketManager } from './websocketManager.js';

class PaymentRealtimeService {
  notifyPaymentProcessing(paymentData) {
    const message = {
      type: 'payment_processing',
      data: {
        id: paymentData._id,
        orderId: paymentData.orderId,
        amount: paymentData.totalAmount,
        method: paymentData.paymentMethod,
        timestamp: new Date().toISOString()
      }
    };

    websocketManager.broadcastToRestaurant(paymentData.restaurantId, message);
    websocketManager.broadcastToChannel('payments', message, paymentData.restaurantId);
  }

  notifyPaymentCompleted(paymentData) {
    const message = {
      type: 'payment_completed',
      data: {
        id: paymentData._id,
        orderId: paymentData.orderId,
        orderNumber: paymentData.order?.orderNumber,
        amount: paymentData.totalAmount,
        method: paymentData.paymentMethod,
        tip: paymentData.tip || 0,
        timestamp: new Date().toISOString(),
        receiptReady: true
      }
    };

    websocketManager.broadcastToRestaurant(paymentData.restaurantId, message);
    websocketManager.broadcastToChannel('payments', message, paymentData.restaurantId);
    websocketManager.broadcastToRole('cashier', message, paymentData.restaurantId);
  }

  notifyPaymentFailed(paymentData, errorMessage) {
    const message = {
      type: 'payment_failed',
      data: {
        id: paymentData._id,
        orderId: paymentData.orderId,
        amount: paymentData.totalAmount,
        method: paymentData.paymentMethod,
        error: errorMessage,
        timestamp: new Date().toISOString()
      }
    };

    websocketManager.broadcastToRestaurant(paymentData.restaurantId, message);
    websocketManager.broadcastToChannel('payments', message, paymentData.restaurantId);
  }

  notifyRefundProcessed(refundData) {
    const message = {
      type: 'refund_processed',
      data: {
        id: refundData._id,
        paymentId: refundData.paymentId,
        orderId: refundData.orderId,
        amount: refundData.amount,
        reason: refundData.reason,
        timestamp: new Date().toISOString()
      }
    };

    websocketManager.broadcastToRestaurant(refundData.restaurantId, message);
    websocketManager.broadcastToChannel('payments', message, refundData.restaurantId);
  }

  notifyReceiptPrinted(paymentData, receiptData) {
    const message = {
      type: 'receipt_printed',
      data: {
        paymentId: paymentData._id,
        orderId: paymentData.orderId,
        receiptNumber: receiptData.receiptNumber,
        timestamp: new Date().toISOString()
      }
    };

    websocketManager.broadcastToRestaurant(paymentData.restaurantId, message);
    websocketManager.broadcastToChannel('receipts', message, paymentData.restaurantId);
  }

  notifyPaymentMethodUpdate(restaurantId, availableMethods) {
    const message = {
      type: 'payment_methods_updated',
      data: {
        availableMethods,
        timestamp: new Date().toISOString()
      }
    };

    websocketManager.broadcastToRestaurant(restaurantId, message);
    websocketManager.broadcastToChannel('payments', message, restaurantId);
  }

  notifyTipProcessed(paymentData, tipAmount) {
    const message = {
      type: 'tip_processed',
      data: {
        paymentId: paymentData._id,
        orderId: paymentData.orderId,
        tipAmount,
        newTotal: paymentData.totalAmount,
        timestamp: new Date().toISOString()
      }
    };

    websocketManager.broadcastToRestaurant(paymentData.restaurantId, message);
    websocketManager.broadcastToChannel('payments', message, paymentData.restaurantId);
  }

  notifyDailyReportReady(restaurantId, reportData) {
    const message = {
      type: 'daily_report_ready',
      data: {
        date: reportData.date,
        totalSales: reportData.totalSales,
        totalTransactions: reportData.totalTransactions,
        timestamp: new Date().toISOString()
      }
    };

    websocketManager.broadcastToRestaurant(restaurantId, message);
    websocketManager.broadcastToRole('manager', message, restaurantId);
    websocketManager.broadcastToRole('admin', message, restaurantId);
  }
}

export const paymentRealtimeService = new PaymentRealtimeService();
export default paymentRealtimeService;
