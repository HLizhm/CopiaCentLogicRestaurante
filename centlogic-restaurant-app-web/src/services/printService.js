import api from './api';
import { websocketService } from './websocketService';

class PrintService {
  constructor() {
    this.isConnected = false;
    this.printerStatus = 'disconnected';
    this.ticketWidthMM = 58; // default thermal roll width
    this.printMode = 'auto'; // 'auto', 'server', 'browser'
    
    // Escuchar eventos de WebSocket
    websocketService.on('printer_status', this.handlePrinterStatus.bind(this));
    websocketService.on('print_job_completed', this.handleJobCompleted.bind(this));
    websocketService.on('print_job_failed', this.handleJobFailed.bind(this));
  }

  // ===============================
  // CONTROL DE MODO DE IMPRESIÓN
  // ===============================

  setPrintMode(mode) {
    const validModes = ['auto', 'server', 'browser'];
    if (validModes.includes(mode)) {
      this.printMode = mode;
    }
  }

  getPrintMode() {
    return this.printMode;
  }

  // ===============================
  // IMPRESIÓN INTELIGENTE (AUTO MODE)
  // ===============================

  async printKitchenOrder(orderId, orderNumber = 'orden') {
    try {
      if (this.printMode === 'browser' || 
          (this.printMode === 'auto' && !this.isPrinterReady())) {
        return await this.printKitchenEscPos(orderId, orderNumber);
      } else {
        return await this._printViaServer(`/api/print/kitchen/${orderId}`);
      }
    } catch (error) {
      console.error('Error printing kitchen order:', error);
      // Fallback to browser printing
      if (this.printMode !== 'browser') {
        console.log('Falling back to browser printing...');
        return await this.printKitchenEscPos(orderId, orderNumber);
      }
      throw error;
    }
  }

  async printReceipt(paymentId, orderNumber = 'recibo') {
    try {
      if (this.printMode === 'browser' || 
          (this.printMode === 'auto' && !this.isPrinterReady())) {
        return await this.printReceiptEscPos(paymentId, orderNumber);
      } else {
        return await this._printViaServer(`/api/print/receipt/${paymentId}`);
      }
    } catch (error) {
      console.error('Error printing receipt:', error);
      if (this.printMode !== 'browser') {
        console.log('Falling back to browser printing...');
        return await this.printReceiptEscPos(paymentId, orderNumber);
      }
      throw error;
    }
  }

  // ===============================
  // MÉTODOS SERVER (Primera Implementación)
  // ===============================

  async _printViaServer(endpoint) {
    const response = await api.post(endpoint);
    return response.data;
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

  // Gestión de cola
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
  // MÉTODOS BROWSER (Segunda Implementación)
  // ===============================

  async printOrderEscPos(orderId, orderNumber = 'orden') {
    const url = `${api.defaults.baseURL}/print/orders/${orderId}/receipt.escpos`;
    const blob = await this._fetchBlob(url);
    const text = await blob.text();
    const plain = this._stripEscPos(text);
    await this._printPlainText(plain, `recibo-${orderNumber}`);
  }

  async printKitchenEscPos(orderId, orderNumber = 'orden') {
    const url = `${api.defaults.baseURL}/print/orders/${orderId}/kitchen.escpos`;
    const blob = await this._fetchBlob(url);
    const text = await blob.text();
    const plain = this._stripEscPos(text);
    await this._printPlainText(plain, `cocina-${orderNumber}`);
  }

  async printReceiptEscPos(paymentId, orderNumber = 'recibo') {
    const url = `${api.defaults.baseURL}/print/receipts/${paymentId}/receipt.escpos`;
    const blob = await this._fetchBlob(url);
    const text = await blob.text();
    const plain = this._stripEscPos(text);
    await this._printPlainText(plain, `recibo-${orderNumber}`);
  }

  // Tickets management
  async listTickets() {
    const url = `${api.defaults.baseURL}/print/tickets`;
    const token = localStorage.getItem('authToken');
    const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) throw new Error('Error obteniendo tickets de impresión');
    return await res.json();
  }

  async markTicketViewed(ticketId) {
    const url = `${api.defaults.baseURL}/print/tickets/${ticketId}/view`;
    const token = localStorage.getItem('authToken');
    const res = await fetch(url, { method: 'PUT', headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) throw new Error('Error marcando ticket como visto');
    return await res.json();
  }

  async markTicketCompleted(ticketId) {
    const url = `${api.defaults.baseURL}/print/tickets/${ticketId}/complete`;
    const token = localStorage.getItem('authToken');
    const res = await fetch(url, { method: 'PUT', headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) throw new Error('Error marcando ticket como completado');
    return await res.json();
  }

  // PDF helpers
  async openOrderReceiptPDF(orderId) {
    const url = `${api.defaults.baseURL}/print/orders/${orderId}/receipt.pdf`;
    await this._openPdfInNewTab(url);
  }

  async openKitchenPDF(orderId) {
    const url = `${api.defaults.baseURL}/print/orders/${orderId}/kitchen.pdf`;
    await this._openPdfInNewTab(url);
  }

  async openTicketPDF(ticketId) {
    const url = `${api.defaults.baseURL}/print/tickets/${ticketId}/pdf`;
    await this._openPdfInNewTab(url);
  }

  async printTicketEscPos(ticketId, title = 'ticket') {
    const url = `${api.defaults.baseURL}/print/tickets/${ticketId}/escpos`;
    const blob = await this._fetchBlob(url);
    const text = await blob.text();
    const plain = this._stripEscPos(text);
    await this._printPlainText(plain, title);
  }

  // ===============================
  // HELPERS COMUNES
  // ===============================

  async _fetchBlob(url) {
    const token = localStorage.getItem('authToken');
    const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) throw new Error('Error obteniendo archivo de impresión');
    return await res.blob();
  }

  _stripEscPos(raw) {
    const cleaned = Array.from(raw)
      .map((ch) => ch.charCodeAt(0))
      .filter((code) =>
        code === 9 || code === 10 || code === 13 ||
        (code >= 32 && code <= 126)
      )
      .map((code) => String.fromCharCode(code))
      .join('');
    return cleaned.trim();
  }

  async _printPlainText(text, title = 'ticket') {
    const width = this.ticketWidthMM;
    const cleaned = text.replace(/\r\n/g,'\n').replace(/\n{3,}$/,'\n');
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8" /><title>${title}</title>
    <style>
      @page { size: ${width}mm auto; margin: 0; }
      html, body { margin:0; padding:0; }
      .ticket { font-family: monospace; white-space: pre; line-height:1.25; font-size:11px; width:${width}mm; box-sizing:border-box; padding: 2mm; }
      @media print { html,body { width:${width}mm; margin:0; padding:0; } }
    </style></head><body><div class="ticket">${cleaned.replace(/</g,'&lt;')}</div></body></html>`;
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    return await new Promise((resolve) => {
      const iframe = document.createElement('iframe');
      iframe.style.position = 'fixed';
      iframe.style.right = '0';
      iframe.style.bottom = '0';
      iframe.style.width = '0';
      iframe.style.height = '0';
      iframe.style.border = '0';
      iframe.src = url;
      iframe.onload = () => {
        iframe.contentWindow.focus();
        iframe.contentWindow.print();
        setTimeout(() => {
          URL.revokeObjectURL(url);
          iframe.remove();
          resolve();
        }, 1000);
      };
      document.body.appendChild(iframe);
    });
  }

  async _openPdfInNewTab(url) {
    const token = localStorage.getItem('authToken');
    const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) throw new Error('Error obteniendo PDF');
    const blob = await res.blob();
    const pdfUrl = URL.createObjectURL(blob);
    window.open(pdfUrl, '_blank', 'noopener,noreferrer');
    setTimeout(() => URL.revokeObjectURL(pdfUrl), 60_000);
  }

  setTicketWidthMM(mm) {
    if (typeof mm === 'number' && mm >= 40 && mm <= 90) {
      this.ticketWidthMM = mm;
    }
  }

  // ===============================
  // EVENTOS Y ESTADO (Comunes a ambas)
  // ===============================

  handlePrinterStatus(data) {
    this.printerStatus = data.status;
    this.isConnected = data.connected;
    
    window.dispatchEvent(new CustomEvent('printerStatusChange', {
      detail: { status: data.status, connected: data.connected }
    }));
  }

  handleJobCompleted(data) {
    console.log('Print job completed:', data);
    window.dispatchEvent(new CustomEvent('printJobCompleted', { detail: data }));
  }

  handleJobFailed(data) {
    console.error('Print job failed:', data);
    window.dispatchEvent(new CustomEvent('printJobFailed', { detail: data }));
  }

  getPrinterStatus() {
    return {
      connected: this.isConnected,
      status: this.printerStatus,
      mode: this.printMode
    };
  }

  isPrinterReady() {
    return this.isConnected && this.printerStatus === 'ready';
  }
}

export const printService = new PrintService();
export default printService;