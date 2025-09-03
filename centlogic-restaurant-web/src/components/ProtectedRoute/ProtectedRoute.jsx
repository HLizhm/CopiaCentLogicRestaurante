import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/authContext.jsx';
import { Spinner } from '@heroui/react';

/**
 * Componente para proteger rutas que requieren autenticación
 * @param {Object} props - Propiedades del componente
 * @param {ReactNode} props.children - Componentes hijos
 * @param {Array} props.allowedRoles - Roles permitidos para acceder
 * @param {string} props.redirectTo - Ruta de redirección si no está autorizado
 */
export default function ProtectedRoute({ 
  children, 
  allowedRoles = [], 
  redirectTo = '/auth/login' 
}) {
  const { isAuthenticated, isLoading, user } = useAuth();
  const location = useLocation();

  // Mostrar spinner mientras se verifica la autenticación
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Spinner size="lg" color="primary" />
          <p className="mt-4 text-default-500">Verificando autenticación...</p>
        </div>
      </div>
    );
  }

  // Redirigir al login si no está autenticado
  if (!isAuthenticated) {
    return (
      <Navigate 
        to={redirectTo} 
        state={{ from: location }} 
        replace 
      />
    );
  }

  // Verificar roles si se especificaron
  if (allowedRoles.length > 0 && user) {
    const hasPermission = allowedRoles.includes(user.role);
    
    if (!hasPermission) {
      return (
        <Navigate 
          to="/errors/forbidden" 
          state={{ from: location }} 
          replace 
        />
      );
    }
  }

  // Usuario autenticado y autorizado
  return children;
}
