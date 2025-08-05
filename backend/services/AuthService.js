import BaseService from './BaseService.js';
import UserRepository from '../repositories/UserRepository.js';
import RestaurantRepository from '../repositories/RestaurantRepository.js';
import jwt from 'jsonwebtoken';

/**
 * Servicio de Autenticación
 * Maneja toda la lógica de negocio relacionada con autenticación
 */
class AuthService extends BaseService {
  constructor() {
    super(UserRepository);
    this.restaurantRepository = RestaurantRepository;
  }

  /**
   * Registrar un nuevo propietario de restaurante
   * @param {Object} userData - Datos de registro del usuario
   * @returns {Promise<Object>} Usuario creado con token
   */
  async register(userData) {
    const { name, email, password } = userData;

    const existingUser = await this.repository.findByEmail(email);
    if (existingUser) {
      throw this.createError('El usuario ya existe', 400, 'DuplicateError');
    }

    const userCreateData = {
      name,
      email,
      password,
      role: 'owner' 
    };

    const user = await this.repository.create(userCreateData);
    const token = user.getSignedJwtToken();

    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        restaurantId: user.restaurantId || null,
        isActive: user.isActive
      },
      token
    };
  }

  /**
   * Crear miembro del personal (solo para propietarios)
   * @param {Object} staffData - Datos del miembro del personal
   * @param {String} ownerId - ID del propietario
   * @returns {Promise<Object>} Miembro del personal creado
   */
  async createStaff(staffData, ownerId) {
    const { name, email, password, role, restaurantId } = staffData;

    const owner = await this.repository.findById(ownerId);
    if (!owner || owner.role !== 'owner') {
      throw this.createError('Solo los propietarios pueden crear personal', 403, 'AuthorizationError');
    }

    const restaurant = await this.restaurantRepository.findById(restaurantId);
    if (!restaurant) {
      throw this.createError('Restaurante no encontrado', 404, 'NotFoundError');
    }
    
    if (restaurant.ownerId.toString() !== ownerId) {
      throw this.createError('No tienes permisos para agregar personal a este restaurante', 403, 'AuthorizationError');
    }

    const existingUser = await this.repository.findByEmail(email);
    if (existingUser) {
      throw this.createError('El usuario ya existe', 400, 'DuplicateError');
    }

    const validStaffRoles = ['gerente', 'cajero', 'mesero'];
    if (!validStaffRoles.includes(role)) {
      throw this.createError('Rol inválido para personal', 400, 'ValidationError');
    }

    const staffCreateData = {
      name,
      email,
      password,
      role,
      restaurantId
    };

    const staff = await this.repository.create(staffCreateData);

    return {
      id: staff._id,
      name: staff.name,
      email: staff.email,
      role: staff.role,
      restaurantId: staff.restaurantId,
      isActive: staff.isActive
    };
  }

  /**
   * Iniciar sesión de usuario
   * @param {String} email - Correo electrónico del usuario
   * @param {String} password - Contraseña del usuario
   * @returns {Promise<Object>} Datos del usuario con token
   */
  async login(email, password) {
    if (!email || !password) {
      throw this.createError('Por favor proporcione correo y contraseña', 400, 'ValidationError');
    }

    const user = await this.repository.findOne({ email }).select('+password');
    if (!user) {
      throw this.createError('Credenciales inválidas', 401, 'AuthenticationError');
    }

    if (!user.isActive) {
      throw this.createError('Cuenta desactivada', 401, 'AuthenticationError');
    }

    const isPasswordValid = await user.matchPassword(password);
    if (!isPasswordValid) {
      throw this.createError('Credenciales inválidas', 401, 'AuthenticationError');
    }

    const token = user.getSignedJwtToken();

    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        restaurantId: user.restaurantId,
        isActive: user.isActive
      },
      token
    };
  }

  /**
   * Obtener perfil del usuario actual
   * @param {String} userId - ID del usuario
   * @returns {Promise<Object>} Perfil del usuario
   */
  async getProfile(userId) {
    const user = await this.repository.findById(userId);
    if (!user) {
      throw this.createError('Usuario no encontrado', 404, 'NotFoundError');
    }

    return {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      restaurantId: user.restaurantId,
      isActive: user.isActive,
      createdAt: user.createdAt
    };
  }

  /**
   * Actualizar perfil de usuario
   * @param {String} userId - ID del usuario
   * @param {Object} updateData - Datos a actualizar
   * @returns {Promise<Object>} Perfil de usuario actualizado
   */
  async updateProfile(userId, updateData) {
    const { password, role, restaurantId, isActive, ...allowedUpdates } = updateData;

    if (allowedUpdates.email) {
      const existingUser = await this.repository.findByEmail(allowedUpdates.email);
      if (existingUser && existingUser._id.toString() !== userId) {
        throw this.createError('El correo electrónico ya existe', 400, 'DuplicateError');
      }
    }

    const user = await this.repository.findByIdAndUpdate(userId, allowedUpdates);
    if (!user) {
      throw this.createError('Usuario no encontrado', 404, 'NotFoundError');
    }

    return {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      restaurantId: user.restaurantId,
      isActive: user.isActive
    };
  }

  /**
   * Cambiar contraseña del usuario
   * @param {String} userId - ID del usuario
   * @param {String} currentPassword - Contraseña actual
   * @param {String} newPassword - Nueva contraseña
   * @returns {Promise<Object>} Mensaje de éxito
   */
  async changePassword(userId, currentPassword, newPassword) {
    const user = await this.repository.findById(userId).select('+password');
    if (!user) {
      throw this.createError('Usuario no encontrado', 404, 'NotFoundError');
    }

    const isCurrentPasswordValid = await user.matchPassword(currentPassword);
    if (!isCurrentPasswordValid) {
      throw this.createError('La contraseña actual es incorrecta', 400, 'ValidationError');
    }

    if (newPassword.length < 6) {
      throw this.createError('La nueva contraseña debe tener al menos 6 caracteres', 400, 'ValidationError');
    }

    await this.repository.updatePassword(userId, newPassword);

    return {
      message: 'Contraseña actualizada exitosamente'
    };
  }

  /**
   * Asignar usuario a un restaurante
   * @param {String} userId - ID del usuario
   * @param {String} restaurantId - ID del restaurante a asignar
   * @returns {Promise<Object>} Datos de usuario actualizados
   */
  async assignToRestaurant(userId, restaurantId) {
    const restaurant = await this.restaurantRepository.findById(restaurantId);
    if (!restaurant) {
      throw this.createError('Restaurante no encontrado', 404, 'NotFoundError');
    }

    const user = await this.repository.findByIdAndUpdate(userId, { restaurantId });
    if (!user) {
      throw this.createError('Usuario no encontrado', 404, 'NotFoundError');
    }

    return {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      restaurantId: user.restaurantId,
      isActive: user.isActive
    };
  }

  /**
   * Verificar permisos de usuario para un recurso específico
   * @param {Object} user - Objeto de usuario
   * @param {String} requiredRole - Rol requerido
   * @param {String} resourceRestaurantId - ID del restaurante del recurso
   * @returns {Boolean} True si el usuario tiene permisos
   */
  verifyPermissions(user, requiredRole = null, resourceRestaurantId = null) {
    if (!user.isActive) {
      throw this.createError('Cuenta desactivada', 403, 'AuthorizationError');
    }

    if (requiredRole && user.role !== requiredRole) {
      if (user.role === 'gerente' && ['cajero', 'mesero'].includes(requiredRole)) {
      } else {
        throw this.createError('Permisos insuficientes', 403, 'AuthorizationError');
      }
    }

    if (resourceRestaurantId) {
      if (!user.restaurantId) {
        if (user.role !== 'gerente') {
          throw this.createError('El usuario debe estar asignado a un restaurante para acceder a este recurso', 403, 'AuthorizationError');
        }
      } else if (user.restaurantId.toString() !== resourceRestaurantId.toString()) {
        throw this.createError('Acceso denegado a este recurso del restaurante', 403, 'AuthorizationError');
      }
    }

    return true;
  }

  /**
   * Validar token JWT y obtener usuario
   * @param {String} token - Token JWT
   * @returns {Promise<Object>} Datos del usuario
   */
  async validateToken(token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await this.repository.findById(decoded.id);
      
      if (!user) {
        throw this.createError('Usuario no encontrado', 404, 'NotFoundError');
      }

      if (!user.isActive) {
        throw this.createError('Cuenta desactivada', 401, 'AuthenticationError');
      }

      return user;
    } catch (error) {
      throw this.createError('Token inválido', 401, 'AuthenticationError');
    }
  }
}

export default new AuthService();
