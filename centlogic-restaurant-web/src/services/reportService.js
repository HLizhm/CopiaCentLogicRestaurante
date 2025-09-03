import api from './api.js';

class ReportService {
  
  async getSalesReport(filters = {}) {
    try {
      const params = new URLSearchParams();
      
      if (filters.startDate) params.append('startDate', filters.startDate);
      if (filters.endDate) params.append('endDate', filters.endDate);
      if (filters.period) params.append('period', filters.period);
      if (filters.groupBy) params.append('groupBy', filters.groupBy);

      const queryString = params.toString();
      const endpoint = `/reports/sales${queryString ? `?${queryString}` : ''}`;
      
      const response = await api.get(endpoint);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async getInventoryReport(restaurantId, filters = {}) {
    try {
      const params = new URLSearchParams();
      
      if (filters.category) params.append('category', filters.category);
      if (filters.lowStock) params.append('lowStock', filters.lowStock);
      if (filters.includeUsage) params.append('includeUsage', filters.includeUsage);

      const queryString = params.toString();
      const endpoint = `/restaurants/${restaurantId}/ingredients/report${queryString ? `?${queryString}` : ''}`;
      
      const response = await api.get(endpoint);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async getStaffReport(filters = {}) {
    try {
      const params = new URLSearchParams();
      
      if (filters.startDate) params.append('startDate', filters.startDate);
      if (filters.endDate) params.append('endDate', filters.endDate);
      if (filters.staffId) params.append('staffId', filters.staffId);
      if (filters.includePerformance) params.append('includePerformance', filters.includePerformance);

      const queryString = params.toString();
      const endpoint = `/staff/report${queryString ? `?${queryString}` : ''}`;
      
      const response = await api.get(endpoint);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async getOrdersReport(filters = {}) {
    try {
      const params = new URLSearchParams();
      
      if (filters.startDate) params.append('startDate', filters.startDate);
      if (filters.endDate) params.append('endDate', filters.endDate);
      if (filters.status) params.append('status', filters.status);
      if (filters.tableId) params.append('tableId', filters.tableId);
      if (filters.groupBy) params.append('groupBy', filters.groupBy);

      const queryString = params.toString();
      const endpoint = `/orders/report${queryString ? `?${queryString}` : ''}`;
      
      const response = await api.get(endpoint);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async getDashboardMetrics(filters = {}) {
    try {
      const params = new URLSearchParams();
      
      if (filters.period) params.append('period', filters.period);
      if (filters.startDate) params.append('startDate', filters.startDate);
      if (filters.endDate) params.append('endDate', filters.endDate);

      const queryString = params.toString();
      const endpoint = `/reports/dashboard${queryString ? `?${queryString}` : ''}`;
      
      const response = await api.get(endpoint);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async exportToPDF(reportType, filters = {}) {
    try {
      const params = new URLSearchParams();
      Object.keys(filters).forEach(key => {
        if (filters[key] !== undefined && filters[key] !== null) {
          params.append(key, filters[key]);
        }
      });

      const queryString = params.toString();
      const endpoint = `/reports/${reportType}/pdf${queryString ? `?${queryString}` : ''}`;
      
      const response = await api.get(endpoint, {
        responseType: 'blob'
      });
      
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async exportToExcel(reportType, filters = {}) {
    try {
      const params = new URLSearchParams();
      Object.keys(filters).forEach(key => {
        if (filters[key] !== undefined && filters[key] !== null) {
          params.append(key, filters[key]);
        }
      });

      const queryString = params.toString();
      const endpoint = `/reports/${reportType}/excel${queryString ? `?${queryString}` : ''}`;
      
      const response = await api.get(endpoint, {
        responseType: 'blob'
      });
      
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  getAvailablePeriods() {
    return [
      { value: 'today', label: 'Hoy' },
      { value: 'yesterday', label: 'Ayer' },
      { value: 'this_week', label: 'Esta Semana' },
      { value: 'last_week', label: 'Semana Pasada' },
      { value: 'this_month', label: 'Este Mes' },
      { value: 'last_month', label: 'Mes Pasado' },
      { value: 'this_quarter', label: 'Este Trimestre' },
      { value: 'last_quarter', label: 'Trimestre Pasado' },
      { value: 'this_year', label: 'Este Año' },
      { value: 'last_year', label: 'Año Pasado' },
      { value: 'custom', label: 'Personalizado' }
    ];
  }

  getGroupByOptions() {
    return [
      { value: 'day', label: 'Por Día' },
      { value: 'week', label: 'Por Semana' },
      { value: 'month', label: 'Por Mes' },
      { value: 'quarter', label: 'Por Trimestre' },
      { value: 'year', label: 'Por Año' },
      { value: 'hour', label: 'Por Hora' },
      { value: 'table', label: 'Por Mesa' },
      { value: 'waiter', label: 'Por Mesero' },
      { value: 'category', label: 'Por Categoría' }
    ];
  }

  periodToDateRange(period) {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    switch (period) {
      case 'today':
        return {
          startDate: today,
          endDate: new Date(today.getTime() + 24 * 60 * 60 * 1000 - 1)
        };
      
      case 'yesterday':
        const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000);
        return {
          startDate: yesterday,
          endDate: new Date(yesterday.getTime() + 24 * 60 * 60 * 1000 - 1)
        };
      
      case 'this_week':
        const thisWeekStart = new Date(today);
        thisWeekStart.setDate(today.getDate() - today.getDay());
        return {
          startDate: thisWeekStart,
          endDate: new Date(thisWeekStart.getTime() + 7 * 24 * 60 * 60 * 1000 - 1)
        };
      
      case 'last_week':
        const lastWeekStart = new Date(today);
        lastWeekStart.setDate(today.getDate() - today.getDay() - 7);
        return {
          startDate: lastWeekStart,
          endDate: new Date(lastWeekStart.getTime() + 7 * 24 * 60 * 60 * 1000 - 1)
        };
      
      case 'this_month':
        return {
          startDate: new Date(today.getFullYear(), today.getMonth(), 1),
          endDate: new Date(today.getFullYear(), today.getMonth() + 1, 0, 23, 59, 59)
        };
      
      case 'last_month':
        return {
          startDate: new Date(today.getFullYear(), today.getMonth() - 1, 1),
          endDate: new Date(today.getFullYear(), today.getMonth(), 0, 23, 59, 59)
        };
      
      case 'this_quarter':
        const quarterStart = new Date(today.getFullYear(), Math.floor(today.getMonth() / 3) * 3, 1);
        const quarterEnd = new Date(today.getFullYear(), Math.floor(today.getMonth() / 3) * 3 + 3, 0, 23, 59, 59);
        return {
          startDate: quarterStart,
          endDate: quarterEnd
        };
      
      case 'this_year':
        return {
          startDate: new Date(today.getFullYear(), 0, 1),
          endDate: new Date(today.getFullYear(), 11, 31, 23, 59, 59)
        };
      
      case 'last_year':
        return {
          startDate: new Date(today.getFullYear() - 1, 0, 1),
          endDate: new Date(today.getFullYear() - 1, 11, 31, 23, 59, 59)
        };
      
      default:
        return {
          startDate: today,
          endDate: today
        };
    }
  }

  formatDateForAPI(date) {
    if (!date) return '';
    
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    
    return `${year}-${month}-${day}`;
  }

  downloadFile(blob, filename) {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(link);
  }

  calculateVariation(current, previous) {
    if (!previous || previous === 0) return current > 0 ? 100 : 0;
    
    return ((current - previous) / previous) * 100;
  }

  formatCurrency(amount, currency = 'USD') {
    if (!amount) return '$0.00';
    
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2
    }).format(amount);
  }

  formatPercentage(value, decimals = 1) {
    if (value === null || value === undefined) return '0%';
    
    return `${value.toFixed(decimals)}%`;
  }

  formatNumber(value, decimals = 0) {
    if (value === null || value === undefined) return '0';
    
    return new Intl.NumberFormat('es-ES', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(value);
  }
}

export default new ReportService();
