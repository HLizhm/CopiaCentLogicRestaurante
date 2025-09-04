import api from './api.js';

class SubscriptionService {
  
  async getCurrentSubscription() {
    try {
      const response = await api.get('/subscriptions/current');
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async getAvailablePlans() {
    try {
      const response = await api.get('/subscriptions/plans');
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async getPlan(planId) {
    try {
      const response = await api.get(`/subscriptions/plans/${planId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async changePlan(planId) {
    try {
      const response = await api.post('/subscriptions/change-plan', { planId });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async cancelSubscription(cancellationData) {
    try {
      const response = await api.post('/subscriptions/cancel', cancellationData);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async reactivateSubscription() {
    try {
      const response = await api.post('/subscriptions/reactivate');
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async getBillingHistory(filters = {}) {
    try {
      const params = new URLSearchParams();
      
      if (filters.startDate) params.append('startDate', filters.startDate);
      if (filters.endDate) params.append('endDate', filters.endDate);
      if (filters.status) params.append('status', filters.status);
      if (filters.page) params.append('page', filters.page);
      if (filters.limit) params.append('limit', filters.limit);

      const queryString = params.toString();
      const endpoint = `/subscriptions/billing${queryString ? `?${queryString}` : ''}`;
      
      const response = await api.get(endpoint);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async checkSubscriptionLimits(feature, requestedAmount = 1) {
    try {
      const response = await api.get(`/subscriptions/limits/${feature}`, {
        params: { requestedAmount }
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async getCurrentUsage() {
    try {
      const response = await api.get('/subscriptions/usage');
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  getPlanFeatures() {
    return {
      basic: {
        name: 'Plan Básico',
        price: 29,
        currency: 'USD',
        billing: 'monthly',
        features: {
          tables: 10,
          menuItems: 50,
          waiters: 3,
          orders: 1000,
          inventory: false,
          digitalPayments: false,
          analytics: 'basic',
          support: 'email',
          branches: 1
        },
        description: 'Perfecto para restaurantes pequeños'
      },
      professional: {
        name: 'Plan Profesional',
        price: 59,
        currency: 'USD',
        billing: 'monthly',
        features: {
          tables: 25,
          menuItems: 150,
          waiters: 10,
          orders: 5000,
          inventory: true,
          digitalPayments: true,
          analytics: 'advanced',
          support: 'priority',
          branches: 3,
          reservations: true
        },
        description: 'Ideal para restaurantes en crecimiento'
      },
      enterprise: {
        name: 'Plan Empresarial',
        price: 149,
        currency: 'USD',
        billing: 'monthly',
        features: {
          tables: 'unlimited',
          menuItems: 'unlimited',
          waiters: 'unlimited',
          orders: 'unlimited',
          inventory: true,
          digitalPayments: true,
          analytics: 'premium',
          support: '24/7',
          branches: 'unlimited',
          reservations: true,
          multiLocation: true,
          apiAccess: true
        },
        description: 'Para cadenas de restaurantes'
      }
    };
  }

  formatPlanPrice(plan) {
    if (!plan || !plan.price) return 'Gratis';
    
    const currency = plan.currency === 'USD' ? '$' : plan.currency;
    const billing = plan.billing === 'monthly' ? '/mes' : plan.billing === 'yearly' ? '/año' : '';
    
    return `${currency}${plan.price}${billing}`;
  }

  hasFeature(subscription, feature) {
    if (!subscription || !subscription.plan || !subscription.plan.features) return false;
    
    const features = subscription.plan.features;
    const value = features[feature];
    
    if (typeof value === 'boolean') return value;
    if (typeof value === 'number') return value > 0;
    if (typeof value === 'string') return value !== 'none' && value !== '';
    
    return false;
  }

  getFeatureLimit(subscription, feature) {
    if (!subscription || !subscription.plan || !subscription.plan.features) return 0;
    
    return subscription.plan.features[feature] || 0;
  }

  calculateUsagePercentage(current, limit) {
    if (!current || !limit || limit === 'unlimited') return 0;
    
    if (typeof limit === 'string') return 0;
    
    return Math.min(100, Math.round((current / limit) * 100));
  }

  isNearLimit(current, limit, threshold = 80) {
    if (!limit || limit === 'unlimited') return false;
    
    const percentage = this.calculateUsagePercentage(current, limit);
    return percentage >= threshold;
  }

  getSubscriptionStatus(subscription) {
    if (!subscription) {
      return { status: 'unknown', color: 'default', label: 'Desconocido' };
    }
    
    const statusMap = {
      active: { status: 'active', color: 'success', label: 'Activa' },
      inactive: { status: 'inactive', color: 'error', label: 'Inactiva' },
      cancelled: { status: 'cancelled', color: 'error', label: 'Cancelada' },
      suspended: { status: 'suspended', color: 'warning', label: 'Suspendida' },
      trial: { status: 'trial', color: 'info', label: 'Prueba' },
      expired: { status: 'expired', color: 'error', label: 'Expirada' }
    };
    
    return statusMap[subscription.status] || { status: 'unknown', color: 'default', label: 'Desconocido' };
  }

  getDaysRemaining(subscription) {
    if (!subscription || !subscription.endDate) return 0;
    
    const endDate = new Date(subscription.endDate);
    const today = new Date();
    const diffTime = endDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return Math.max(0, diffDays);
  }

  isExpiringSoon(subscription, threshold = 7) {
    const daysRemaining = this.getDaysRemaining(subscription);
    return daysRemaining > 0 && daysRemaining <= threshold;
  }
}

export default new SubscriptionService();
