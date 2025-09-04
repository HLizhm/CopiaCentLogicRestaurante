import { createContext, useContext, useReducer, useCallback } from 'react';
import menuService from '../services/menuService.js';

// Estado inicial
const initialState = {
  menuItems: [],
  categories: [],
  loading: false,
  error: null,
  selectedCategory: null,
  filters: {
    category: '',
    available: null,
    search: ''
  }
};

// Tipos de acciones
const MenuActionTypes = {
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR',
  SET_MENU_ITEMS: 'SET_MENU_ITEMS',
  ADD_MENU_ITEM: 'ADD_MENU_ITEM',
  UPDATE_MENU_ITEM: 'UPDATE_MENU_ITEM',
  DELETE_MENU_ITEM: 'DELETE_MENU_ITEM',
  SET_CATEGORIES: 'SET_CATEGORIES',
  SET_FILTERS: 'SET_FILTERS',
  SET_SELECTED_CATEGORY: 'SET_SELECTED_CATEGORY'
};

// Reducer
function menuReducer(state, action) {
  switch (action.type) {
    case MenuActionTypes.SET_LOADING:
      return {
        ...state,
        loading: action.payload
      };

    case MenuActionTypes.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false
      };

    case MenuActionTypes.CLEAR_ERROR:
      return {
        ...state,
        error: null
      };

    case MenuActionTypes.SET_MENU_ITEMS:
      return {
        ...state,
        menuItems: action.payload,
        loading: false,
        error: null
      };

    case MenuActionTypes.ADD_MENU_ITEM:
      return {
        ...state,
        menuItems: [...state.menuItems, action.payload],
        loading: false,
        error: null
      };

    case MenuActionTypes.UPDATE_MENU_ITEM:
      return {
        ...state,
        menuItems: state.menuItems.map(item =>
          item._id === action.payload._id ? action.payload : item
        ),
        loading: false,
        error: null
      };

    case MenuActionTypes.DELETE_MENU_ITEM:
      return {
        ...state,
        menuItems: state.menuItems.filter(item => item._id !== action.payload),
        loading: false,
        error: null
      };

    case MenuActionTypes.SET_CATEGORIES:
      return {
        ...state,
        categories: action.payload,
        loading: false,
        error: null
      };

    case MenuActionTypes.SET_FILTERS:
      return {
        ...state,
        filters: { ...state.filters, ...action.payload }
      };

    case MenuActionTypes.SET_SELECTED_CATEGORY:
      return {
        ...state,
        selectedCategory: action.payload
      };

    default:
      return state;
  }
}

// Contexto
const MenuContext = createContext();

// Provider
export function MenuProvider({ children }) {
  const [state, dispatch] = useReducer(menuReducer, initialState);

  // Acciones
  const setLoading = useCallback((loading) => {
    dispatch({ type: MenuActionTypes.SET_LOADING, payload: loading });
  }, []);

  const setError = useCallback((error) => {
    dispatch({ type: MenuActionTypes.SET_ERROR, payload: error });
  }, []);

  const clearError = useCallback(() => {
    dispatch({ type: MenuActionTypes.CLEAR_ERROR });
  }, []);

  // Cargar elementos del menú
  const loadMenuItems = useCallback(async (filters = {}) => {
    try {
      setLoading(true);
      clearError();
      
      const response = await menuService.getMenuItems(filters);
      
      if (response.status === 'success') {
        dispatch({ 
          type: MenuActionTypes.SET_MENU_ITEMS, 
          payload: response.data.menuItems 
        });
        return { status: 'success', data: response.data.menuItems };
      } else {
        throw new Error(response.message || 'Error al cargar elementos del menú');
      }
    } catch (error) {
      const errorMessage = error.message || 'Error al cargar elementos del menú';
      setError(errorMessage);
      return { status: 'error', message: errorMessage };
    }
  }, [setLoading, clearError, setError]);

  // Crear elemento del menú
  const createMenuItem = useCallback(async (menuItemData) => {
    try {
      setLoading(true);
      clearError();

      // Validar datos
      const validation = menuService.validateMenuItem(menuItemData);
      if (!validation.isValid) {
        throw new Error(validation.errors.join(', '));
      }

      const response = await menuService.createMenuItem(menuItemData);
      
      if (response.status === 'success') {
        dispatch({ 
          type: MenuActionTypes.ADD_MENU_ITEM, 
          payload: response.data.menuItem 
        });
        return { status: 'success', data: response.data.menuItem };
      } else {
        throw new Error(response.message || 'Error al crear elemento del menú');
      }
    } catch (error) {
      const errorMessage = error.message || 'Error al crear elemento del menú';
      setError(errorMessage);
      return { status: 'error', message: errorMessage };
    }
  }, [setLoading, clearError, setError]);

  // Actualizar elemento del menú
  const updateMenuItem = useCallback(async (id, menuItemData) => {
    try {
      setLoading(true);
      clearError();

      // Validar datos
      const validation = menuService.validateMenuItem(menuItemData);
      if (!validation.isValid) {
        throw new Error(validation.errors.join(', '));
      }

      const response = await menuService.updateMenuItem(id, menuItemData);
      
      if (response.status === 'success') {
        dispatch({ 
          type: MenuActionTypes.UPDATE_MENU_ITEM, 
          payload: response.data.menuItem 
        });
        return { status: 'success', data: response.data.menuItem };
      } else {
        throw new Error(response.message || 'Error al actualizar elemento del menú');
      }
    } catch (error) {
      const errorMessage = error.message || 'Error al actualizar elemento del menú';
      setError(errorMessage);
      return { status: 'error', message: errorMessage };
    }
  }, [setLoading, clearError, setError]);

  // Eliminar elemento del menú
  const deleteMenuItem = useCallback(async (id) => {
    try {
      setLoading(true);
      clearError();

      const response = await menuService.deleteMenuItem(id);
      
      if (response.status === 'success') {
        dispatch({ 
          type: MenuActionTypes.DELETE_MENU_ITEM, 
          payload: id 
        });
        return { status: 'success' };
      } else {
        throw new Error(response.message || 'Error al eliminar elemento del menú');
      }
    } catch (error) {
      const errorMessage = error.message || 'Error al eliminar elemento del menú';
      setError(errorMessage);
      return { status: 'error', message: errorMessage };
    }
  }, [setLoading, clearError, setError]);

  // Actualizar disponibilidad
  const updateAvailability = useCallback(async (id, available) => {
    try {
      setLoading(true);
      clearError();

      const response = await menuService.updateMenuItemAvailability(id, available);
      
      if (response.status === 'success') {
        dispatch({ 
          type: MenuActionTypes.UPDATE_MENU_ITEM, 
          payload: response.data.menuItem 
        });
        return { status: 'success', data: response.data.menuItem };
      } else {
        throw new Error(response.message || 'Error al actualizar disponibilidad');
      }
    } catch (error) {
      const errorMessage = error.message || 'Error al actualizar disponibilidad';
      setError(errorMessage);
      return { status: 'error', message: errorMessage };
    }
  }, [setLoading, clearError, setError]);

  // Cargar categorías
  const loadCategories = useCallback(async () => {
    try {
      setLoading(true);
      clearError();
      
      const response = await menuService.getMenuCategories();
      
      if (response.status === 'success') {
        dispatch({ 
          type: MenuActionTypes.SET_CATEGORIES, 
          payload: response.data.categories 
        });
        return { status: 'success', data: response.data.categories };
      } else {
        throw new Error(response.message || 'Error al cargar categorías');
      }
    } catch (error) {
      const errorMessage = error.message || 'Error al cargar categorías';
      setError(errorMessage);
      return { status: 'error', message: errorMessage };
    }
  }, [setLoading, clearError, setError]);

  // Establecer filtros
  const setFilters = useCallback((filters) => {
    dispatch({ type: MenuActionTypes.SET_FILTERS, payload: filters });
  }, []);

  // Establecer categoría seleccionada
  const setSelectedCategory = useCallback((category) => {
    dispatch({ type: MenuActionTypes.SET_SELECTED_CATEGORY, payload: category });
  }, []);

  // Obtener elementos filtrados
  const getFilteredMenuItems = useCallback(() => {
    let filtered = [...state.menuItems];

    // Filtrar por categoría
    if (state.filters.category) {
      filtered = filtered.filter(item => item.category === state.filters.category);
    }

    // Filtrar por disponibilidad
    if (state.filters.available !== null) {
      filtered = filtered.filter(item => item.isAvailable === state.filters.available);
    }

    // Filtrar por búsqueda
    if (state.filters.search) {
      const searchTerm = state.filters.search.toLowerCase();
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(searchTerm) ||
        (item.description && item.description.toLowerCase().includes(searchTerm))
      );
    }

    return filtered;
  }, [state.menuItems, state.filters]);

  // Utilidades
  const utils = {
    formatPrice: menuService.formatPrice,
    getCategoryIcon: menuService.getCategoryIcon,
    getCategoryColor: menuService.getCategoryColor,
    getCategoryOptions: menuService.getCategoryOptions,
    validateMenuItem: menuService.validateMenuItem
  };

  const value = {
    // Estado
    ...state,
    
    // Acciones
    loadMenuItems,
    createMenuItem,
    updateMenuItem,
    deleteMenuItem,
    updateAvailability,
    loadCategories,
    setFilters,
    setSelectedCategory,
    clearError,
    
    // Computed
    filteredMenuItems: getFilteredMenuItems(),
    
    // Utilidades
    utils
  };

  return (
    <MenuContext.Provider value={value}>
      {children}
    </MenuContext.Provider>
  );
}

// Hook personalizado
export function useMenu() {
  const context = useContext(MenuContext);
  if (!context) {
    throw new Error('useMenu debe ser usado dentro de un MenuProvider');
  }
  return context;
}

export default MenuContext;
