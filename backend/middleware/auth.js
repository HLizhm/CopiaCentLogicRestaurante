import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const auth = async (req, res, next) => {
  try {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({
        status: 'error',
        message: 'No autorizado para acceder a esta ruta - Token no proporcionado'
      });
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id);
      
      if (!user) {
        return res.status(401).json({
          status: 'error',
          message: 'No autorizado - Usuario no encontrado'
        });
      }
      
      // Convertir a objeto plano y agregar información del token
      const userObj = user.toObject();
      userObj.id = userObj._id; // Asegurar que tenga ambos formatos
      if (decoded.restaurantId) {
        userObj.restaurantId = decoded.restaurantId;
      }
      
      req.user = userObj;
      next();
    } catch (error) {
      console.error('Error en verificación de token:', error);
      return res.status(401).json({
        status: 'error',
        message: 'No autorizado - Token inválido'
      });
    }
  } catch (error) {
    console.error('Error en middleware auth:', error);
    next(error);
  }
};

// Alias for backwards compatibility and common naming convention
export const protect = auth;

export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: `El rol de usuario ${req.user.role} no está autorizado para acceder a esta ruta`
      });
    }
    next();
  };
};

// Middleware to check if user is owner
export const ownerOnly = (req, res, next) => {
  if (req.user.role !== 'owner') {
    return res.status(403).json({
      status: 'error',
      message: 'Solo los propietarios de restaurantes pueden realizar esta acción'
    });
  }
  next();
};

// Middleware to check if user is owner or super admin
export const ownerOrAdmin = (req, res, next) => {
  if (!['owner', 'super_admin'].includes(req.user.role)) {
    return res.status(403).json({
      status: 'error',
      message: 'Solo los propietarios o administradores pueden realizar esta acción'
    });
  }
  next();
};
