import { websocketManager } from './websocketManager.js';

class SystemRealtimeService {
  notifyTableStatusChange(tableData, oldStatus, newStatus) {
    const message = {
      type: 'table_status_changed',
      data: {
        id: tableData._id,
        number: tableData.number,
        oldStatus,
        newStatus,
        capacity: tableData.capacity,
        timestamp: new Date().toISOString()
      }
    };

    websocketManager.broadcastToRestaurant(tableData.restaurantId, message);
    websocketManager.broadcastToChannel('tables', message, tableData.restaurantId);
  }

  notifyMenuItemUpdate(menuItemData, action) {
    const message = {
      type: 'menu_item_updated',
      data: {
        id: menuItemData._id,
        name: menuItemData.name,
        action, // 'created', 'updated', 'deleted', 'availability_changed'
        available: menuItemData.available,
        price: menuItemData.price,
        category: menuItemData.category,
        timestamp: new Date().toISOString()
      }
    };

    websocketManager.broadcastToRestaurant(menuItemData.restaurantId, message);
    websocketManager.broadcastToChannel('menu', message, menuItemData.restaurantId);
  }

  notifyIngredientStockAlert(ingredientData, alertLevel) {
    const message = {
      type: 'ingredient_stock_alert',
      data: {
        id: ingredientData._id,
        name: ingredientData.name,
        currentStock: ingredientData.currentStock,
        minimumStock: ingredientData.minimumStock,
        alertLevel, // 'low', 'critical', 'out'
        unit: ingredientData.unit,
        timestamp: new Date().toISOString()
      }
    };

    websocketManager.broadcastToRestaurant(ingredientData.restaurantId, message);
    websocketManager.broadcastToChannel('inventory', message, ingredientData.restaurantId);
    websocketManager.broadcastToRole('manager', message, ingredientData.restaurantId);
    websocketManager.broadcastToRole('chef', message, ingredientData.restaurantId);
  }

  notifyStaffStatusChange(staffData, oldStatus, newStatus) {
    const message = {
      type: 'staff_status_changed',
      data: {
        id: staffData._id,
        name: staffData.name,
        role: staffData.role,
        oldStatus,
        newStatus,
        timestamp: new Date().toISOString()
      }
    };

    websocketManager.broadcastToRestaurant(staffData.restaurantId, message);
    websocketManager.broadcastToChannel('staff', message, staffData.restaurantId);
    websocketManager.broadcastToRole('manager', message, staffData.restaurantId);
  }

  notifySubscriptionAlert(subscriptionData, alertType) {
    const message = {
      type: 'subscription_alert',
      data: {
        subscriptionId: subscriptionData._id,
        planName: subscriptionData.planName,
        alertType, // 'expiring_soon', 'expired', 'limit_reached'
        daysRemaining: subscriptionData.daysRemaining,
        currentUsage: subscriptionData.currentUsage,
        limits: subscriptionData.limits,
        timestamp: new Date().toISOString()
      }
    };

    websocketManager.broadcastToRestaurant(subscriptionData.restaurantId, message);
    websocketManager.broadcastToRole('admin', message, subscriptionData.restaurantId);
    websocketManager.broadcastToRole('owner', message, subscriptionData.restaurantId);
  }

  notifySystemMaintenance(restaurantId, maintenanceInfo) {
    const message = {
      type: 'system_maintenance',
      data: {
        scheduledAt: maintenanceInfo.scheduledAt,
        estimatedDuration: maintenanceInfo.estimatedDuration,
        description: maintenanceInfo.description,
        affectedServices: maintenanceInfo.affectedServices,
        timestamp: new Date().toISOString()
      }
    };

    if (restaurantId) {
      websocketManager.broadcastToRestaurant(restaurantId, message);
    } else {
      websocketManager.clients.forEach((client, clientId) => {
        websocketManager.sendToClient(clientId, message);
      });
    }
  }

  notifyKitchenDisplayUpdate(restaurantId, displayData) {
    const message = {
      type: 'kitchen_display_update',
      data: {
        activeOrders: displayData.activeOrders,
        completedOrders: displayData.completedOrders,
        averageWaitTime: displayData.averageWaitTime,
        timestamp: new Date().toISOString()
      }
    };

    websocketManager.broadcastToRestaurant(restaurantId, message);
    websocketManager.broadcastToChannel('kitchen_display', message, restaurantId);
    websocketManager.broadcastToRole('chef', message, restaurantId);
  }

  notifyRealtimeStats(restaurantId, statsData) {
    const message = {
      type: 'realtime_stats',
      data: {
        activeOrders: statsData.activeOrders,
        tablesOccupied: statsData.tablesOccupied,
        averageOrderTime: statsData.averageOrderTime,
        dailySales: statsData.dailySales,
        topSellingItems: statsData.topSellingItems,
        timestamp: new Date().toISOString()
      }
    };

    websocketManager.broadcastToRestaurant(restaurantId, message);
    websocketManager.broadcastToChannel('dashboard', message, restaurantId);
    websocketManager.broadcastToRole('manager', message, restaurantId);
  }

  notifyEmergencyAlert(restaurantId, alertData) {
    const message = {
      type: 'emergency_alert',
      data: {
        level: alertData.level, // 'low', 'medium', 'high', 'critical'
        title: alertData.title,
        description: alertData.description,
        actionRequired: alertData.actionRequired,
        timestamp: new Date().toISOString()
      }
    };

    websocketManager.broadcastToRestaurant(restaurantId, message);
    websocketManager.broadcastToRole('manager', message, restaurantId);
    websocketManager.broadcastToRole('admin', message, restaurantId);
  }
}

export const systemRealtimeService = new SystemRealtimeService();
export default systemRealtimeService;
