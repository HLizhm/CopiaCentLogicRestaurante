import { websocketManager } from './websocketManager.js';

class PrintService {
  constructor() {
    this.printQueue = [];
    this.isProcessing = false;
  }

  async sendKitchenOrder(orderData) {
    const printJob = {
      id: `kitchen_${Date.now()}`,
      type: 'kitchen_order',
      restaurantId: orderData.restaurantId,
      orderId: orderData._id,
      data: {
        orderNumber: orderData.orderNumber,
        tableNumber: orderData.tableNumber,
        items: orderData.items.map(item => ({
          name: item.menuItem.name,
          quantity: item.quantity,
          notes: item.notes || '',
          modifications: item.modifications || []
        })),
        totalAmount: orderData.totalAmount,
        customerNotes: orderData.notes || '',
        timestamp: new Date().toISOString(),
        priority: this.calculatePriority(orderData)
      },
      createdAt: new Date(),
      status: 'pending'
    };

    this.addToPrintQueue(printJob);
    this.notifyPrintRequest(printJob);
    
    return printJob;
  }

  async sendPaymentReceipt(paymentData) {
    const printJob = {
      id: `receipt_${Date.now()}`,
      type: 'payment_receipt',
      restaurantId: paymentData.restaurantId,
      paymentId: paymentData._id,
      data: {
        receiptNumber: paymentData.receiptNumber || `REC-${Date.now()}`,
        orderNumber: paymentData.order.orderNumber,
        tableNumber: paymentData.order.tableNumber,
        items: paymentData.order.items.map(item => ({
          name: item.menuItem.name,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          total: item.quantity * item.unitPrice
        })),
        subtotal: paymentData.subtotal,
        tax: paymentData.tax,
        tip: paymentData.tip || 0,
        totalAmount: paymentData.totalAmount,
        paymentMethod: paymentData.paymentMethod,
        timestamp: new Date().toISOString(),
        restaurantInfo: paymentData.restaurantInfo
      },
      createdAt: new Date(),
      status: 'pending'
    };

    this.addToPrintQueue(printJob);
    this.notifyPrintRequest(printJob);
    
    return printJob;
  }

  addToPrintQueue(printJob) {
    this.printQueue.push(printJob);
    this.printQueue.sort((a, b) => b.data.priority - a.data.priority);
    
    if (!this.isProcessing) {
      this.processQueue();
    }
  }

  async processQueue() {
    if (this.printQueue.length === 0) {
      this.isProcessing = false;
      return;
    }

    this.isProcessing = true;
    const job = this.printQueue.shift();

    try {
      await this.processPrintJob(job);
      job.status = 'completed';
      job.completedAt = new Date();
    } catch (error) {
      console.error('Print job failed:', error);
      job.status = 'failed';
      job.error = error.message;
    }

    this.notifyPrintStatus(job);
    
    setTimeout(() => this.processQueue(), 1000);
  }

  async processPrintJob(job) {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log(`📄 Print job ${job.id} processed for ${job.type}`);
        resolve();
      }, 2000);
    });
  }

  calculatePriority(orderData) {
    let priority = 1;
    
    if (orderData.priority === 'urgent') priority += 3;
    if (orderData.priority === 'high') priority += 2;
    if (orderData.items?.length > 5) priority += 1;
    
    return priority;
  }

  notifyPrintRequest(printJob) {
    const message = {
      type: 'print_request',
      data: printJob
    };

    websocketManager.broadcastToRestaurant(
      printJob.restaurantId,
      message
    );

    websocketManager.broadcastToChannel(
      'kitchen_orders',
      message,
      printJob.restaurantId
    );
  }

  notifyPrintStatus(printJob) {
    const message = {
      type: 'print_status',
      data: {
        id: printJob.id,
        status: printJob.status,
        completedAt: printJob.completedAt,
        error: printJob.error
      }
    };

    websocketManager.broadcastToRestaurant(
      printJob.restaurantId,
      message
    );
  }

  getPrintQueue(restaurantId) {
    return this.printQueue.filter(job => 
      job.restaurantId === restaurantId
    );
  }

  getPrintHistory(restaurantId, limit = 50) {
    return this.printQueue
      .filter(job => job.restaurantId === restaurantId && job.status !== 'pending')
      .slice(-limit);
  }

  retryPrintJob(jobId) {
    const job = this.printQueue.find(j => j.id === jobId);
    if (job && job.status === 'failed') {
      job.status = 'pending';
      delete job.error;
      this.addToPrintQueue(job);
      return true;
    }
    return false;
  }

  cancelPrintJob(jobId) {
    const index = this.printQueue.findIndex(j => j.id === jobId);
    if (index !== -1) {
      const job = this.printQueue[index];
      if (job.status === 'pending') {
        this.printQueue.splice(index, 1);
        job.status = 'cancelled';
        this.notifyPrintStatus(job);
        return true;
      }
    }
    return false;
  }
}

export const printService = new PrintService();
export default printService;
