import api from './api.js';

class MenuService {
  constructor() {
    this.baseURL = '/menu';
  }

  // Obtener todos los elementos del menú
  async getMenuItems(filters = {}) {
    try {
      const params = new URLSearchParams();
      
      if (filters.category) {
        params.append('category', filters.category);
      }
      
      if (filters.available !== undefined) {
        params.append('available', filters.available.toString());
      }

      const queryString = params.toString();
      const url = queryString ? `${this.baseURL}?${queryString}` : this.baseURL;
      
      const response = await api.get(url);
      return response.data;
    } catch (error) {
      console.error('Error al obtener elementos del menú:', error);
      throw this.handleError(error);
    }
  }

  // Obtener un elemento específico del menú
  async getMenuItem(id) {
    try {
      const response = await api.get(`${this.baseURL}/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener elemento del menú:', error);
      throw this.handleError(error);
    }
  }

  // Crear nuevo elemento del menú
  async createMenuItem(menuItemData) {
    try {
      const response = await api.post(this.baseURL, menuItemData);
      return response.data;
    } catch (error) {
      console.error('Error al crear elemento del menú:', error);
      throw this.handleError(error);
    }
  }

  // Actualizar elemento del menú
  async updateMenuItem(id, menuItemData) {
    try {
      const response = await api.put(`${this.baseURL}/${id}`, menuItemData);
      return response.data;
    } catch (error) {
      console.error('Error al actualizar elemento del menú:', error);
      throw this.handleError(error);
    }
  }

  // Eliminar elemento del menú
  async deleteMenuItem(id) {
    try {
      const response = await api.delete(`${this.baseURL}/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error al eliminar elemento del menú:', error);
      throw this.handleError(error);
    }
  }

  // Actualizar disponibilidad del elemento
  async updateMenuItemAvailability(id, available) {
    try {
      const response = await api.patch(`${this.baseURL}/${id}/availability`, { available });
      return response.data;
    } catch (error) {
      console.error('Error al actualizar disponibilidad:', error);
      throw this.handleError(error);
    }
  }

  // Obtener categorías del menú
  async getMenuCategories() {
    try {
      const response = await api.get(`${this.baseURL}/categories`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener categorías:', error);
      throw this.handleError(error);
    }
  }

  // Métodos de utilidad
  getCategoryOptions() {
    return [
      { key: 'entrada', label: 'Entradas' },
      { key: 'principal', label: 'Platos Principales' },
      { key: 'postre', label: 'Postres' },
      { key: 'bebida', label: 'Bebidas' },
      { key: 'especial', label: 'Especiales' }
    ];
  }

  formatPrice(price) {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  }

  getCategoryIcon(category) {
    const icons = {
      entrada: '🥗',
      principal: '🍽️',
      postre: '🍰',
      bebida: '🥤',
      especial: '⭐'
    };
    return icons[category] || '🍴';
  }

  getCategoryColor(category) {
    const colors = {
      entrada: 'success',
      principal: 'primary',
      postre: 'secondary',
      bebida: 'warning',
      especial: 'danger'
    };
    return colors[category] || 'default';
  }

  validateMenuItem(menuItem) {
    const errors = [];

    if (!menuItem.name || menuItem.name.trim().length === 0) {
      errors.push('El nombre es requerido');
    }

    if (menuItem.name && menuItem.name.length > 100) {
      errors.push('El nombre no puede tener más de 100 caracteres');
    }

    if (!menuItem.basePrice || menuItem.basePrice <= 0) {
      errors.push('El precio debe ser mayor a 0');
    }

    if (!menuItem.category) {
      errors.push('La categoría es requerida');
    }

    if (menuItem.description && menuItem.description.length > 500) {
      errors.push('La descripción no puede tener más de 500 caracteres');
    }

    if (menuItem.preparationTime && menuItem.preparationTime < 1) {
      errors.push('El tiempo de preparación debe ser mayor a 0 minutos');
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
          message: 'Elemento del menú no encontrado',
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

const menuService = new MenuService();
export default menuService;
