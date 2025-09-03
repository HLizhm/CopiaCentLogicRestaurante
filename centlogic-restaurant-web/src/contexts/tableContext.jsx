import React, { createContext, useContext, useReducer, useCallback } from 'react';
import tableService from '../services/tableService';
import { useAuth } from './authContext';

// Estado inicial
const initialState = {
  tables: [],
  currentTable: null,
  loading: false,
  error: null,
  filters: {
    status: '',
    capacity: ''
  },
  statusCounts: {
    disponible: 0,
    ocupada: 0,
    reservada: 0,
    mantenimiento: 0
  }
};

// Tipos de acciones
const ActionTypes = {
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  SET_TABLES: 'SET_TABLES',
  SET_CURRENT_TABLE: 'SET_CURRENT_TABLE',
  ADD_TABLE: 'ADD_TABLE',
  UPDATE_TABLE: 'UPDATE_TABLE',
  DELETE_TABLE: 'DELETE_TABLE',
  SET_FILTERS: 'SET_FILTERS',
  UPDATE_STATUS_COUNTS: 'UPDATE_STATUS_COUNTS',
  CLEAR_ERROR: 'CLEAR_ERROR'
};

// Reducer
function tableReducer(state, action) {
  switch (action.type) {
    case ActionTypes.SET_LOADING:
      return {
        ...state,
        loading: action.payload
      };

    case ActionTypes.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false
      };

    case ActionTypes.CLEAR_ERROR:
      return {
        ...state,
        error: null
      };

    case ActionTypes.SET_TABLES:
      const statusCounts = action.payload.reduce((counts, table) => {
        counts[table.status] = (counts[table.status] || 0) + 1;
        return counts;
      }, { disponible: 0, ocupada: 0, reservada: 0, mantenimiento: 0 });

      return {
        ...state,
        tables: action.payload,
        statusCounts,
        loading: false,
        error: null
      };

    case ActionTypes.SET_CURRENT_TABLE:
      return {
        ...state,
        currentTable: action.payload,
        loading: false,
        error: null
      };

    case ActionTypes.ADD_TABLE:
      const newTables = [...state.tables, action.payload];
      const addStatusCounts = newTables.reduce((counts, table) => {
        counts[table.status] = (counts[table.status] || 0) + 1;
        return counts;
      }, { disponible: 0, ocupada: 0, reservada: 0, mantenimiento: 0 });

      return {
        ...state,
        tables: newTables,
        statusCounts: addStatusCounts,
        loading: false,
        error: null
      };

    case ActionTypes.UPDATE_TABLE:
      const updatedTables = state.tables.map(table =>
        table._id === action.payload._id ? action.payload : table
      );
      const updateStatusCounts = updatedTables.reduce((counts, table) => {
        counts[table.status] = (counts[table.status] || 0) + 1;
        return counts;
      }, { disponible: 0, ocupada: 0, reservada: 0, mantenimiento: 0 });

      return {
        ...state,
        tables: updatedTables,
        statusCounts: updateStatusCounts,
        currentTable: state.currentTable?._id === action.payload._id ? action.payload : state.currentTable,
        loading: false,
        error: null
      };

    case ActionTypes.DELETE_TABLE:
      const filteredTables = state.tables.filter(table => table._id !== action.payload);
      const deleteStatusCounts = filteredTables.reduce((counts, table) => {
        counts[table.status] = (counts[table.status] || 0) + 1;
        return counts;
      }, { disponible: 0, ocupada: 0, reservada: 0, mantenimiento: 0 });

      return {
        ...state,
        tables: filteredTables,
        statusCounts: deleteStatusCounts,
        currentTable: state.currentTable?._id === action.payload ? null : state.currentTable,
        loading: false,
        error: null
      };

    case ActionTypes.SET_FILTERS:
      return {
        ...state,
        filters: action.payload
      };

    case ActionTypes.UPDATE_STATUS_COUNTS:
      return {
        ...state,
        statusCounts: action.payload
      };

    default:
      return state;
  }
}

// Context
const TableContext = createContext();

// Hook personalizado
export const useTable = () => {
  const context = useContext(TableContext);
  if (!context) {
    throw new Error('useTable debe usarse dentro de un TableProvider');
  }
  return context;
};

// Provider
export const TableProvider = ({ children }) => {
  const [state, dispatch] = useReducer(tableReducer, initialState);
  const { user } = useAuth();

  // Funciones auxiliares
  const setLoading = useCallback((loading) => {
    dispatch({ type: ActionTypes.SET_LOADING, payload: loading });
  }, []);

  const setError = useCallback((error) => {
    dispatch({ type: ActionTypes.SET_ERROR, payload: error });
  }, []);

  const clearError = useCallback(() => {
    dispatch({ type: ActionTypes.CLEAR_ERROR });
  }, []);

  // Obtener todas las mesas
  const getTables = useCallback(async (filters = {}) => {
    try {
      setLoading(true);
      const tables = await tableService.getTables(filters);
      dispatch({ type: ActionTypes.SET_TABLES, payload: tables });
      return tables;
    } catch (error) {
      console.error('Error obteniendo mesas:', error);
      setError(error.message || 'Error al obtener las mesas');
      throw error;
    }
  }, [setLoading, setError]);

  // Obtener mesa por ID
  const getTableById = useCallback(async (tableId) => {
    try {
      setLoading(true);
      const table = await tableService.getTableById(tableId);
      dispatch({ type: ActionTypes.SET_CURRENT_TABLE, payload: table });
      return table;
    } catch (error) {
      console.error('Error obteniendo mesa:', error);
      setError(error.message || 'Error al obtener la mesa');
      throw error;
    }
  }, [setLoading, setError]);

  // Crear mesa
  const createTable = useCallback(async (tableData) => {
    try {
      setLoading(true);
      const newTable = await tableService.createTable(tableData);
      dispatch({ type: ActionTypes.ADD_TABLE, payload: newTable });
      return newTable;
    } catch (error) {
      console.error('Error creando mesa:', error);
      setError(error.message || 'Error al crear la mesa');
      throw error;
    }
  }, [setLoading, setError]);

  // Actualizar mesa
  const updateTable = useCallback(async (tableId, tableData) => {
    try {
      setLoading(true);
      const updatedTable = await tableService.updateTable(tableId, tableData);
      dispatch({ type: ActionTypes.UPDATE_TABLE, payload: updatedTable });
      return updatedTable;
    } catch (error) {
      console.error('Error actualizando mesa:', error);
      setError(error.message || 'Error al actualizar la mesa');
      throw error;
    }
  }, [setLoading, setError]);

  // Eliminar mesa
  const deleteTable = useCallback(async (tableId) => {
    try {
      setLoading(true);
      await tableService.deleteTable(tableId);
      dispatch({ type: ActionTypes.DELETE_TABLE, payload: tableId });
    } catch (error) {
      console.error('Error eliminando mesa:', error);
      setError(error.message || 'Error al eliminar la mesa');
      throw error;
    }
  }, [setLoading, setError]);

  // Actualizar estado de mesa
  const updateTableStatus = useCallback(async (tableId, status, additionalData = {}) => {
    try {
      setLoading(true);
      const updatedTable = await tableService.updateTableStatus(tableId, status, additionalData);
      dispatch({ type: ActionTypes.UPDATE_TABLE, payload: updatedTable });
      return updatedTable;
    } catch (error) {
      console.error('Error actualizando estado de mesa:', error);
      setError(error.message || 'Error al actualizar el estado de la mesa');
      throw error;
    }
  }, [setLoading, setError]);

  // Funciones específicas para cambios de estado
  const setTableOccupied = useCallback(async (tableId, orderId) => {
    return updateTableStatus(tableId, 'ocupada', { currentOrder: orderId });
  }, [updateTableStatus]);

  const setTableAvailable = useCallback(async (tableId) => {
    return updateTableStatus(tableId, 'disponible');
  }, [updateTableStatus]);

  const createReservation = useCallback(async (tableId, reservationTime, customerInfo) => {
    return updateTableStatus(tableId, 'reservada', {
      reservationTime,
      reservationCustomer: customerInfo
    });
  }, [updateTableStatus]);

  const setTableMaintenance = useCallback(async (tableId) => {
    return updateTableStatus(tableId, 'mantenimiento');
  }, [updateTableStatus]);

  // Obtener mesas por estado
  const getAvailableTables = useCallback(async (capacity = null) => {
    try {
      const tables = await tableService.getAvailableTables(capacity);
      return tables;
    } catch (error) {
      console.error('Error obteniendo mesas disponibles:', error);
      setError(error.message || 'Error al obtener mesas disponibles');
      throw error;
    }
  }, [setError]);

  const getOccupiedTables = useCallback(async () => {
    try {
      const tables = await tableService.getOccupiedTables();
      return tables;
    } catch (error) {
      console.error('Error obteniendo mesas ocupadas:', error);
      setError(error.message || 'Error al obtener mesas ocupadas');
      throw error;
    }
  }, [setError]);

  // Aplicar filtros
  const applyFilters = useCallback((filters) => {
    dispatch({ type: ActionTypes.SET_FILTERS, payload: filters });
    getTables(filters);
  }, [getTables]);

  // Limpiar filtros
  const clearFilters = useCallback(() => {
    const emptyFilters = { status: '', capacity: '' };
    dispatch({ type: ActionTypes.SET_FILTERS, payload: emptyFilters });
    getTables(emptyFilters);
  }, [getTables]);

  // Utilidades para verificar permisos
  const canManageTables = useCallback(() => {
    return user && ['owner', 'gerente'].includes(user.role);
  }, [user]);

  const canUpdateTableStatus = useCallback(() => {
    return user && ['owner', 'gerente', 'mesero'].includes(user.role);
  }, [user]);

  // Obtener tablas filtradas localmente
  const getFilteredTables = useCallback(() => {
    let filteredTables = [...state.tables];

    if (state.filters.status) {
      filteredTables = filteredTables.filter(table => table.status === state.filters.status);
    }

    if (state.filters.capacity) {
      filteredTables = filteredTables.filter(table => table.capacity >= parseInt(state.filters.capacity));
    }

    return filteredTables;
  }, [state.tables, state.filters]);

  const value = {
    // Estado
    tables: state.tables,
    currentTable: state.currentTable,
    loading: state.loading,
    error: state.error,
    filters: state.filters,
    statusCounts: state.statusCounts,

    // Funciones CRUD
    getTables,
    getTableById,
    createTable,
    updateTable,
    deleteTable,

    // Funciones de estado
    updateTableStatus,
    setTableOccupied,
    setTableAvailable,
    createReservation,
    setTableMaintenance,

    // Funciones de consulta
    getAvailableTables,
    getOccupiedTables,
    getFilteredTables,

    // Funciones de filtrado
    applyFilters,
    clearFilters,

    // Utilidades
    canManageTables,
    canUpdateTableStatus,
    clearError
  };

  return (
    <TableContext.Provider value={value}>
      {children}
    </TableContext.Provider>
  );
};

export default TableContext;
