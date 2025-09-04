import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('authUser');
      window.location.href = '/auth/login';
    }
    
    if (!error.response) {
      console.error('Error de red:', error.message);
      return Promise.reject({
        message: 'Error de conexión. Verifique su conexión a internet.',
        status: 'network_error'
      });
    }
    
    return Promise.reject({
      message: error.response.data?.message || 'Error del servidor',
      status: error.response.status,
      errors: error.response.data?.errors || []
    });
  }
);

export const apiUtils = {
  buildUrl(endpoint, params = {}) {
    const url = new URL(endpoint, API_BASE_URL);
    Object.keys(params).forEach(key => {
      if (params[key] !== undefined && params[key] !== null) {
        url.searchParams.append(key, params[key]);
      }
    });
    return url.pathname + url.search;
  },

  formatError(error) {
    if (typeof error === 'string') return error;
    
    if (error.errors && Array.isArray(error.errors) && error.errors.length > 0) {
      return error.errors.join(', ');
    }
    
    return error.message || 'Error desconocido';
  },

  isErrorType(error, status) {
    return error.status === status;
  },

  isValidationError(error) {
    return this.isErrorType(error, 400) || (error.errors && error.errors.length > 0);
  },

  isAuthError(error) {
    return this.isErrorType(error, 401) || this.isErrorType(error, 403);
  },

  isNotFoundError(error) {
    return this.isErrorType(error, 404);
  },

  getCurrentUser() {
    try {
      const userStr = localStorage.getItem('authUser');
      return userStr ? JSON.parse(userStr) : null;
    } catch (error) {
      console.error('Error al obtener usuario actual:', error);
      return null;
    }
  },

  getCurrentRestaurantId() {
    const user = this.getCurrentUser();
    return user?.restaurantId || null;
  },

  hasPermission(requiredRoles) {
    const user = this.getCurrentUser();
    if (!user || !user.role) return false;
    
    const roles = Array.isArray(requiredRoles) ? requiredRoles : [requiredRoles];
    return roles.includes(user.role);
  }
};

export default api;
