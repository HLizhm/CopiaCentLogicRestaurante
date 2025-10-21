import api from './api';
import { websocketService } from './websocketService';

class PrintService {
  constructor() {
    this.isConnected = false;
    this.printerStatus = 'disconnected';
    this.ticketWidthMM = 58; // default thermal roll width (58mm)
    
    // Escuchar eventos de WebSocket para estado de impresora
    websocketService.on('printer_status', this.handlePrinterStatus.bind(this));
    websocketService.on('print_job_completed', this.handleJobCompleted.bind(this));
    websocketService.on('print_job_failed', this.handleJobFailed.bind(this));
  }

  // ===== Auto print flows (ESC/POS -> plain text -> browser print) =====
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

  // ===== Tickets management and PDF helpers =====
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

  // ===== Helpers for browser printing =====
  async _fetchBlob(url) {
    const token = localStorage.getItem('authToken');
    const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) throw new Error('Error obteniendo archivo de impresión');
    return await res.blob();
  }

  _stripEscPos(raw) {
    // Remove non-printable control characters and ESC/POS sequences.
    // Approach: keep only printable ASCII (32-126) and standard whitespace (tab, newline, carriage return).
    const cleaned = Array.from(raw)
      .map((ch) => ch.charCodeAt(0))
      .filter((code) =>
        // allow tab(9), LF(10), CR(13)
        code === 9 || code === 10 || code === 13 ||
        // printable ascii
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
      /* Force thermal width and remove printer margins to match ESC/POS roll */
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
    // revoke later; the browser will keep it alive for the tab
    setTimeout(() => URL.revokeObjectURL(pdfUrl), 60_000);
  }

  setTicketWidthMM(mm) {
    if (typeof mm === 'number' && mm >= 40 && mm <= 90) {
      this.ticketWidthMM = mm;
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