import api from './api.js';

class AuthService {
  async login(credentials) {
    try {
      const response = await api.post('/auth/login', credentials);
      
      if (response.data.status === 'success') {
        const { token, user } = response.data.data;
        
        // Guardar token y usuario en localStorage
        localStorage.setItem('authToken', token);
        localStorage.setItem('authUser', JSON.stringify(user));
        
        return response.data;
      }
      
      throw new Error(response.data.message);
    } catch (error) {
      throw error;
    }
  }

  async register(userData) {
    try {
      const response = await api.post('/auth/register', userData);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async registerOwner(ownerData) {
    try {
      const response = await api.post('/auth/register-owner', ownerData);
      
      if (response.data.status === 'success') {
        const { token, user } = response.data.data;
        
        // Guardar token y usuario en localStorage
        localStorage.setItem('authToken', token);
        localStorage.setItem('authUser', JSON.stringify(user));
      }
      
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async createStaff(staffData) {
    try {
      const response = await api.post('/auth/create-staff', staffData);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async getProfile() {
    try {
      const response = await api.get('/auth/me');
      
      if (response.data.status === 'success') {
        // Actualizar usuario en localStorage
        localStorage.setItem('authUser', JSON.stringify(response.data.data.user));
      }
      
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async logout() {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      // Continuar con logout local aunque falle el servidor
      console.warn('Error al hacer logout en servidor:', error);
    } finally {
      // Limpiar datos locales
      localStorage.removeItem('authToken');
      localStorage.removeItem('authUser');
    }
  }

  isAuthenticated() {
    const token = localStorage.getItem('authToken');
    const user = localStorage.getItem('authUser');
    return !!(token && user);
  }

  getCurrentUser() {
    try {
      const userStr = localStorage.getItem('authUser');
      return userStr ? JSON.parse(userStr) : null;
    } catch (error) {
      console.error('Error al obtener usuario actual:', error);
      return null;
    }
  }

  getToken() {
    return localStorage.getItem('authToken');
  }

  hasRole(role) {
    const user = this.getCurrentUser();
    return user?.role === role;
  }

  isOwner() {
    return this.hasRole('propietario');
  }

  isAdmin() {
    return this.hasRole('administrador') || this.hasRole('gerente');
  }

  canManageStaff() {
    return this.isOwner() || this.isAdmin();
  }
}

export default new AuthService();
