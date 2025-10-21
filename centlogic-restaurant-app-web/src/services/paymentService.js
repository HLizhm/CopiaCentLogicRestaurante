import api from './api.js';

class PaymentService {
  constructor() {
    this.baseURL = '/payments';
  }

  async getPayments(filters = {}) {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => {
      if (v !== undefined && v !== null) params.append(k, v);
    });
    const qs = params.toString();
    const url = qs ? `${this.baseURL}?${qs}` : this.baseURL;
    const res = await api.get(url);
    return res.data;
  }

  async getPayment(id) {
    const res = await api.get(`${this.baseURL}/${id}`);
    return res.data;
  }

  async processPayment(payload) {
    const res = await api.post(`${this.baseURL}/process`, payload);
    return res.data;
  }

  async refundPayment(id, payload = {}) {
    const res = await api.post(`${this.baseURL}/${id}/refund`, payload);
    return res.data;
  }

  async getPaymentMethods() {
    const res = await api.get(`${this.baseURL}/methods`);
    return res.data;
  }

  async getDailySummary(params = {}) {
    const res = await api.get(`${this.baseURL}/daily-summary`, { params });
    return res.data;
  }

  async processTip(id, payload) {
    const res = await api.post(`${this.baseURL}/${id}/tip`, payload);
    return res.data;
  }

  async reprintReceipt(id) {
    const res = await api.post(`${this.baseURL}/${id}/reprint-receipt`);
    return res.data;
  }
}

const paymentService = new PaymentService();
export default paymentService;