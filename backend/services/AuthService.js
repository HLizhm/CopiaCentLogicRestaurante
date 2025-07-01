import BaseService from './BaseService.js';
import UserRepository from '../repositories/UserRepository.js';
import RestaurantRepository from '../repositories/RestaurantRepository.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

/**
 * Authentication Service
 * Handles all authentication-related business logic
 */
class AuthService extends BaseService {
  constructor() {
    super(UserRepository);
    this.restaurantRepository = new RestaurantRepository();
  }

  /**
   * Register a new user
   * @param {Object} userData - User registration data
   * @returns {Promise<Object>} Created user with token
   */
  async register(userData) {
    const { name, email, password, role } = userData;

    // Check if user already exists
    const existingUser = await this.repository.findByEmail(email);
    if (existingUser) {
      throw this.createError('User already exists', 400, 'DuplicateError');
    }

    // Auto-assign restaurant (get the first/only restaurant in the system)
    const restaurants = await this.restaurantRepository.find({}, { limit: 1 });
    if (!restaurants.length) {
      throw this.createError('No restaurant found in system. Please contact administrator.', 500, 'SystemError');
    }
    const restaurantId = restaurants[0]._id;

    // Validate role
    const validRoles = ['manager', 'cashier', 'waiter'];
    if (!validRoles.includes(role)) {
      throw this.createError('Invalid role', 400, 'ValidationError');
    }

    // Create user
    const user = await this.repository.create({
      name,
      email,
      password,
      role,
      restaurantId
    });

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
   * Login user
   * @param {String} email - User email
   * @param {String} password - User password
   * @returns {Promise<Object>} User data with token
   */
  async login(email, password) {
    // Validate input
    if (!email || !password) {
      throw this.createError('Please provide email and password', 400, 'ValidationError');
    }

    // Find user and include password
    const user = await this.repository.findOne({ email }).select('+password');
    if (!user) {
      throw this.createError('Invalid credentials', 401, 'AuthenticationError');
    }

    // Check if user is active
    if (!user.isActive) {
      throw this.createError('Account is deactivated', 401, 'AuthenticationError');
    }

    // Verify password
    const isPasswordValid = await user.matchPassword(password);
    if (!isPasswordValid) {
      throw this.createError('Invalid credentials', 401, 'AuthenticationError');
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
      throw this.createError('User not found', 404, 'NotFoundError');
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
        throw this.createError('Email already exists', 400, 'DuplicateError');
      }
    }

    const user = await this.repository.findByIdAndUpdate(userId, allowedUpdates);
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
   * Verify user permissions for a specific resource
   * @param {Object} user - User object
   * @param {String} requiredRole - Required role
   * @param {String} resourceRestaurantId - Restaurant ID of the resource
   * @returns {Boolean} True if user has permission
   */
  verifyPermissions(user, requiredRole = null, resourceRestaurantId = null) {
    // Check if user is active
    if (!user.isActive) {
      throw this.createError('Account is deactivated', 403, 'AuthorizationError');
    }

    // Check role permissions
    if (requiredRole && user.role !== requiredRole) {
      // Allow managers to access cashier and waiter resources
      if (user.role === 'manager' && ['cashier', 'waiter'].includes(requiredRole)) {
        // Manager can access, continue to restaurant check
      } else {
        throw this.createError('Insufficient permissions', 403, 'AuthorizationError');
      }
    }

    // Check restaurant permissions
    if (resourceRestaurantId && user.restaurantId.toString() !== resourceRestaurantId.toString()) {
      throw this.createError('Access denied to this restaurant resource', 403, 'AuthorizationError');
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
