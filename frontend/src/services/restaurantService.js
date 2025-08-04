const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const restaurantService = {
  /**
   * Check if current user has a restaurant
   */
  async checkRestaurant() {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/restaurant`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.status === 404) {
        return { hasRestaurant: false };
      }

      if (!response.ok) {
        throw new Error('Error al verificar restaurante');
      }

      const data = await response.json();
      return { hasRestaurant: true, restaurant: data.data };
    } catch (error) {
      console.error('Error checking restaurant:', error);
      throw error;
    }
  },

  /**
   * Create a new restaurant
   * @param {Object} restaurantData - Restaurant data
   */
  async createRestaurant(restaurantData) {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/restaurant/create`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(restaurantData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Error al crear restaurante');
      }

      return await response.json();
    } catch (error) {
      console.error('Error creating restaurant:', error);
      throw error;
    }
  }
};
