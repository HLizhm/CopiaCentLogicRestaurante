import BaseService from './BaseService.js';
import UserRepository from '../repositories/UserRepository.js';
import OrderRepository from '../repositories/OrderRepository.js';

/**
 * Staff Service
 * Handles staff management business logic
 */
class StaffService extends BaseService {
  constructor() {
    super(UserRepository);
    this.orderRepository = OrderRepository;
  }

  /**
   * Get staff members for a restaurant
   * @param {String} restaurantId - Restaurant ID
   * @param {Object} filters - Optional filters
   * @returns {Promise<Array>} Array of staff members
   */
  async getStaff(restaurantId, filters = {}) {
    try {
      const criteria = { 
        restaurantId,
        role: { $in: ['cashier', 'waiter'] },
        ...filters
      };
      
      return await this.repository.find(criteria, {}, '', '-password');
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Create new staff member
   * @param {Object} staffData - Staff member data
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Created staff member
   */
  async createStaff(staffData, restaurantId) {
    try {
      const { name, email, password, role } = staffData;

      // Validate role
      if (!['cashier', 'waiter'].includes(role)) {
        throw this.createError('Invalid role. Must be cashier or waiter', 400, 'ValidationError');
      }

      // Check if user already exists
      const existingUser = await this.repository.findByEmail(email);
      if (existingUser) {
        throw this.createError('User with this email already exists', 400, 'DuplicateError');
      }

      // Create staff member
      const staffMember = await this.repository.create({
        name,
        email,
        password,
        role,
        restaurantId
      });

      // Return without password
      const { password: _, ...staffWithoutPassword } = staffMember.toObject();
      return staffWithoutPassword;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Update staff member
   * @param {String} staffId - Staff member ID
   * @param {Object} updateData - Update data
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Updated staff member
   */
  async updateStaff(staffId, updateData, restaurantId) {
    try {
      // Remove sensitive fields
      const { password, restaurantId: _, ...allowedUpdates } = updateData;

      // Check if staff member exists and belongs to restaurant
      const existingStaff = await this.repository.findById(staffId);
      if (!existingStaff) {
        throw this.createError('Staff member not found', 404, 'NotFoundError');
      }

      if (existingStaff.restaurantId.toString() !== restaurantId) {
        throw this.createError('Staff member does not belong to this restaurant', 403, 'AuthorizationError');
      }

      // Validate role if being updated
      if (allowedUpdates.role && !['cashier', 'waiter'].includes(allowedUpdates.role)) {
        throw this.createError('Invalid role. Must be cashier or waiter', 400, 'ValidationError');
      }

      // Check email uniqueness if being updated
      if (allowedUpdates.email) {
        const emailExists = await this.repository.findByEmail(allowedUpdates.email);
        if (emailExists && emailExists._id.toString() !== staffId) {
          throw this.createError('Email already exists', 400, 'DuplicateError');
        }
      }

      const updatedStaff = await this.repository.findByIdAndUpdate(staffId, allowedUpdates, '-password');
      return updatedStaff;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Delete staff member
   * @param {String} staffId - Staff member ID
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Success message
   */
  async deleteStaff(staffId, restaurantId) {
    try {
      // Check if staff member exists and belongs to restaurant
      const existingStaff = await this.repository.findById(staffId);
      if (!existingStaff) {
        throw this.createError('Staff member not found', 404, 'NotFoundError');
      }

      if (existingStaff.restaurantId.toString() !== restaurantId) {
        throw this.createError('Staff member does not belong to this restaurant', 403, 'AuthorizationError');
      }

      // Check if staff member has active orders
      const activeOrders = await this.orderRepository.findByWaiter(staffId, {
        status: { $in: ['pending', 'confirmed', 'preparing'] }
      });

      if (activeOrders.length > 0) {
        throw this.createError('Cannot delete staff member with active orders', 400, 'ValidationError');
      }

      await this.repository.findByIdAndDelete(staffId);
      return { message: 'Staff member deleted successfully' };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Toggle staff member active status
   * @param {String} staffId - Staff member ID
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Updated staff member
   */
  async toggleStaffStatus(staffId, restaurantId) {
    try {
      const existingStaff = await this.repository.findById(staffId);
      if (!existingStaff) {
        throw this.createError('Staff member not found', 404, 'NotFoundError');
      }

      if (existingStaff.restaurantId.toString() !== restaurantId) {
        throw this.createError('Staff member does not belong to this restaurant', 403, 'AuthorizationError');
      }

      const newStatus = !existingStaff.isActive;
      return await this.repository.updateActiveStatus(staffId, newStatus);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get staff performance metrics
   * @param {String} restaurantId - Restaurant ID
   * @param {String} staffId - Staff member ID (optional)
   * @param {Object} dateRange - Date range for metrics
   * @returns {Promise<Object>} Performance metrics
   */
  async getStaffPerformance(restaurantId, staffId = null, dateRange = {}) {
    try {
      const { startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), endDate = new Date() } = dateRange;
      
      let criteria = { restaurantId, createdAt: { $gte: startDate, $lte: endDate } };
      if (staffId) {
        criteria.waiterId = staffId;
      }

      // Get order statistics by staff
      const performance = await this.orderRepository.model.aggregate([
        { $match: criteria },
        {
          $group: {
            _id: '$waiterId',
            totalOrders: { $sum: 1 },
            totalRevenue: { $sum: '$total' },
            averageOrderValue: { $avg: '$total' },
            completedOrders: {
              $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
            }
          }
        },
        {
          $lookup: {
            from: 'users',
            localField: '_id',
            foreignField: '_id',
            as: 'staff'
          }
        },
        {
          $unwind: '$staff'
        },
        {
          $project: {
            staffId: '$_id',
            staffName: '$staff.name',
            totalOrders: 1,
            totalRevenue: 1,
            averageOrderValue: 1,
            completedOrders: 1,
            completionRate: {
              $multiply: [
                { $divide: ['$completedOrders', '$totalOrders'] },
                100
              ]
            }
          }
        }
      ]);

      return performance;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get staff member by ID
   * @param {String} staffId - Staff member ID
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Staff member
   */
  async getStaffById(staffId, restaurantId) {
    try {
      const staff = await this.repository.findById(staffId, '-password');
      if (!staff) {
        throw this.createError('Staff member not found', 404, 'NotFoundError');
      }

      if (staff.restaurantId.toString() !== restaurantId) {
        throw this.createError('Staff member does not belong to this restaurant', 403, 'AuthorizationError');
      }

      return staff;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get staff schedule
   * @param {String} staffId - Staff member ID
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Staff schedule
   */
  async getStaffSchedule(staffId, restaurantId) {
    try {
      const staff = await this.repository.findById(staffId);
      if (!staff) {
        throw this.createError('Staff member not found', 404, 'NotFoundError');
      }

      if (staff.restaurantId.toString() !== restaurantId) {
        throw this.createError('Staff member does not belong to this restaurant', 403, 'AuthorizationError');
      }

      // Return schedule if it exists in the staff model, otherwise return empty schedule
      return staff.schedule || {
        staffId,
        workDays: [],
        shifts: []
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Update staff schedule
   * @param {String} staffId - Staff member ID
   * @param {Object} scheduleData - Schedule data
   * @param {String} restaurantId - Restaurant ID
   * @returns {Promise<Object>} Updated schedule
   */
  async updateStaffSchedule(staffId, scheduleData, restaurantId) {
    try {
      const staff = await this.repository.findById(staffId);
      if (!staff) {
        throw this.createError('Staff member not found', 404, 'NotFoundError');
      }

      if (staff.restaurantId.toString() !== restaurantId) {
        throw this.createError('Staff member does not belong to this restaurant', 403, 'AuthorizationError');
      }

      // Update the schedule field
      const updatedStaff = await this.repository.findByIdAndUpdate(staffId, {
        schedule: scheduleData
      });

      return updatedStaff.schedule;
    } catch (error) {
      throw this.handleError(error);
    }
  }
}

export default new StaffService();
