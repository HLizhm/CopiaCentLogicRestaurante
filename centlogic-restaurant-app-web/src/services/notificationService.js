import { ingredientService } from './index.js';
import { subscriptionService } from './index.js';

class NotificationService {
  constructor() {
    this.notifications = [];
    this.listeners = [];
  }

  addListener(callback) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(listener => listener !== callback);
    };
  }

  notifyListeners() {
    this.listeners.forEach(callback => callback(this.notifications));
  }

  addNotification(notification) {
    const newNotification = {
      id: Date.now() + Math.random(),
      timestamp: new Date(),
      read: false,
      ...notification
    };

    this.notifications.unshift(newNotification);
    this.notifyListeners();
    
    return newNotification.id;
  }

  markAsRead(notificationId) {
    const notification = this.notifications.find(n => n.id === notificationId);
    if (notification) {
      notification.read = true;
      this.notifyListeners();
    }
  }

  markAllAsRead() {
    this.notifications.forEach(notification => {
      notification.read = true;
    });
    this.notifyListeners();
  }

  removeNotification(notificationId) {
    this.notifications = this.notifications.filter(n => n.id !== notificationId);
    this.notifyListeners();
  }

  clearNotifications() {
    this.notifications = [];
    this.notifyListeners();
  }

  getNotifications() {
    return this.notifications;
  }

  getUnreadNotifications() {
    return this.notifications.filter(n => !n.read);
  }

  getUnreadCount() {
    return this.getUnreadNotifications().length;
  }

  async checkLowStockAlerts(restaurantId) {
    try {
      const response = await ingredientService.getLowStockIngredients(restaurantId);
      const lowStockIngredients = response.data || [];

      lowStockIngredients.forEach(ingredient => {
        const existingAlert = this.notifications.find(
          n => n.type === 'low-stock' && 
               n.data?.ingredientId === ingredient._id && 
               !n.read
        );

        if (!existingAlert) {
          this.addNotification({
            type: 'low-stock',
            title: 'Stock Bajo',
            message: `${ingredient.name} tiene stock bajo (${ingredient.currentStock} ${ingredient.unit})`,
            severity: 'warning',
            data: {
              ingredientId: ingredient._id,
              ingredientName: ingredient.name,
              currentStock: ingredient.currentStock,
              minimumStock: ingredient.minimumStock,
              unit: ingredient.unit
            },
            actions: [
              {
                label: 'Ver Inventario',
                action: 'navigate',
                target: '/inventory'
              },
              {
                label: 'Actualizar Stock',
                action: 'update-stock',
                target: ingredient._id
              }
            ]
          });
        }
      });
    } catch (error) {
      console.error('Error al verificar alertas de stock bajo:', error);
    }
  }

  async checkSubscriptionLimits() {
    try {
      const subscription = await subscriptionService.getCurrentSubscription();
      const usage = await subscriptionService.getCurrentUsage();

      if (subscription.data && usage.data) {
        const { plan } = subscription.data;
        const currentUsage = usage.data;
        Object.keys(currentUsage).forEach(feature => {
          const current = currentUsage[feature];
          const limit = plan.features[feature];

          if (typeof limit === 'number' && limit > 0) {
            const percentage = (current / limit) * 100;

            if (percentage >= 90) {
              const existingAlert = this.notifications.find(
                n => n.type === 'subscription-limit' && 
                     n.data?.feature === feature && 
                     !n.read
              );

              if (!existingAlert) {
                this.addNotification({
                  type: 'subscription-limit',
                  title: 'Límite de Plan Alcanzado',
                  message: `Has alcanzado el ${percentage.toFixed(0)}% del límite de ${this.formatFeatureName(feature)}`,
                  severity: percentage >= 100 ? 'error' : 'warning',
                  data: {
                    feature,
                    current,
                    limit,
                    percentage
                  },
                  actions: [
                    {
                      label: 'Ver Planes',
                      action: 'navigate',
                      target: '/plans'
                    },
                    {
                      label: 'Actualizar Plan',
                      action: 'upgrade-plan'
                    }
                  ]
                });
              }
            }
          }
        });
      }
    } catch (error) {
      console.error('Error al verificar límites de suscripción:', error);
    }
  }

  async checkSubscriptionExpiration() {
    try {
      const response = await subscriptionService.getCurrentSubscription();
      const subscription = response.data;

      if (subscription && subscriptionService.isExpiringSoon(subscription)) {
        const daysRemaining = subscriptionService.getDaysRemaining(subscription);
        
        const existingAlert = this.notifications.find(
          n => n.type === 'subscription-expiring' && !n.read
        );

        if (!existingAlert) {
          this.addNotification({
            type: 'subscription-expiring',
            title: 'Suscripción por Vencer',
            message: `Tu suscripción vence en ${daysRemaining} día${daysRemaining !== 1 ? 's' : ''}`,
            severity: daysRemaining <= 3 ? 'error' : 'warning',
            data: {
              daysRemaining,
              expirationDate: subscription.endDate
            },
            actions: [
              {
                label: 'Renovar Suscripción',
                action: 'renew-subscription'
              },
              {
                label: 'Ver Facturación',
                action: 'navigate',
                target: '/billing'
              }
            ]
          });
        }
      }
    } catch (error) {
      console.error('Error al verificar vencimiento de suscripción:', error);
    }
  }

  async checkAllAlerts(restaurantId) {
    if (!restaurantId) return;

    await Promise.all([
      this.checkLowStockAlerts(restaurantId),
      this.checkSubscriptionLimits(),
      this.checkSubscriptionExpiration()
    ]);
  }

  formatFeatureName(feature) {
    const featureNames = {
      tables: 'mesas',
      menuItems: 'elementos del menú',
      waiters: 'meseros',
      orders: 'órdenes',
      branches: 'sucursales'
    };

    return featureNames[feature] || feature;
  }

  success(message, options = {}) {
    return this.addNotification({
      type: 'success',
      title: 'Éxito',
      message,
      severity: 'success',
      autoHide: true,
      duration: 5000,
      ...options
    });
  }

  error(message, options = {}) {
    return this.addNotification({
      type: 'error',
      title: 'Error',
      message,
      severity: 'error',
      ...options
    });
  }

  warning(message, options = {}) {
    return this.addNotification({
      type: 'warning',
      title: 'Advertencia',
      message,
      severity: 'warning',
      ...options
    });
  }

  info(message, options = {}) {
    return this.addNotification({
      type: 'info',
      title: 'Información',
      message,
      severity: 'info',
      autoHide: true,
      duration: 5000,
      ...options
    });
  }

  startAutoCheck(restaurantId, interval = 5 * 60 * 1000) {
    this.checkAllAlerts(restaurantId);
    this.autoCheckInterval = setInterval(() => {
      this.checkAllAlerts(restaurantId);
    }, interval);
  }

  stopAutoCheck() {
    if (this.autoCheckInterval) {
      clearInterval(this.autoCheckInterval);
      this.autoCheckInterval = null;
    }
  }
}

export default new NotificationService();
