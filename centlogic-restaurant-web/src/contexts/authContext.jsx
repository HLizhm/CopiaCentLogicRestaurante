import { createContext, useContext, useReducer, useEffect } from 'react';
import authService from '../services/authService.js';

// Estados iniciales
const initialState = {
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,
};

// Tipos de acciones
const ActionTypes = {
  SET_LOADING: 'SET_LOADING',
  LOGIN_SUCCESS: 'LOGIN_SUCCESS',
  LOGIN_FAILURE: 'LOGIN_FAILURE',
  LOGOUT: 'LOGOUT',
  UPDATE_USER: 'UPDATE_USER',
  CLEAR_ERROR: 'CLEAR_ERROR',
};

// Reducer para manejar el estado de autenticación
function authReducer(state, action) {
  switch (action.type) {
    case ActionTypes.SET_LOADING:
      return {
        ...state,
        isLoading: action.payload,
      };

    case ActionTypes.LOGIN_SUCCESS:
      return {
        ...state,
        user: action.payload.user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      };

    case ActionTypes.LOGIN_FAILURE:
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: action.payload.error,
      };

    case ActionTypes.LOGOUT:
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      };

    case ActionTypes.UPDATE_USER:
      return {
        ...state,
        user: action.payload.user,
      };

    case ActionTypes.CLEAR_ERROR:
      return {
        ...state,
        error: null,
      };

    default:
      return state;
  }
}

// Crear contexto
const AuthContext = createContext(null);

// Hook personalizado para usar el contexto
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};

// Provider del contexto de autenticación
export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Verificar autenticación al cargar la aplicación
  useEffect(() => {
    checkAuthStatus();
  }, []);

  /**
   * Verificar estado de autenticación
   */
  const checkAuthStatus = async () => {
    dispatch({ type: ActionTypes.SET_LOADING, payload: true });

    try {
      if (authService.isAuthenticated()) {
        // Verificar que el token sigue siendo válido
        const profileResponse = await authService.getProfile();
        
        if (profileResponse.status === 'success') {
          dispatch({
            type: ActionTypes.LOGIN_SUCCESS,
            payload: { user: profileResponse.data.user },
          });
        } else {
          // Token inválido, limpiar sesión
          await logout();
        }
      } else {
        dispatch({ type: ActionTypes.SET_LOADING, payload: false });
      }
    } catch (error) {
      console.error('Error verificando autenticación:', error);
      await logout();
    }
  };

  /**
   * Iniciar sesión
   * @param {Object} credentials - { email, password }
   */
  const login = async (credentials) => {
    dispatch({ type: ActionTypes.SET_LOADING, payload: true });

    try {
      const response = await authService.login(credentials);
      
      if (response.status === 'success') {
        dispatch({
          type: ActionTypes.LOGIN_SUCCESS,
          payload: { user: response.data.user },
        });
        return response;
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      dispatch({
        type: ActionTypes.LOGIN_FAILURE,
        payload: { error: error.message },
      });
      throw error;
    }
  };

  /**
   * Registrar usuario
   * @param {Object} userData - Datos del usuario
   */
  const register = async (userData) => {
    dispatch({ type: ActionTypes.SET_LOADING, payload: true });

    try {
      const response = await authService.register(userData);
      return response;
    } catch (error) {
      dispatch({
        type: ActionTypes.LOGIN_FAILURE,
        payload: { error: error.message },
      });
      throw error;
    } finally {
      dispatch({ type: ActionTypes.SET_LOADING, payload: false });
    }
  };

  /**
   * Registrar propietario
   * @param {Object} ownerData - Datos del propietario y restaurante
   */
  const registerOwner = async (ownerData) => {
    dispatch({ type: ActionTypes.SET_LOADING, payload: true });

    try {
      const response = await authService.registerOwner(ownerData);
      
      if (response.status === 'success') {
        dispatch({
          type: ActionTypes.LOGIN_SUCCESS,
          payload: { user: response.data.user },
        });
      }
      
      return response;
    } catch (error) {
      dispatch({
        type: ActionTypes.LOGIN_FAILURE,
        payload: { error: error.message },
      });
      throw error;
    }
  };

  /**
   * Crear empleado
   * @param {Object} staffData - Datos del empleado
   */
  const createStaff = async (staffData) => {
    try {
      const response = await authService.createStaff(staffData);
      return response;
    } catch (error) {
      throw error;
    }
  };

  /**
   * Cerrar sesión
   */
  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error('Error durante logout:', error);
    } finally {
      dispatch({ type: ActionTypes.LOGOUT });
    }
  };

  /**
   * Actualizar perfil del usuario
   */
  const updateProfile = async () => {
    try {
      const response = await authService.getProfile();
      
      if (response.status === 'success') {
        dispatch({
          type: ActionTypes.UPDATE_USER,
          payload: { user: response.data.user },
        });
      }
      
      return response;
    } catch (error) {
      throw error;
    }
  };

  /**
   * Limpiar errores
   */
  const clearError = () => {
    dispatch({ type: ActionTypes.CLEAR_ERROR });
  };

  // Funciones de utilidad
  const hasRole = (role) => {
    return state.user?.role === role;
  };

  const isOwner = () => {
    return hasRole('propietario');
  };

  const isAdmin = () => {
    return hasRole('administrador') || hasRole('gerente');
  };

  const canManageStaff = () => {
    return isOwner() || isAdmin();
  };

  // Valor del contexto
  const contextValue = {
    // Estado
    ...state,
    
    // Acciones
    login,
    register,
    registerOwner,
    createStaff,
    logout,
    updateProfile,
    clearError,
    
    // Utilidades
    hasRole,
    isOwner,
    isAdmin,
    canManageStaff,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};
