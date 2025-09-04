export { default as authService } from './authService.js';
export { default as menuService } from './menuService.js';
export { default as orderService } from './orderService.js';
export { default as tableService } from './tableService.js';

export { default as ingredientService } from './ingredientService.js';
export { default as staffService } from './staffService.js';
export { default as subscriptionService } from './subscriptionService.js';
export { default as notificationService } from './notificationService.js';
export { default as reportService } from './reportService.js';

// Nuevos servicios de impresión y WebSocket
export { default as printService } from './printService.js';
export { default as websocketService } from './websocketService.js';

export { default as api, apiUtils } from './api.js';

export * from './config.js';

export {
  authService as auth,
  menuService as menu,
  orderService as orders,
  tableService as tables,
  ingredientService as ingredients,
  staffService as staff,
  subscriptionService as subscriptions,
  notificationService as notifications,
  reportService as reports,
  printService as print,
  websocketService as websocket
};

export const services = {
  auth: authService,
  menu: menuService,
  orders: orderService,
  tables: tableService,
  ingredients: ingredientService,
  staff: staffService,
  subscriptions: subscriptionService,
  notifications: notificationService,
  reports: reportService,
  print: printService,
  websocket: websocketService
};

export const getService = (serviceName) => {
  return services[serviceName] || null;
};

export const hasService = (serviceName) => {
  return serviceName in services;
};

export const listServices = () => {
  return Object.keys(services);
};
