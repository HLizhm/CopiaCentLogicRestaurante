import { websocketManager } from './websocketManager.js';
import { printService } from './printService.js';
import { orderRealtimeService } from './orderRealtimeService.js';
import { paymentRealtimeService } from './paymentRealtimeService.js';
import { systemRealtimeService } from './systemRealtimeService.js';

export function initPrintManager(server) {
  websocketManager.init(server);
  websocketManager.startHeartbeat();
  
  console.log('🔌 WebSocket Manager initialized');
  console.log('🖨️ Print Service ready');
  console.log('📦 Order Realtime Service ready');
  console.log('💳 Payment Realtime Service ready');
  console.log('⚙️ System Realtime Service ready');
}

export function sendKitchenPrint(orderData) {
  return printService.sendKitchenOrder(orderData);
}

export function sendReceiptPrint(paymentData) {
  return printService.sendPaymentReceipt(paymentData);
}

export function getPrintQueue(restaurantId) {
  return printService.getPrintQueue(restaurantId);
}

export function getPrintHistory(restaurantId, limit) {
  return printService.getPrintHistory(restaurantId, limit);
}

export function retryPrintJob(jobId) {
  return printService.retryPrintJob(jobId);
}

export function cancelPrintJob(jobId) {
  return printService.cancelPrintJob(jobId);
}

export function broadcastJob(jobDoc) {
  const job = jobDoc.toObject ? jobDoc.toObject() : jobDoc;
  printService.addToPrintQueue({
    id: `legacy_${Date.now()}`,
    type: job.type || 'kitchen_order',
    restaurantId: job.restaurantId,
    data: job,
    createdAt: new Date(),
    status: 'pending'
  });
}

export { 
  websocketManager,
  printService,
  orderRealtimeService,
  paymentRealtimeService,
  systemRealtimeService
};
