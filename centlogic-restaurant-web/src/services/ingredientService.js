import api from './api.js';

class IngredientService {
  async getIngredients(restaurantId, filters = {}) {
    try {
      const params = new URLSearchParams();
      
      if (filters.category) params.append('category', filters.category);
      if (filters.isAvailable !== undefined) params.append('isAvailable', filters.isAvailable);
      if (filters.isLowStock) params.append('isLowStock', filters.isLowStock);
      if (filters.search) params.append('search', filters.search);
      if (filters.page) params.append('page', filters.page);
      if (filters.limit) params.append('limit', filters.limit);

      const queryString = params.toString();
      const endpoint = `/restaurants/${restaurantId}/ingredients${queryString ? `?${queryString}` : ''}`;
      
      const response = await api.get(endpoint);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async getIngredient(restaurantId, ingredientId) {
    try {
      const response = await api.get(`/restaurants/${restaurantId}/ingredients/${ingredientId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async createIngredient(restaurantId, ingredientData) {
    try {
      const response = await api.post(`/restaurants/${restaurantId}/ingredients`, ingredientData);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async updateIngredient(restaurantId, ingredientId, updateData) {
    try {
      const response = await api.put(`/restaurants/${restaurantId}/ingredients/${ingredientId}`, updateData);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async deleteIngredient(restaurantId, ingredientId) {
    try {
      const response = await api.delete(`/restaurants/${restaurantId}/ingredients/${ingredientId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async getIngredientsByCategory(restaurantId, category) {
    try {
      const response = await api.get(`/restaurants/${restaurantId}/ingredients/category/${category}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async updateIngredientStock(restaurantId, ingredientId, stockData) {
    try {
      const response = await api.patch(`/restaurants/${restaurantId}/ingredients/${ingredientId}/stock`, stockData);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async getLowStockIngredients(restaurantId) {
    try {
      const response = await api.get(`/restaurants/${restaurantId}/ingredients/low-stock`);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async checkIngredientAvailability(restaurantId, ingredientChecks) {
    try {
      const response = await api.post(`/restaurants/${restaurantId}/ingredients/check-availability`, {
        ingredientChecks
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async getIngredientUsageStats(restaurantId, dateRange = {}) {
    try {
      const params = new URLSearchParams();
      if (dateRange.startDate) params.append('startDate', dateRange.startDate);
      if (dateRange.endDate) params.append('endDate', dateRange.endDate);

      const queryString = params.toString();
      const endpoint = `/restaurants/${restaurantId}/ingredients/usage-stats${queryString ? `?${queryString}` : ''}`;
      
      const response = await api.get(endpoint);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async bulkUpdateIngredientStock(restaurantId, updates) {
    try {
      const response = await api.patch(`/restaurants/${restaurantId}/ingredients/bulk-stock-update`, {
        updates
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  getIngredientCategories() {
    return [
      { value: 'vegetales', label: 'Vegetales' },
      { value: 'carnes', label: 'Carnes' },
      { value: 'pescados', label: 'Pescados y Mariscos' },
      { value: 'lacteos', label: 'Lácteos' },
      { value: 'cereales', label: 'Cereales y Granos' },
      { value: 'condimentos', label: 'Condimentos y Especias' },
      { value: 'bebidas', label: 'Bebidas' },
      { value: 'aceites', label: 'Aceites y Grasas' },
      { value: 'frutas', label: 'Frutas' },
      { value: 'panaderia', label: 'Panadería' },
      { value: 'otros', label: 'Otros' }
    ];
  }

  getMeasurementUnits() {
    return [
      { value: 'kg', label: 'Kilogramos' },
      { value: 'g', label: 'Gramos' },
      { value: 'l', label: 'Litros' },
      { value: 'ml', label: 'Mililitros' },
      { value: 'unidades', label: 'Unidades' },
      { value: 'porciones', label: 'Porciones' },
      { value: 'cajas', label: 'Cajas' },
      { value: 'bolsas', label: 'Bolsas' },
      { value: 'latas', label: 'Latas' },
      { value: 'botellas', label: 'Botellas' }
    ];
  }

  formatQuantity(quantity, unit) {
    if (!quantity || !unit) return '';
    
    const unitLabels = {
      'kg': 'kg',
      'g': 'g',
      'l': 'L',
      'ml': 'ml',
      'unidades': 'ud.',
      'porciones': 'porc.',
      'cajas': 'cajas',
      'bolsas': 'bolsas',
      'latas': 'latas',
      'botellas': 'bot.'
    };
    
    return `${quantity} ${unitLabels[unit] || unit}`;
  }

  isLowStock(ingredient) {
    return ingredient.currentStock <= ingredient.minimumStock;
  }

  getStockStatus(ingredient) {
    const { currentStock, minimumStock, maximumStock } = ingredient;
    
    if (currentStock <= minimumStock) {
      return {
        status: 'low',
        color: 'error',
        label: 'Stock Bajo'
      };
    }
    
    if (currentStock >= maximumStock) {
      return {
        status: 'high',
        color: 'warning',
        label: 'Stock Alto'
      };
    }
    
    const midPoint = (minimumStock + maximumStock) / 2;
    if (currentStock <= midPoint) {
      return {
        status: 'medium',
        color: 'warning',
        label: 'Stock Medio'
      };
    }
    
    return {
      status: 'optimal',
      color: 'success',
      label: 'Stock Óptimo'
    };
  }

  getStockPercentage(ingredient) {
    const { currentStock, minimumStock, maximumStock } = ingredient;
    
    if (maximumStock <= minimumStock) return 0;
    
    const percentage = ((currentStock - minimumStock) / (maximumStock - minimumStock)) * 100;
    return Math.max(0, Math.min(100, percentage));
  }
}

export default new IngredientService();
