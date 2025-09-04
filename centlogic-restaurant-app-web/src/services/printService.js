import api from './api';
import { websocketService } from './websocketService';

class PrintService {
  constructor() {
    this.isConnected = false;
    this.printerStatus = 'disconnected';
    
    // Escuchar eventos de WebSocket para estado de impresora
    websocketService.on('printer_status', this.handlePrinterStatus.bind(this));
    websocketService.on('print_job_completed', this.handleJobCompleted.bind(this));
    websocketService.on('print_job_failed', this.handleJobFailed.bind(this));
  }

  // ===============================
  // CONTROL MANUAL DE IMPRESIÓN
  // ===============================

  async printKitchenOrder(orderId) {
    try {
      const response = await api.post(`/api/print/kitchen/${orderId}`);
      return response.data;
    } catch (error) {
      console.error('Error printing kitchen order:', error);
      throw error;
    }
  }

  async printReceipt(paymentId) {
    try {
      const response = await api.post(`/api/print/receipt/${paymentId}`);
      return response.data;
    } catch (error) {
      console.error('Error printing receipt:', error);
      throw error;
    }
  }

  async testPrinter() {
    try {
      const response = await api.post('/api/print/test');
      return response.data;
    } catch (error) {
      console.error('Error testing printer:', error);
      throw error;
    }
  }

  // ===============================
  // GESTIÓN DE COLA
  // ===============================

  async getPrintQueue() {
    try {
      const response = await api.get('/api/print/queue');
      return response.data;
    } catch (error) {
      console.error('Error getting print queue:', error);
      throw error;
    }
  }

  async getPrintHistory(limit = 50) {
    try {
      const response = await api.get(`/api/print/history?limit=${limit}`);
      return response.data;
    } catch (error) {
      console.error('Error getting print history:', error);
      throw error;
    }
  }

  async retryPrintJob(jobId) {
    try {
      const response = await api.post(`/api/print/retry/${jobId}`);
      return response.data;
    } catch (error) {
      console.error('Error retrying print job:', error);
      throw error;
    }
  }

  async cancelPrintJob(jobId) {
    try {
      const response = await api.delete(`/api/print/cancel/${jobId}`);
      return response.data;
    } catch (error) {
      console.error('Error canceling print job:', error);
      throw error;
    }
  }

  // ===============================
  // EVENTOS EN TIEMPO REAL
  // ===============================

  handlePrinterStatus(data) {
    this.printerStatus = data.status;
    this.isConnected = data.connected;
    
    // Emitir evento para componentes que escuchan
    window.dispatchEvent(new CustomEvent('printerStatusChange', {
      detail: { status: data.status, connected: data.connected }
    }));
  }

  handleJobCompleted(data) {
    console.log('Print job completed:', data);
    
    // Notificación de éxito
    window.dispatchEvent(new CustomEvent('printJobCompleted', {
      detail: data
    }));
  }

  handleJobFailed(data) {
    console.error('Print job failed:', data);
    
    // Notificación de error
    window.dispatchEvent(new CustomEvent('printJobFailed', {
      detail: data
    }));
  }

  // ===============================
  // ESTADO DE CONEXIÓN
  // ===============================

  getPrinterStatus() {
    return {
      connected: this.isConnected,
      status: this.printerStatus
    };
  }

  isPrinterReady() {
    return this.isConnected && this.printerStatus === 'ready';
  }
}

export const printService = new PrintService();
export default printService;
