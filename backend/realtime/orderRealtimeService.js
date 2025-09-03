import { websocketManager } from './websocketManager.js';

class OrderRealtimeService {
  notifyOrderCreated(orderData) {
    const message = {
      type: 'order_created',
      data: {
        id: orderData._id,
        orderNumber: orderData.orderNumber,
        tableNumber: orderData.tableNumber,
        status: orderData.status,
        totalAmount: orderData.totalAmount,
        itemsCount: orderData.items?.length || 0,
        timestamp: new Date().toISOString()
      }
    };

    websocketManager.broadcastToRestaurant(orderData.restaurantId, message);
    websocketManager.broadcastToChannel('orders', message, orderData.restaurantId);
  }

  notifyOrderUpdated(orderData, changes = {}) {
    const message = {
      type: 'order_updated',
      data: {
        id: orderData._id,
        orderNumber: orderData.orderNumber,
        status: orderData.status,
        changes,
        timestamp: new Date().toISOString()
      }
    };

    websocketManager.broadcastToRestaurant(orderData.restaurantId, message);
    websocketManager.broadcastToChannel('orders', message, orderData.restaurantId);
  }

  notifyOrderConfirmed(orderData) {
    const message = {
      type: 'order_confirmed',
      data: {
        id: orderData._id,
        orderNumber: orderData.orderNumber,
        tableNumber: orderData.tableNumber,
        estimatedTime: orderData.estimatedTime,
        items: orderData.items,
        timestamp: new Date().toISOString()
      }
    };

    websocketManager.broadcastToRestaurant(orderData.restaurantId, message);
    websocketManager.broadcastToChannel('kitchen_orders', message, orderData.restaurantId);
    websocketManager.broadcastToRole('chef', message, orderData.restaurantId);
  }

  notifyOrderStatusChanged(orderData, oldStatus, newStatus) {
    const message = {
      type: 'order_status_changed',
      data: {
        id: orderData._id,
        orderNumber: orderData.orderNumber,
        tableNumber: orderData.tableNumber,
        oldStatus,
        newStatus,
        timestamp: new Date().toISOString()
      }
    };

    websocketManager.broadcastToRestaurant(orderData.restaurantId, message);
    websocketManager.broadcastToChannel('orders', message, orderData.restaurantId);

    if (newStatus === 'ready') {
      websocketManager.broadcastToRole('waiter', message, orderData.restaurantId);
    }
  }

  notifyOrderCompleted(orderData) {
    const message = {
      type: 'order_completed',
      data: {
        id: orderData._id,
        orderNumber: orderData.orderNumber,
        tableNumber: orderData.tableNumber,
        completedAt: new Date().toISOString(),
        totalAmount: orderData.totalAmount
      }
    };

    websocketManager.broadcastToRestaurant(orderData.restaurantId, message);
    websocketManager.broadcastToChannel('orders', message, orderData.restaurantId);
  }

  notifyOrderCancelled(orderData, reason) {
    const message = {
      type: 'order_cancelled',
      data: {
        id: orderData._id,
        orderNumber: orderData.orderNumber,
        tableNumber: orderData.tableNumber,
        reason,
        timestamp: new Date().toISOString()
      }
    };

    websocketManager.broadcastToRestaurant(orderData.restaurantId, message);
    websocketManager.broadcastToChannel('orders', message, orderData.restaurantId);
  }

  notifyItemAdded(orderData, newItem) {
    const message = {
      type: 'order_item_added',
      data: {
        orderId: orderData._id,
        orderNumber: orderData.orderNumber,
        item: newItem,
        newTotal: orderData.totalAmount,
        timestamp: new Date().toISOString()
      }
    };

    websocketManager.broadcastToRestaurant(orderData.restaurantId, message);
    websocketManager.broadcastToChannel('orders', message, orderData.restaurantId);
  }

  notifyItemRemoved(orderData, removedItem) {
    const message = {
      type: 'order_item_removed',
      data: {
        orderId: orderData._id,
        orderNumber: orderData.orderNumber,
        item: removedItem,
        newTotal: orderData.totalAmount,
        timestamp: new Date().toISOString()
      }
    };

    websocketManager.broadcastToRestaurant(orderData.restaurantId, message);
    websocketManager.broadcastToChannel('orders', message, orderData.restaurantId);
  }

  notifyItemModified(orderData, modifiedItem, oldItem) {
    const message = {
      type: 'order_item_modified',
      data: {
        orderId: orderData._id,
        orderNumber: orderData.orderNumber,
        modifiedItem,
        oldItem,
        newTotal: orderData.totalAmount,
        timestamp: new Date().toISOString()
      }
    };

    websocketManager.broadcastToRestaurant(orderData.restaurantId, message);
    websocketManager.broadcastToChannel('orders', message, orderData.restaurantId);
  }

  notifyKitchenUpdate(orderData, kitchenNotes) {
    const message = {
      type: 'kitchen_update',
      data: {
        orderId: orderData._id,
        orderNumber: orderData.orderNumber,
        tableNumber: orderData.tableNumber,
        kitchenNotes,
        timestamp: new Date().toISOString()
      }
    };

    websocketManager.broadcastToRestaurant(orderData.restaurantId, message);
    websocketManager.broadcastToChannel('kitchen_orders', message, orderData.restaurantId);
    websocketManager.broadcastToRole('waiter', message, orderData.restaurantId);
  }

  notifyEstimatedTimeUpdate(orderData, estimatedTime) {
    const message = {
      type: 'estimated_time_updated',
      data: {
        orderId: orderData._id,
        orderNumber: orderData.orderNumber,
        tableNumber: orderData.tableNumber,
        estimatedTime,
        timestamp: new Date().toISOString()
      }
    };

    websocketManager.broadcastToRestaurant(orderData.restaurantId, message);
    websocketManager.broadcastToChannel('orders', message, orderData.restaurantId);
  }
}

export const orderRealtimeService = new OrderRealtimeService();
export default orderRealtimeService;