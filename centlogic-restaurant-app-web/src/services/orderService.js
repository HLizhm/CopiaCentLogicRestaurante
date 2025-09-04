import api from './api.js';

class OrderService {
  constructor() {
    this.baseURL = '/orders';
  }

  // Obtener todos los pedidos
  async getOrders(filters = {}) {
    try {
      const params = new URLSearchParams();
      
      if (filters.status) {
        params.append('status', filters.status);
      }
      
      if (filters.tableNumber) {
        params.append('tableNumber', filters.tableNumber.toString());
      }

      if (filters.waiterId) {
        params.append('waiterId', filters.waiterId);
      }

      const queryString = params.toString();
      const url = queryString ? `${this.baseURL}?${queryString}` : this.baseURL;
      
      const response = await api.get(url);
      return response.data;
    } catch (error) {
      console.error('Error al obtener pedidos:', error);
      throw this.handleError(error);
    }
  }

  // Obtener pedidos activos
  async getActiveOrders() {
    try {
      const response = await api.get(`${this.baseURL}/active`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener pedidos activos:', error);
      throw this.handleError(error);
    }
  }

  // Obtener un pedido específico
  async getOrder(id) {
    try {
      const response = await api.get(`${this.baseURL}/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener pedido:', error);
      throw this.handleError(error);
    }
  }

  // Obtener pedidos por mesa
  async getOrdersByTable(tableId) {
    try {
      const response = await api.get(`${this.baseURL}/table/${tableId}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener pedidos de la mesa:', error);
      throw this.handleError(error);
    }
  }

  // Crear nuevo pedido
  async createOrder(orderData) {
    try {
      const response = await api.post(this.baseURL, orderData);
      return response.data;
    } catch (error) {
      console.error('Error al crear pedido:', error);
      throw this.handleError(error);
    }
  }

  // Actualizar pedido
  async updateOrder(id, orderData) {
    try {
      const response = await api.put(`${this.baseURL}/${id}`, orderData);
      return response.data;
    } catch (error) {
      console.error('Error al actualizar pedido:', error);
      throw this.handleError(error);
    }
  }

  // Actualizar estado del pedido
  async updateOrderStatus(id, status) {
    try {
      const response = await api.patch(`${this.baseURL}/${id}/status`, { status });
      return response.data;
    } catch (error) {
      console.error('Error al actualizar estado del pedido:', error);
      throw this.handleError(error);
    }
  }

  // Eliminar pedido
  async deleteOrder(id) {
    try {
      const response = await api.delete(`${this.baseURL}/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error al eliminar pedido:', error);
      throw this.handleError(error);
    }
  }

  // Agregar item al pedido
  async addOrderItem(orderId, itemData) {
    try {
      const response = await api.post(`${this.baseURL}/${orderId}/items`, itemData);
      return response.data;
    } catch (error) {
      console.error('Error al agregar item al pedido:', error);
      throw this.handleError(error);
    }
  }

  // Actualizar item del pedido
  async updateOrderItem(orderId, itemId, itemData) {
    try {
      const response = await api.put(`${this.baseURL}/${orderId}/items/${itemId}`, itemData);
      return response.data;
    } catch (error) {
      console.error('Error al actualizar item del pedido:', error);
      throw this.handleError(error);
    }
  }

  // Remover item del pedido
  async removeOrderItem(orderId, itemId) {
    try {
      const response = await api.delete(`${this.baseURL}/${orderId}/items/${itemId}`);
      return response.data;
    } catch (error) {
      console.error('Error al remover item del pedido:', error);
      throw this.handleError(error);
    }
  }

  // Obtener ingredientes disponibles para personalización
  async getAvailableIngredients() {
    try {
      const response = await api.get(`${this.baseURL}/custom-menu/ingredients`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener ingredientes disponibles:', error);
      throw this.handleError(error);
    }
  }

  // Calcular costo de menú personalizado
  async calculateCustomMenuCost(customizationData) {
    try {
      const response = await api.post(`${this.baseURL}/custom-menu/calculate`, customizationData);
      return response.data;
    } catch (error) {
      console.error('Error al calcular costo de menú personalizado:', error);
      throw this.handleError(error);
    }
  }

  // Crear menú personalizado
  async createCustomMenu(menuData) {
    try {
      const response = await api.post(`${this.baseURL}/custom-menu`, menuData);
      return response.data;
    } catch (error) {
      console.error('Error al crear menú personalizado:', error);
      throw this.handleError(error);
    }
  }

  // Métodos de utilidad
  getStatusOptions() {
    return [
      { key: 'pendiente', label: 'Pendiente', color: 'warning' },
      { key: 'preparando', label: 'Preparando', color: 'primary' },
      { key: 'listo', label: 'Listo', color: 'success' },
      { key: 'servido', label: 'Servido', color: 'default' },
      { key: 'cancelado', label: 'Cancelado', color: 'danger' }
    ];
  }

  getPaymentMethodOptions() {
    return [
      { key: 'efectivo', label: 'Efectivo', icon: '💵' },
      { key: 'tarjeta', label: 'Tarjeta', icon: '💳' },
      { key: 'movil', label: 'Pago Móvil', icon: '📱' }
    ];
  }

  getStatusColor(status) {
    const statusMap = {
      pendiente: 'warning',
      preparando: 'primary',
      listo: 'success',
      servido: 'default',
      cancelado: 'danger'
    };
    return statusMap[status] || 'default';
  }

  getStatusIcon(status) {
    const statusMap = {
      pendiente: '⏳',
      preparando: '👨‍🍳',
      listo: '✅',
      servido: '🍽️',
      cancelado: '❌'
    };
    return statusMap[status] || '📋';
  }

  formatOrderNumber(orderNumber) {
    return orderNumber || 'N/A';
  }

  formatCurrency(amount) {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount || 0);
  }

  formatDateTime(date) {
    if (!date) return 'N/A';
    
    return new Intl.DateTimeFormat('es-CO', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(new Date(date));
  }

  formatTime(date) {
    if (!date) return 'N/A';
    
    return new Intl.DateTimeFormat('es-CO', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(new Date(date));
  }

  calculateItemTotal(item) {
    return (item.finalPrice || item.basePrice || 0) * (item.quantity || 1);
  }

  validateOrderData(orderData) {
    const errors = [];

    if (!orderData.tableNumber || orderData.tableNumber <= 0) {
      errors.push('El número de mesa es requerido y debe ser mayor a 0');
    }

    if (!orderData.items || orderData.items.length === 0) {
      errors.push('El pedido debe tener al menos un elemento');
    }

    if (orderData.items) {
      orderData.items.forEach((item, index) => {
        if (!item.menuItem) {
          errors.push(`El elemento ${index + 1} debe tener un menú asociado`);
        }
        if (!item.quantity || item.quantity <= 0) {
          errors.push(`El elemento ${index + 1} debe tener una cantidad mayor a 0`);
        }
      });
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  validateOrderItem(item) {
    const errors = [];

    if (!item.menuItem) {
      errors.push('Debe seleccionar un elemento del menú');
    }

    if (!item.quantity || item.quantity <= 0) {
      errors.push('La cantidad debe ser mayor a 0');
    }

    if (item.specialInstructions && item.specialInstructions.length > 200) {
      errors.push('Las instrucciones especiales no pueden tener más de 200 caracteres');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // Manejo de errores centralizado
  handleError(error) {
    if (error.response) {
      // Error de respuesta del servidor
      const { data, status } = error.response;
      
      if (status === 403) {
        return {
          status: 'error',
          message: 'No tienes permisos para realizar esta acción',
          code: 'FORBIDDEN'
        };
      }
      
      if (status === 404) {
        return {
          status: 'error',
          message: 'Pedido no encontrado',
          code: 'NOT_FOUND'
        };
      }
      
      return {
        status: 'error',
        message: data?.message || 'Error en el servidor',
        code: data?.code || 'SERVER_ERROR'
      };
    }
    
    if (error.request) {
      // Error de red
      return {
        status: 'error',
        message: 'Error de conexión. Verifica tu conexión a internet.',
        code: 'NETWORK_ERROR'
      };
    }
    
    // Error del cliente
    return {
      status: 'error',
      message: error.message || 'Error inesperado',
      code: 'CLIENT_ERROR'
    };
  }
}

const orderService = new OrderService();
export default orderService;
