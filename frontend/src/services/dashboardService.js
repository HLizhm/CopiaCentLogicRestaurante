const API_URL = 'http://localhost:5000/api/v1/restaurant/dashboard';

export const fetchDashboardData = async (token) => {
  try {
    const response = await fetch(API_URL, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error('Error al obtener datos del panel');
    }

    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error('Dashboard service error:', error);
    throw error;
  }
};
