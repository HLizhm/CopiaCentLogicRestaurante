export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1',
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000
};

export const USER_ROLES = {
  OWNER: 'propietario',
  MANAGER: 'gerente',
  WAITER: 'mesero',
  CASHIER: 'cajero',
  COOK: 'cocinero',
  BARISTA: 'barista',
  SUPERVISOR: 'supervisor'
};

export const STAFF_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  VACATION: 'vacation',
  SICK: 'sick',
  SUSPENDED: 'suspended'
};

export const INGREDIENT_CATEGORIES = {
  VEGETABLES: 'vegetales',
  MEAT: 'carnes',
  SEAFOOD: 'pescados',
  DAIRY: 'lacteos',
  GRAINS: 'cereales',
  CONDIMENTS: 'condimentos',
  BEVERAGES: 'bebidas',
  OILS: 'aceites',
  FRUITS: 'frutas',
  BAKERY: 'panaderia',
  OTHERS: 'otros'
};

export const MEASUREMENT_UNITS = {
  KG: 'kg',
  GRAMS: 'g',
  LITERS: 'l',
  ML: 'ml',
  UNITS: 'unidades',
  PORTIONS: 'porciones',
  BOXES: 'cajas',
  BAGS: 'bolsas',
  CANS: 'latas',
  BOTTLES: 'botellas'
};

export const STOCK_STATUS = {
  LOW: 'low',
  MEDIUM: 'medium',
  OPTIMAL: 'optimal',
  HIGH: 'high'
};

export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info',
  LOW_STOCK: 'low-stock',
  SUBSCRIPTION_LIMIT: 'subscription-limit',
  SUBSCRIPTION_EXPIRING: 'subscription-expiring'
};

export const NOTIFICATION_SEVERITY = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info'
};

export const SUBSCRIPTION_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  CANCELLED: 'cancelled',
  SUSPENDED: 'suspended',
  TRIAL: 'trial',
  EXPIRED: 'expired'
};

export const SUBSCRIPTION_PLANS = {
  BASIC: 'basic',
  PROFESSIONAL: 'professional',
  ENTERPRISE: 'enterprise'
};

export const REPORT_PERIODS = {
  TODAY: 'today',
  YESTERDAY: 'yesterday',
  THIS_WEEK: 'this_week',
  LAST_WEEK: 'last_week',
  THIS_MONTH: 'this_month',
  LAST_MONTH: 'last_month',
  THIS_QUARTER: 'this_quarter',
  LAST_QUARTER: 'last_quarter',
  THIS_YEAR: 'this_year',
  LAST_YEAR: 'last_year',
  CUSTOM: 'custom'
};

export const REPORT_GROUP_BY = {
  DAY: 'day',
  WEEK: 'week',
  MONTH: 'month',
  QUARTER: 'quarter',
  YEAR: 'year',
  HOUR: 'hour',
  TABLE: 'table',
  WAITER: 'waiter',
  CATEGORY: 'category'
};

export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PREPARING: 'preparing',
  READY: 'ready',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
  PAID: 'paid'
};

export const PAYMENT_TYPES = {
  CASH: 'cash',
  CARD: 'card',
  DIGITAL: 'digital',
  TRANSFER: 'transfer'
};

export const WORK_SHIFTS = {
  MORNING: 'morning',
  AFTERNOON: 'afternoon',
  NIGHT: 'night',
  FULL: 'full',
  SPLIT: 'split'
};

export const WEEK_DAYS = {
  MONDAY: 'monday',
  TUESDAY: 'tuesday',
  WEDNESDAY: 'wednesday',
  THURSDAY: 'thursday',
  FRIDAY: 'friday',
  SATURDAY: 'saturday',
  SUNDAY: 'sunday'
};

export const STATUS_COLORS = {
  SUCCESS: '#4caf50',
  ERROR: '#f44336',
  WARNING: '#ff9800',
  INFO: '#2196f3',
  PRIMARY: '#1976d2',
  SECONDARY: '#9c27b0'
};

export const PAGINATION_CONFIG = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
  LIMITS: [10, 25, 50, 100]
};

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'authToken',
  AUTH_USER: 'authUser',
  THEME: 'theme',
  LANGUAGE: 'language',
  PREFERENCES: 'userPreferences'
};

export const API_ROUTES = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    REGISTER_OWNER: '/auth/register-owner',
    CREATE_STAFF: '/auth/create-staff',
    LOGOUT: '/auth/logout',
    ME: '/auth/me'
  },
  STAFF: {
    BASE: '/staff',
    BY_ID: (id) => `/staff/${id}`,
    STATUS: (id) => `/staff/${id}/status`,
    SCHEDULE: (id) => `/staff/${id}/schedule`,
    PERFORMANCE: (id) => `/staff/${id}/performance`,
    STATISTICS: '/staff/statistics',
    REPORT: '/staff/report'
  },
  INGREDIENTS: {
    BASE: (restaurantId) => `/restaurants/${restaurantId}/ingredients`,
    BY_ID: (restaurantId, id) => `/restaurants/${restaurantId}/ingredients/${id}`,
    BY_CATEGORY: (restaurantId, category) => `/restaurants/${restaurantId}/ingredients/category/${category}`,
    STOCK: (restaurantId, id) => `/restaurants/${restaurantId}/ingredients/${id}/stock`,
    LOW_STOCK: (restaurantId) => `/restaurants/${restaurantId}/ingredients/low-stock`,
    CHECK_AVAILABILITY: (restaurantId) => `/restaurants/${restaurantId}/ingredients/check-availability`,
    USAGE_STATS: (restaurantId) => `/restaurants/${restaurantId}/ingredients/usage-stats`,
    BULK_STOCK_UPDATE: (restaurantId) => `/restaurants/${restaurantId}/ingredients/bulk-stock-update`
  },
  SUBSCRIPTIONS: {
    CURRENT: '/subscriptions/current',
    PLANS: '/subscriptions/plans',
    PLAN_BY_ID: (id) => `/subscriptions/plans/${id}`,
    CHANGE_PLAN: '/subscriptions/change-plan',
    CANCEL: '/subscriptions/cancel',
    REACTIVATE: '/subscriptions/reactivate',
    BILLING: '/subscriptions/billing',
    LIMITS: (feature) => `/subscriptions/limits/${feature}`,
    USAGE: '/subscriptions/usage'
  },
  REPORTS: {
    SALES: '/reports/sales',
    INVENTORY: (restaurantId) => `/restaurants/${restaurantId}/ingredients/report`,
    ORDERS: '/orders/report',
    DASHBOARD: '/reports/dashboard',
    PDF: (type) => `/reports/${type}/pdf`,
    EXCEL: (type) => `/reports/${type}/excel`
  }
};

export const ERROR_MESSAGES = {
  NETWORK: 'Error de conexión. Verifique su conexión a internet.',
  UNAUTHORIZED: 'No tiene permisos para realizar esta acción.',
  NOT_FOUND: 'El recurso solicitado no fue encontrado.',
  VALIDATION: 'Por favor, revise los datos ingresados.',
  SERVER: 'Error del servidor. Intente nuevamente.',
  UNKNOWN: 'Error desconocido. Contacte al soporte técnico.'
};

export const SUCCESS_MESSAGES = {
  CREATED: 'Creado exitosamente',
  UPDATED: 'Actualizado exitosamente',
  DELETED: 'Eliminado exitosamente',
  SAVED: 'Guardado exitosamente',
  SENT: 'Enviado exitosamente'
};

export const DATE_FORMATS = {
  DATE_ONLY: 'YYYY-MM-DD',
  DATETIME: 'YYYY-MM-DD HH:mm:ss',
  TIME_ONLY: 'HH:mm',
  DISPLAY_DATE: 'DD/MM/YYYY',
  DISPLAY_DATETIME: 'DD/MM/YYYY HH:mm'
};

export const CURRENCIES = {
  USD: { code: 'USD', symbol: '$', name: 'Dólar Americano' },
  EUR: { code: 'EUR', symbol: '€', name: 'Euro' },
  MXN: { code: 'MXN', symbol: '$', name: 'Peso Mexicano' },
  COP: { code: 'COP', symbol: '$', name: 'Peso Colombiano' }
};
