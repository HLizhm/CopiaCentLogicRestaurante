import BaseRepository from './BaseRepository.js';
import User from '../models/User.js';

/**
 * User Repository
 * Handles all database operations related to users
 */
class UserRepository extends BaseRepository {
  constructor() {
    super(User);
  }

  /**
   * Find user by email
   * @param {String} email - User email
   * @returns {Promise<Object|null>} User document or null
   */
  async findByEmail(email) {
    return await this.model.findOne({ email });
  }

  /**
   * Find staff members by restaurant ID
   * @param {String} restaurantId - Restaurant ID
   * @param {Array} roles - Array of roles to filter
   * @returns {Promise<Array>} Array of staff members
   */
  async findStaffByRestaurant(restaurantId, roles = ['cashier', 'waiter']) {
    return await this.model.find({
      restaurantId,
      role: { $in: roles }
    }).select('-password');
  }

  /**
   * Count active staff by restaurant ID
   * @param {String} restaurantId - Restaurant ID
   * @param {Array} roles - Array of roles to filter
   * @returns {Promise<Number>} Number of active staff
   */
  async countActiveStaffByRestaurant(restaurantId, roles = ['cashier', 'waiter']) {
    return await this.model.countDocuments({
      restaurantId,
      isActive: true,
      role: { $in: roles }
    });
  }

  /**
   * Find waiters by restaurant ID
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Array>} Array of waiters
   */
  async findWaitersByRestaurant(restaurantId) {
    return await this.model.find({
      restaurantId,
      role: 'waiter',
      isActive: true
    }).select('name');
  }

  /**
   * Update user password
   * @param {String} userId - User ID
   * @param {String} newPassword - New password (will be hashed)
   * @returns {Promise<Object|null>} Updated user or null
   */
  async updatePassword(userId, newPassword) {
    const user = await this.model.findById(userId);
    if (!user) return null;
    
    user.password = newPassword;
    return await user.save();
  }

  /**
   * Activate/Deactivate user
   * @param {String} userId - User ID
   * @param {Boolean} isActive - Active status
   * @returns {Promise<Object|null>} Updated user or null
   */
  async updateActiveStatus(userId, isActive) {
    return await this.model.findByIdAndUpdate(
      userId,
      { isActive },
      { new: true, runValidators: true }
    ).select('-password');
  }

  /**
   * Find users by restaurant and role
   * @param {String} restaurantId - Restaurant ID
   * @param {String} role - User role
   * @param {Boolean} activeOnly - Filter only active users
   * @returns {Promise<Array>} Array of users
   */
  async findByRestaurantAndRole(restaurantId, role, activeOnly = false) {
    const criteria = { restaurantId, role };
    if (activeOnly) {
      criteria.isActive = true;
    }
    
    return await this.model.find(criteria).select('-password');
  }
}

export default new UserRepository();
