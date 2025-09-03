import { createContext, useContext, useReducer, useCallback } from 'react';
import orderService from '../services/orderService.js';

// Estado inicial
const initialState = {
  orders: [],
  activeOrders: [],
  currentOrder: null,
  cart: {
    items: [],
    tableNumber: null,
    notes: '',
    subtotal: 0,
    tax: 0,
    total: 0
  },
  loading: false,
  error: null,
  filters: {
    status: '',
    tableNumber: null,
    waiterId: null
  }
};

// Tipos de acciones
const OrderActionTypes = {
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR',
  SET_ORDERS: 'SET_ORDERS',
  SET_ACTIVE_ORDERS: 'SET_ACTIVE_ORDERS',
  SET_CURRENT_ORDER: 'SET_CURRENT_ORDER',
  ADD_ORDER: 'ADD_ORDER',
  UPDATE_ORDER: 'UPDATE_ORDER',
  DELETE_ORDER: 'DELETE_ORDER',
  SET_FILTERS: 'SET_FILTERS',
  // Cart actions
  ADD_TO_CART: 'ADD_TO_CART',
  UPDATE_CART_ITEM: 'UPDATE_CART_ITEM',
  REMOVE_FROM_CART: 'REMOVE_FROM_CART',
  CLEAR_CART: 'CLEAR_CART',
  SET_TABLE_NUMBER: 'SET_TABLE_NUMBER',
  SET_CART_NOTES: 'SET_CART_NOTES',
  CALCULATE_CART_TOTALS: 'CALCULATE_CART_TOTALS'
};

// Reducer
function orderReducer(state, action) {
  switch (action.type) {
    case OrderActionTypes.SET_LOADING:
      return {
        ...state,
        loading: action.payload
      };

    case OrderActionTypes.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false
      };

    case OrderActionTypes.CLEAR_ERROR:
      return {
        ...state,
        error: null
      };

    case OrderActionTypes.SET_ORDERS:
      return {
        ...state,
        orders: action.payload,
        loading: false,
        error: null
      };

    case OrderActionTypes.SET_ACTIVE_ORDERS:
      return {
        ...state,
        activeOrders: action.payload,
        loading: false,
        error: null
      };

    case OrderActionTypes.SET_CURRENT_ORDER:
      return {
        ...state,
        currentOrder: action.payload,
        loading: false,
        error: null
      };

    case OrderActionTypes.ADD_ORDER:
      return {
        ...state,
        orders: [action.payload, ...state.orders],
        activeOrders: ['pendiente', 'preparando', 'listo'].includes(action.payload.status)
          ? [action.payload, ...state.activeOrders]
          : state.activeOrders,
        loading: false,
        error: null
      };

    case OrderActionTypes.UPDATE_ORDER:
      const updatedOrders = state.orders.map(order =>
        order._id === action.payload._id ? action.payload : order
      );
      const updatedActiveOrders = state.activeOrders.map(order =>
        order._id === action.payload._id ? action.payload : order
      );
      
      return {
        ...state,
        orders: updatedOrders,
        activeOrders: ['pendiente', 'preparando', 'listo'].includes(action.payload.status)
          ? updatedActiveOrders
          : state.activeOrders.filter(order => order._id !== action.payload._id),
        currentOrder: state.currentOrder?._id === action.payload._id ? action.payload : state.currentOrder,
        loading: false,
        error: null
      };

    case OrderActionTypes.DELETE_ORDER:
      return {
        ...state,
        orders: state.orders.filter(order => order._id !== action.payload),
        activeOrders: state.activeOrders.filter(order => order._id !== action.payload),
        currentOrder: state.currentOrder?._id === action.payload ? null : state.currentOrder,
        loading: false,
        error: null
      };

    case OrderActionTypes.SET_FILTERS:
      return {
        ...state,
        filters: { ...state.filters, ...action.payload }
      };

    // Cart actions
    case OrderActionTypes.ADD_TO_CART:
      const existingItemIndex = state.cart.items.findIndex(
        item => item.menuItem._id === action.payload.menuItem._id &&
        JSON.stringify(item.customIngredients) === JSON.stringify(action.payload.customIngredients)
      );

      let newItems;
      if (existingItemIndex >= 0) {
        newItems = state.cart.items.map((item, index) =>
          index === existingItemIndex
            ? { ...item, quantity: item.quantity + action.payload.quantity }
            : item
        );
      } else {
        newItems = [...state.cart.items, { ...action.payload, id: Date.now() }];
      }

      return {
        ...state,
        cart: {
          ...state.cart,
          items: newItems
        }
      };

    case OrderActionTypes.UPDATE_CART_ITEM:
      return {
        ...state,
        cart: {
          ...state.cart,
          items: state.cart.items.map(item =>
            item.id === action.payload.id ? { ...item, ...action.payload.updates } : item
          )
        }
      };

    case OrderActionTypes.REMOVE_FROM_CART:
      return {
        ...state,
        cart: {
          ...state.cart,
          items: state.cart.items.filter(item => item.id !== action.payload)
        }
      };

    case OrderActionTypes.CLEAR_CART:
      return {
        ...state,
        cart: {
          items: [],
          tableNumber: null,
          notes: '',
          subtotal: 0,
          tax: 0,
          total: 0
        }
      };

    case OrderActionTypes.SET_TABLE_NUMBER:
      return {
        ...state,
        cart: {
          ...state.cart,
          tableNumber: action.payload
        }
      };

    case OrderActionTypes.SET_CART_NOTES:
      return {
        ...state,
        cart: {
          ...state.cart,
          notes: action.payload
        }
      };

    case OrderActionTypes.CALCULATE_CART_TOTALS:
      const subtotal = state.cart.items.reduce((total, item) => {
        return total + (item.finalPrice * item.quantity);
      }, 0);
      const tax = subtotal * 0.1; // 10% tax
      const total = subtotal + tax;

      return {
        ...state,
        cart: {
          ...state.cart,
          subtotal: Math.round(subtotal * 100) / 100,
          tax: Math.round(tax * 100) / 100,
          total: Math.round(total * 100) / 100
        }
      };

    default:
      return state;
  }
}

// Contexto
const OrderContext = createContext();

// Provider
export function OrderProvider({ children }) {
  const [state, dispatch] = useReducer(orderReducer, initialState);

  // Acciones básicas
  const setLoading = useCallback((loading) => {
    dispatch({ type: OrderActionTypes.SET_LOADING, payload: loading });
  }, []);

  const setError = useCallback((error) => {
    dispatch({ type: OrderActionTypes.SET_ERROR, payload: error });
  }, []);

  const clearError = useCallback(() => {
    dispatch({ type: OrderActionTypes.CLEAR_ERROR });
  }, []);

  // Cargar pedidos
  const loadOrders = useCallback(async (filters = {}) => {
    try {
      setLoading(true);
      clearError();
      
      const response = await orderService.getOrders(filters);
      
      if (response.status === 'success') {
        dispatch({ 
          type: OrderActionTypes.SET_ORDERS, 
          payload: response.data.orders 
        });
        return { status: 'success', data: response.data.orders };
      } else {
        throw new Error(response.message || 'Error al cargar pedidos');
      }
    } catch (error) {
      const errorMessage = error.message || 'Error al cargar pedidos';
      setError(errorMessage);
      return { status: 'error', message: errorMessage };
    }
  }, [setLoading, clearError, setError]);

  // Cargar pedidos activos
  const loadActiveOrders = useCallback(async () => {
    try {
      setLoading(true);
      clearError();
      
      const response = await orderService.getActiveOrders();
      
      if (response.status === 'success') {
        dispatch({ 
          type: OrderActionTypes.SET_ACTIVE_ORDERS, 
          payload: response.data.orders 
        });
        return { status: 'success', data: response.data.orders };
      } else {
        throw new Error(response.message || 'Error al cargar pedidos activos');
      }
    } catch (error) {
      const errorMessage = error.message || 'Error al cargar pedidos activos';
      setError(errorMessage);
      return { status: 'error', message: errorMessage };
    }
  }, [setLoading, clearError, setError]);

  // Obtener pedido específico
  const getOrder = useCallback(async (id) => {
    try {
      setLoading(true);
      clearError();
      
      const response = await orderService.getOrder(id);
      
      if (response.status === 'success') {
        dispatch({ 
          type: OrderActionTypes.SET_CURRENT_ORDER, 
          payload: response.data.order 
        });
        return { status: 'success', data: response.data.order };
      } else {
        throw new Error(response.message || 'Error al obtener pedido');
      }
    } catch (error) {
      const errorMessage = error.message || 'Error al obtener pedido';
      setError(errorMessage);
      return { status: 'error', message: errorMessage };
    }
  }, [setLoading, clearError, setError]);

  // Crear pedido
  const createOrder = useCallback(async (orderData) => {
    try {
      setLoading(true);
      clearError();

      // Validar datos
      const validation = orderService.validateOrderData(orderData);
      if (!validation.isValid) {
        throw new Error(validation.errors.join(', '));
      }

      const response = await orderService.createOrder(orderData);
      
      if (response.status === 'success') {
        dispatch({ 
          type: OrderActionTypes.ADD_ORDER, 
          payload: response.data.order 
        });
        return { status: 'success', data: response.data.order };
      } else {
        throw new Error(response.message || 'Error al crear pedido');
      }
    } catch (error) {
      const errorMessage = error.message || 'Error al crear pedido';
      setError(errorMessage);
      return { status: 'error', message: errorMessage };
    }
  }, [setLoading, clearError, setError]);

  // Actualizar pedido
  const updateOrder = useCallback(async (id, orderData) => {
    try {
      setLoading(true);
      clearError();

      const response = await orderService.updateOrder(id, orderData);
      
      if (response.status === 'success') {
        dispatch({ 
          type: OrderActionTypes.UPDATE_ORDER, 
          payload: response.data.order 
        });
        return { status: 'success', data: response.data.order };
      } else {
        throw new Error(response.message || 'Error al actualizar pedido');
      }
    } catch (error) {
      const errorMessage = error.message || 'Error al actualizar pedido';
      setError(errorMessage);
      return { status: 'error', message: errorMessage };
    }
  }, [setLoading, clearError, setError]);

  // Actualizar estado del pedido
  const updateOrderStatus = useCallback(async (id, status) => {
    try {
      setLoading(true);
      clearError();

      const response = await orderService.updateOrderStatus(id, status);
      
      if (response.status === 'success') {
        dispatch({ 
          type: OrderActionTypes.UPDATE_ORDER, 
          payload: response.data.order 
        });
        return { status: 'success', data: response.data.order };
      } else {
        throw new Error(response.message || 'Error al actualizar estado del pedido');
      }
    } catch (error) {
      const errorMessage = error.message || 'Error al actualizar estado del pedido';
      setError(errorMessage);
      return { status: 'error', message: errorMessage };
    }
  }, [setLoading, clearError, setError]);

  // Eliminar pedido
  const deleteOrder = useCallback(async (id) => {
    try {
      setLoading(true);
      clearError();

      const response = await orderService.deleteOrder(id);
      
      if (response.status === 'success') {
        dispatch({ 
          type: OrderActionTypes.DELETE_ORDER, 
          payload: id 
        });
        return { status: 'success' };
      } else {
        throw new Error(response.message || 'Error al eliminar pedido');
      }
    } catch (error) {
      const errorMessage = error.message || 'Error al eliminar pedido';
      setError(errorMessage);
      return { status: 'error', message: errorMessage };
    }
  }, [setLoading, clearError, setError]);

  // Funciones del carrito
  const addToCart = useCallback((item) => {
    dispatch({ type: OrderActionTypes.ADD_TO_CART, payload: item });
    dispatch({ type: OrderActionTypes.CALCULATE_CART_TOTALS });
  }, []);

  const updateCartItem = useCallback((id, updates) => {
    dispatch({ type: OrderActionTypes.UPDATE_CART_ITEM, payload: { id, updates } });
    dispatch({ type: OrderActionTypes.CALCULATE_CART_TOTALS });
  }, []);

  const removeFromCart = useCallback((id) => {
    dispatch({ type: OrderActionTypes.REMOVE_FROM_CART, payload: id });
    dispatch({ type: OrderActionTypes.CALCULATE_CART_TOTALS });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: OrderActionTypes.CLEAR_CART });
  }, []);

  const setTableNumber = useCallback((tableNumber) => {
    dispatch({ type: OrderActionTypes.SET_TABLE_NUMBER, payload: tableNumber });
  }, []);

  const setCartNotes = useCallback((notes) => {
    dispatch({ type: OrderActionTypes.SET_CART_NOTES, payload: notes });
  }, []);

  // Crear pedido desde carrito
  const createOrderFromCart = useCallback(async () => {
    try {
      if (state.cart.items.length === 0) {
        throw new Error('El carrito está vacío');
      }

      if (!state.cart.tableNumber) {
        throw new Error('Debe especificar un número de mesa');
      }

      const orderData = {
        tableNumber: state.cart.tableNumber,
        items: state.cart.items.map(item => ({
          menuItem: item.menuItem._id,
          quantity: item.quantity,
          basePrice: item.menuItem.basePrice,
          finalPrice: item.finalPrice,
          customIngredients: item.customIngredients || [],
          specialInstructions: item.specialInstructions || ''
        })),
        notes: state.cart.notes
      };

      const result = await createOrder(orderData);
      
      if (result.status === 'success') {
        clearCart();
      }
      
      return result;
    } catch (error) {
      const errorMessage = error.message || 'Error al crear pedido desde carrito';
      setError(errorMessage);
      return { status: 'error', message: errorMessage };
    }
  }, [state.cart, createOrder, clearCart, setError]);

  // Establecer filtros
  const setFilters = useCallback((filters) => {
    dispatch({ type: OrderActionTypes.SET_FILTERS, payload: filters });
  }, []);

  // Utilidades
  const utils = {
    formatCurrency: orderService.formatCurrency,
    formatDateTime: orderService.formatDateTime,
    formatTime: orderService.formatTime,
    formatOrderNumber: orderService.formatOrderNumber,
    getStatusColor: orderService.getStatusColor,
    getStatusIcon: orderService.getStatusIcon,
    getStatusOptions: orderService.getStatusOptions,
    getPaymentMethodOptions: orderService.getPaymentMethodOptions,
    calculateItemTotal: orderService.calculateItemTotal,
    validateOrderData: orderService.validateOrderData,
    validateOrderItem: orderService.validateOrderItem
  };

  const value = {
    // Estado
    ...state,
    
    // Acciones
    loadOrders,
    loadActiveOrders,
    getOrder,
    createOrder,
    updateOrder,
    updateOrderStatus,
    deleteOrder,
    setFilters,
    clearError,
    
    // Carrito
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    setTableNumber,
    setCartNotes,
    createOrderFromCart,
    
    // Utilidades
    utils
  };

  return (
    <OrderContext.Provider value={value}>
      {children}
    </OrderContext.Provider>
  );
}

// Hook personalizado
export function useOrder() {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrder debe ser usado dentro de un OrderProvider');
  }
  return context;
}

export default OrderContext;
