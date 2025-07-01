import BaseService from './BaseService.js';
import OrderRepository from '../repositories/OrderRepository.js';
import MenuItemRepository from '../repositories/MenuItemRepository.js';
import RestaurantRepository from '../repositories/RestaurantRepository.js';

/**
 * Cashier Service
 * Handles all cashier-related business logic
 */
class CashierService extends BaseService {
  constructor() {
    super(OrderRepository);
    this.menuItemRepository = MenuItemRepository;
    this.restaurantRepository = RestaurantRepository;
  }

  /**
   * Get cashier dashboard data
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Dashboard data
   */
  async getDashboardData(restaurantId) {
    try {
      // Get today's orders
      const todayOrders = await this.repository.findTodayOrders(restaurantId);

      // Get orders ready for payment
      const readyForPayment = await this.repository.findByStatus(restaurantId, 'served');

      // Get completed orders today
      const completedToday = todayOrders.filter(order => order.status === 'completed');

      // Calculate metrics
      const totalRevenue = completedToday.reduce((sum, order) => sum + order.total, 0);
      const pendingPayments = readyForPayment.reduce((sum, order) => sum + order.total, 0);

      // Get recent transactions
      const recentTransactions = await this.repository.findByStatus(restaurantId, 'completed');

      return {
        metrics: {
          todayOrders: todayOrders.length,
          completedOrders: completedToday.length,
          totalRevenue,
          pendingPayments,
          readyForPayment: readyForPayment.length,
          averageOrderValue: completedToday.length > 0 ? totalRevenue / completedToday.length : 0
        },
        readyForPayment: readyForPayment.slice(0, 10),
        recentTransactions: recentTransactions.slice(0, 10)
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get orders ready for payment
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Array>} Array of orders ready for payment
   */
  async getOrdersReadyForPayment(restaurantId) {
    try {
      return await this.repository.findByStatus(restaurantId, 'served');
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Process payment for an order
   * @param {String} orderId - Order ID
   * @param {Object} paymentData - Payment information
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Payment result
   */
  async processPayment(orderId, paymentData, restaurantId) {
    try {
      const { paymentMethod, amountPaid, tip = 0, discount = 0 } = paymentData;

      // Validate payment method
      const validMethods = ['cash', 'card', 'digital'];
      if (!validMethods.includes(paymentMethod)) {
        throw this.createError('Invalid payment method', 400, 'ValidationError');
      }

      // Get order
      const order = await this.repository.findById(orderId, 'waiterId items.menuItem');
      if (!order) {
        throw this.createError('Order not found', 404, 'NotFoundError');
      }

      // Verify order belongs to restaurant
      if (order.restaurantId.toString() !== restaurantId) {
        throw this.createError('Order does not belong to this restaurant', 403, 'AuthorizationError');
      }

      // Check if order is ready for payment
      if (order.status !== 'served') {
        throw this.createError('Order is not ready for payment', 400, 'ValidationError');
      }

      // Calculate final amount
      const subtotal = order.total;
      const discountAmount = (discount / 100) * subtotal;
      const finalAmount = subtotal - discountAmount + tip;

      // Validate payment amount
      if (amountPaid < finalAmount) {
        throw this.createError('Insufficient payment amount', 400, 'ValidationError');
      }

      const change = amountPaid - finalAmount;

      // Update order with payment information
      const updatedOrder = await this.repository.findByIdAndUpdate(orderId, {
        status: 'completed',
        payment: {
          method: paymentMethod,
          subtotal,
          discount: discountAmount,
          tip,
          total: finalAmount,
          amountPaid,
          change,
          paidAt: new Date()
        }
      });

      // Free up the table
      const restaurant = await this.restaurantRepository.findWithTables(restaurantId);
      const table = restaurant.tables.find(t => t.number === order.tableNumber);
      if (table && table.status === 'occupied') {
        await this.restaurantRepository.updateTableStatus(restaurantId, table._id, 'available');
        await this.restaurantRepository.assignWaiterToTable(restaurantId, table._id, null);
      }

      return {
        order: updatedOrder,
        payment: {
          subtotal,
          discount: discountAmount,
          tip,
          total: finalAmount,
          amountPaid,
          change,
          method: paymentMethod
        },
        receipt: {
          orderId: order._id,
          orderNumber: order.orderNumber || order._id.toString().slice(-6),
          customerName: order.customerName,
          tableNumber: order.tableNumber,
          items: order.items,
          waiter: order.waiterId?.name,
          paymentDetails: {
            subtotal,
            discount: discountAmount,
            tip,
            total: finalAmount,
            method: paymentMethod,
            paidAt: new Date()
          }
        }
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get order details for payment
   * @param {String} orderId - Order ID
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Order details
   */
  async getOrderForPayment(orderId, restaurantId) {
    try {
      const order = await this.repository.findById(orderId, 'waiterId items.menuItem');
      if (!order) {
        throw this.createError('Order not found', 404, 'NotFoundError');
      }

      // Verify order belongs to restaurant
      if (order.restaurantId.toString() !== restaurantId) {
        throw this.createError('Order does not belong to this restaurant', 403, 'AuthorizationError');
      }

      return order;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Apply discount to order
   * @param {String} orderId - Order ID
   * @param {Number} discountPercentage - Discount percentage (0-100)
   * @param {String} reason - Reason for discount
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Updated order
   */
  async applyDiscount(orderId, discountPercentage, reason, restaurantId) {
    try {
      // Validate discount percentage
      if (discountPercentage < 0 || discountPercentage > 100) {
        throw this.createError('Discount percentage must be between 0 and 100', 400, 'ValidationError');
      }

      // Get order
      const order = await this.repository.findById(orderId);
      if (!order) {
        throw this.createError('Order not found', 404, 'NotFoundError');
      }

      // Verify order belongs to restaurant
      if (order.restaurantId.toString() !== restaurantId) {
        throw this.createError('Order does not belong to this restaurant', 403, 'AuthorizationError');
      }

      // Check if order can be modified
      if (['completed', 'paid'].includes(order.status)) {
        throw this.createError('Cannot apply discount to completed order', 400, 'ValidationError');
      }

      const discountAmount = (discountPercentage / 100) * order.total;
      const newTotal = order.total - discountAmount;

      // Update order
      const updatedOrder = await this.repository.findByIdAndUpdate(orderId, {
        discount: {
          percentage: discountPercentage,
          amount: discountAmount,
          reason,
          appliedAt: new Date()
        },
        total: newTotal
      });

      return updatedOrder;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get daily sales report
   * @param {String} restaurantId - Restaurant ID
   * @param {Date} date - Date for the report (default: today)
   * @returns {Promise<Object>} Sales report
   */
  async getDailySalesReport(restaurantId, date = new Date()) {
    try {
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);
      
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);

      // Get all orders for the day
      const dayOrders = await this.repository.find({
        restaurantId,
        createdAt: { $gte: startOfDay, $lte: endOfDay }
      }, {}, 'waiterId items.menuItem');

      // Separate by status
      const completedOrders = dayOrders.filter(order => order.status === 'completed');
      const pendingOrders = dayOrders.filter(order => !['completed', 'cancelled'].includes(order.status));
      const cancelledOrders = dayOrders.filter(order => order.status === 'cancelled');

      // Calculate totals
      const totalRevenue = completedOrders.reduce((sum, order) => sum + order.total, 0);
      const totalTips = completedOrders.reduce((sum, order) => 
        sum + (order.payment?.tip || 0), 0);
      const totalDiscounts = completedOrders.reduce((sum, order) => 
        sum + (order.discount?.amount || 0), 0);

      // Payment method breakdown
      const paymentMethods = completedOrders.reduce((acc, order) => {
        const method = order.payment?.method || 'unknown';
        acc[method] = (acc[method] || 0) + order.total;
        return acc;
      }, {});

      // Top selling items
      const itemSales = {};
      completedOrders.forEach(order => {
        order.items.forEach(item => {
          const itemName = item.menuItem?.name || 'Unknown Item';
          if (!itemSales[itemName]) {
            itemSales[itemName] = { quantity: 0, revenue: 0 };
          }
          itemSales[itemName].quantity += item.quantity;
          itemSales[itemName].revenue += item.total;
        });
      });

      const topSellingItems = Object.entries(itemSales)
        .map(([name, data]) => ({ name, ...data }))
        .sort((a, b) => b.quantity - a.quantity)
        .slice(0, 10);

      return {
        date,
        summary: {
          totalOrders: dayOrders.length,
          completedOrders: completedOrders.length,
          pendingOrders: pendingOrders.length,
          cancelledOrders: cancelledOrders.length,
          totalRevenue,
          totalTips,
          totalDiscounts,
          averageOrderValue: completedOrders.length > 0 ? totalRevenue / completedOrders.length : 0
        },
        paymentMethods,
        topSellingItems,
        hourlyBreakdown: this.getHourlyBreakdown(completedOrders)
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get hourly sales breakdown
   * @param {Array} orders - Array of completed orders
   * @returns {Array} Hourly breakdown
   */
  getHourlyBreakdown(orders) {
    const hourlyData = Array.from({ length: 24 }, (_, hour) => ({
      hour,
      orders: 0,
      revenue: 0
    }));

    orders.forEach(order => {
      const hour = new Date(order.createdAt).getHours();
      hourlyData[hour].orders += 1;
      hourlyData[hour].revenue += order.total;
    });

    return hourlyData.filter(data => data.orders > 0);
  }

  /**
   * Generate receipt for order
   * @param {String} orderId - Order ID
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Receipt data
   */
  async generateReceipt(orderId, restaurantId) {
    try {
      const order = await this.repository.findById(orderId, 'waiterId items.menuItem');
      if (!order) {
        throw this.createError('Order not found', 404, 'NotFoundError');
      }

      // Verify order belongs to restaurant
      if (order.restaurantId.toString() !== restaurantId) {
        throw this.createError('Order does not belong to this restaurant', 403, 'AuthorizationError');
      }

      if (order.status !== 'completed') {
        throw this.createError('Order is not completed', 400, 'ValidationError');
      }

      return {
        orderId: order._id,
        orderNumber: order.orderNumber || order._id.toString().slice(-6),
        customerName: order.customerName,
        tableNumber: order.tableNumber,
        waiter: order.waiterId?.name,
        items: order.items.map(item => ({
          name: item.menuItem?.name || 'Unknown Item',
          quantity: item.quantity,
          price: item.price,
          total: item.total,
          specialInstructions: item.specialInstructions
        })),
        subtotal: order.payment?.subtotal || order.total,
        discount: order.discount?.amount || 0,
        tip: order.payment?.tip || 0,
        total: order.payment?.total || order.total,
        paymentMethod: order.payment?.method || 'Unknown',
        paidAt: order.payment?.paidAt || order.updatedAt,
        createdAt: order.createdAt
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Void/cancel an order
   * @param {String} orderId - Order ID
   * @param {String} reason - Reason for cancellation
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Cancelled order
   */
  async voidOrder(orderId, reason, restaurantId) {
    try {
      const order = await this.repository.findById(orderId);
      if (!order) {
        throw this.createError('Order not found', 404, 'NotFoundError');
      }

      // Verify order belongs to restaurant
      if (order.restaurantId.toString() !== restaurantId) {
        throw this.createError('Order does not belong to this restaurant', 403, 'AuthorizationError');
      }

      // Check if order can be cancelled
      if (['completed', 'cancelled'].includes(order.status)) {
        throw this.createError('Cannot void completed or already cancelled order', 400, 'ValidationError');
      }

      // Restore stock for items if tracked
      for (const item of order.items) {
        const menuItem = await this.menuItemRepository.findById(item.menuItem);
        if (menuItem && menuItem.trackStock) {
          await this.menuItemRepository.updateStock(menuItem._id, item.quantity, 'add');
        }
      }

      // Update order status
      const updatedOrder = await this.repository.findByIdAndUpdate(orderId, {
        status: 'cancelled',
        cancellation: {
          reason,
          cancelledAt: new Date()
        }
      });

      // Free up the table
      const restaurant = await this.restaurantRepository.findWithTables(restaurantId);
      const table = restaurant.tables.find(t => t.number === order.tableNumber);
      if (table && table.status === 'occupied') {
        await this.restaurantRepository.updateTableStatus(restaurantId, table._id, 'available');
        await this.restaurantRepository.assignWaiterToTable(restaurantId, table._id, null);
      }

      return updatedOrder;
    } catch (error) {
      throw this.handleError(error);
    }
  }
}

export default new CashierService();
