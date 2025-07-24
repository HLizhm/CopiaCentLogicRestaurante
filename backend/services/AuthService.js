import BaseService from './BaseService.js';
import UserRepository from '../repositories/UserRepository.js';
import RestaurantRepository from '../repositories/RestaurantRepository.js';
import jwt from 'jsonwebtoken';

/**
 * Authentication Service
 * Handles all authentication-related business logic
 */
class AuthService extends BaseService {
  constructor() {
    super(UserRepository);
    this.restaurantRepository = RestaurantRepository;
  }

  /**
   * Register a new user
   * @param {Object} userData - User registration data
   * @returns {Promise<Object>} Created user with token
   */
  async register(userData) {
    const { name, email, password, role, restaurantId } = userData;

    // Check if user already exists
    const existingUser = await this.repository.findByEmail(email);
    if (existingUser) {
      throw this.createError('El usuario ya existe', 400, 'DuplicateError');
    }

    const validRoles = ['gerente', 'cajero', 'mesero'];
    if (!validRoles.includes(role)) {
      throw this.createError('Rol inválido', 400, 'ValidationError');
    }

    let assignedRestaurantId = null;
    
    if (restaurantId) {
      const restaurant = await this.restaurantRepository.findById(restaurantId);
      if (!restaurant) {
        throw this.createError('Restaurante no encontrado', 404, 'NotFoundError');
      }
      assignedRestaurantId = restaurantId;
    } else {
      if (role !== 'gerente') {
        const restaurants = await this.restaurantRepository.find({}, { limit: 1 });
        if (restaurants.length > 0) {
          assignedRestaurantId = restaurants[0]._id;
        } else {
          throw this.createError('No se encontró restaurante. Los usuarios que no son gerentes deben estar asignados a un restaurante.', 400, 'ValidationError');
        }
      }
    }

    const userCreateData = {
      name,
      email,
      password,
      role
    };

    if (assignedRestaurantId) {
      userCreateData.restaurantId = assignedRestaurantId;
    }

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
   * Login user
   * @param {String} email - User email
   * @param {String} password - User password
   * @returns {Promise<Object>} User data with token
   */
  async login(email, password) {
    // Validate input
    if (!email || !password) {
      throw this.createError('Por favor proporcione correo y contraseña', 400, 'ValidationError');
    }

    // Find user and include password
    const user = await this.repository.findOne({ email }).select('+password');
    if (!user) {
      throw this.createError('Credenciales inválidas', 401, 'AuthenticationError');
    }

    // Check if user is active
    if (!user.isActive) {
      throw this.createError('Cuenta desactivada', 401, 'AuthenticationError');
    }

    // Verify password
    const isPasswordValid = await user.matchPassword(password);
    if (!isPasswordValid) {
      throw this.createError('Credenciales inválidas', 401, 'AuthenticationError');
    }

    // Generate token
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
   * Get current user profile
   * @param {String} userId - User ID
   * @returns {Promise<Object>} User profile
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
   * Update user profile
   * @param {String} userId - User ID
   * @param {Object} updateData - Data to update
   * @returns {Promise<Object>} Updated user profile
   */
  async updateProfile(userId, updateData) {
    // Remove sensitive fields that shouldn't be updated via this method
    const { password, role, restaurantId, isActive, ...allowedUpdates } = updateData;

    // Check if email is being updated and if it already exists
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
   * Change user password
   * @param {String} userId - User ID
   * @param {String} currentPassword - Current password
   * @param {String} newPassword - New password
   * @returns {Promise<Object>} Success message
   */
  async changePassword(userId, currentPassword, newPassword) {
    // Find user with password
    const user = await this.repository.findById(userId).select('+password');
    if (!user) {
      throw this.createError('User not found', 404, 'NotFoundError');
    }

    // Verify current password
    const isCurrentPasswordValid = await user.matchPassword(currentPassword);
    if (!isCurrentPasswordValid) {
      throw this.createError('Current password is incorrect', 400, 'ValidationError');
    }

    // Validate new password strength
    if (newPassword.length < 6) {
      throw this.createError('New password must be at least 6 characters long', 400, 'ValidationError');
    }

    // Update password
    await this.repository.updatePassword(userId, newPassword);

    return {
      message: 'Password updated successfully'
    };
  }

  /**
   * Assign user to a restaurant
   * @param {String} userId - User ID
   * @param {String} restaurantId - Restaurant ID to assign
   * @returns {Promise<Object>} Updated user data
   */
  async assignToRestaurant(userId, restaurantId) {
    // Validate restaurant exists
    const restaurant = await this.restaurantRepository.findById(restaurantId);
    if (!restaurant) {
      throw this.createError('Restaurant not found', 404, 'NotFoundError');
    }

    // Update user with restaurant assignment
    const user = await this.repository.findByIdAndUpdate(userId, { restaurantId });
    if (!user) {
      throw this.createError('User not found', 404, 'NotFoundError');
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
   * Verify user permissions for a specific resource
   * @param {Object} user - User object
   * @param {String} requiredRole - Required role
   * @param {String} resourceRestaurantId - Restaurant ID of the resource
   * @returns {Boolean} True if user has permission
   */
  verifyPermissions(user, requiredRole = null, resourceRestaurantId = null) {
    // Check if user is active
    if (!user.isActive) {
      throw this.createError('Cuenta desactivada', 403, 'AuthorizationError');
    }

    // Check role permissions
    if (requiredRole && user.role !== requiredRole) {
      // Allow managers to access cashier and waiter resources
      if (user.role === 'gerente' && ['cajero', 'mesero'].includes(requiredRole)) {
        // Manager can access, continue to restaurant check
      } else {
        throw this.createError('Permisos insuficientes', 403, 'AuthorizationError');
      }
    }

    // Check restaurant permissions
    if (resourceRestaurantId) {
      // If user doesn't have a restaurant assigned, only allow access if they're a manager
      if (!user.restaurantId) {
        if (user.role !== 'gerente') {
          throw this.createError('El usuario debe estar asignado a un restaurante para acceder a este recurso', 403, 'AuthorizationError');
        }
        // Managers without restaurants can access resources (they might be setting up)
      } else if (user.restaurantId.toString() !== resourceRestaurantId.toString()) {
        throw this.createError('Acceso denegado a este recurso del restaurante', 403, 'AuthorizationError');
      }
    }

    return true;
  }

  /**
   * Validate JWT token and get user
   * @param {String} token - JWT token
   * @returns {Promise<Object>} User data
   */
  async validateToken(token) {
    try {
      // This would typically be handled by middleware
      // but including it here for service completeness
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await this.repository.findById(decoded.id);
      
      if (!user) {
        throw this.createError('User not found', 404, 'NotFoundError');
      }

      if (!user.isActive) {
        throw this.createError('Account is deactivated', 401, 'AuthenticationError');
      }

      return user;
    } catch (error) {
      throw this.createError('Invalid token', 401, 'AuthenticationError');
    }
  }
}

export default new AuthService();
