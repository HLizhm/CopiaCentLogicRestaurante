import BaseService from './BaseService.js';
import UserRepository from '../repositories/UserRepository.js';
import OrderRepository from '../repositories/OrderRepository.js';

/**
 * Servicio de Personal
 * Maneja la lógica de negocio de gestión de personal
 */
class StaffService extends BaseService {
  constructor() {
    super(UserRepository);
    this.orderRepository = OrderRepository;
  }

  /**
   * Obtener miembros del personal para un restaurante
   * @param {String} restaurantId - ID del restaurante
   * @param {Object} filters - Filtros opcionales
   * @returns {Promise<Array>} Array de miembros del personal
   */
  async getStaff(restaurantId, filters = {}) {
    try {
      const criteria = { 
        restaurantId,
        role: { $in: ['cajero', 'mesero'] },
        ...filters
      };
      
      return await this.repository.find(criteria, {}, '', '-password');
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Crear nuevo miembro del personal
   * @param {Object} staffData - Datos del miembro del personal
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Object>} Miembro del personal creado
   */
  async createStaff(staffData, restaurantId) {
    try {
      const { name, email, password, role } = staffData;

      this._validateStaffRole(role);

      const existingUser = await this.repository.findByEmail(email);
      if (existingUser) {
        throw this.createError('Ya existe un usuario con este correo electrónico', 400, 'DuplicateError');
      }

      const staffMember = await this.repository.create({
        name,
        email,
        password,
        role,
        restaurantId
      });

      const { password: _, ...staffWithoutPassword } = staffMember.toObject();
      return staffWithoutPassword;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Actualizar miembro del personal
   * @param {String} staffId - ID del miembro del personal
   * @param {Object} updateData - Datos de actualización
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Object>} Miembro del personal actualizado
   */
  async updateStaff(staffId, updateData, restaurantId) {
    try {
      const { password, restaurantId: _, ...allowedUpdates } = updateData;

      const existingStaff = await this.repository.findById(staffId);
      if (!existingStaff) {
        throw this.createError('Miembro del personal no encontrado', 404, 'NotFoundError');
      }

      if (existingStaff.restaurantId.toString() !== restaurantId) {
        throw this.createError('El miembro del personal no pertenece a este restaurante', 403, 'AuthorizationError');
      }

      if (allowedUpdates.role) {
        this._validateStaffRole(allowedUpdates.role);
      }

      if (allowedUpdates.email) {
        const emailExists = await this.repository.findByEmail(allowedUpdates.email);
        if (emailExists && emailExists._id.toString() !== staffId) {
          throw this.createError('El correo electrónico ya existe', 400, 'DuplicateError');
        }
      }

      const updatedStaff = await this.repository.findByIdAndUpdate(staffId, allowedUpdates, '-password');
      return updatedStaff;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Eliminar miembro del personal
   * @param {String} staffId - ID del miembro del personal
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Object>} Mensaje de éxito
   */
  async deleteStaff(staffId, restaurantId) {
    try {
      const existingStaff = await this.repository.findById(staffId);
      if (!existingStaff) {
        throw this.createError('Miembro del personal no encontrado', 404, 'NotFoundError');
      }

      if (existingStaff.restaurantId.toString() !== restaurantId) {
        throw this.createError('El miembro del personal no pertenece a este restaurante', 403, 'AuthorizationError');
      }

      const activeOrders = await this.orderRepository.findByWaiter(staffId, {
        status: { $in: ['pendiente', 'confirmado', 'preparando'] }
      });

      if (activeOrders.length > 0) {
        throw this.createError('No se puede eliminar un miembro del personal con órdenes activas', 400, 'ValidationError');
      }

      await this.repository.findByIdAndDelete(staffId);
      return { message: 'Miembro del personal eliminado exitosamente' };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Alternar estado activo del miembro del personal
   * @param {String} staffId - ID del miembro del personal
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Object>} Miembro del personal actualizado
   */
  async toggleStaffStatus(staffId, restaurantId) {
    try {
      const existingStaff = await this.repository.findById(staffId);
      if (!existingStaff) {
        throw this.createError('Miembro del personal no encontrado', 404, 'NotFoundError');
      }

      if (existingStaff.restaurantId.toString() !== restaurantId) {
        throw this.createError('El miembro del personal no pertenece a este restaurante', 403, 'AuthorizationError');
      }

      const newStatus = !existingStaff.isActive;
      return await this.repository.updateActiveStatus(staffId, newStatus);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Obtener métricas de rendimiento del personal
   * @param {String} restaurantId - ID del restaurante
   * @param {String} staffId - ID del miembro del personal (opcional)
   * @param {Object} dateRange - Rango de fechas para las métricas
   * @returns {Promise<Object>} Métricas de rendimiento
   */
  async getStaffPerformance(restaurantId, staffId = null, dateRange = {}) {
    try {
      const { startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), endDate = new Date() } = dateRange;
      
      let criteria = { restaurantId, createdAt: { $gte: startDate, $lte: endDate } };
      if (staffId) {
        criteria.waiterId = staffId;
      }

      const performance = await this.orderRepository.model.aggregate([
        { $match: criteria },
        {
          $group: {
            _id: '$waiterId',
            totalOrders: { $sum: 1 },
            totalRevenue: { $sum: '$total' },
            averageOrderValue: { $avg: '$total' },
            completedOrders: {
              $sum: { $cond: [{ $eq: ['$status', 'completado'] }, 1, 0] }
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
   * Obtener miembro del personal por ID
   * @param {String} staffId - ID del miembro del personal
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Object>} Miembro del personal
   */
  async getStaffById(staffId, restaurantId) {
    try {
      const staff = await this.repository.findById(staffId, '-password');
      if (!staff) {
        throw this.createError('Miembro del personal no encontrado', 404, 'NotFoundError');
      }

      if (staff.restaurantId.toString() !== restaurantId) {
        throw this.createError('El miembro del personal no pertenece a este restaurante', 403, 'AuthorizationError');
      }

      return staff;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Obtener horario del personal
   * @param {String} staffId - ID del miembro del personal
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Object>} Horario del personal
   */
  async getStaffSchedule(staffId, restaurantId) {
    try {
      const staff = await this.repository.findById(staffId);
      if (!staff) {
        throw this.createError('Miembro del personal no encontrado', 404, 'NotFoundError');
      }

      if (staff.restaurantId.toString() !== restaurantId) {
        throw this.createError('El miembro del personal no pertenece a este restaurante', 403, 'AuthorizationError');
      }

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
   * Actualizar horario del personal
   * @param {String} staffId - ID del miembro del personal
   * @param {Object} scheduleData - Datos del horario
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Object>} Horario actualizado
   */
  async updateStaffSchedule(staffId, scheduleData, restaurantId) {
    try {
      const staff = await this.repository.findById(staffId);
      if (!staff) {
        throw this.createError('Miembro del personal no encontrado', 404, 'NotFoundError');
      }

      if (staff.restaurantId.toString() !== restaurantId) {
        throw this.createError('El miembro del personal no pertenece a este restaurante', 403, 'AuthorizationError');
      }

      const updatedStaff = await this.repository.findByIdAndUpdate(staffId, {
        schedule: scheduleData
      });

      return updatedStaff.schedule;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Validar rol de personal
   * @param {String} role - Rol a validar
   * @throws {ValidationError} Si el rol no es válido para personal
   * @private
   */
  _validateStaffRole(role) {
    const validStaffRoles = ['cajero', 'mesero'];
    if (!validStaffRoles.includes(role)) {
      throw this.createError(
        `Rol inválido. Los roles válidos para personal son: ${validStaffRoles.join(', ')}`,
        400,
        'ValidationError'
      );
    }
  }

  /**
   * Validar estado de orden
   * @param {String} orderStatus - Estado de orden a validar
   * @throws {ValidationError} Si el estado no es válido
   * @private
   */
  _validateOrderStatus(orderStatus) {
    const validStatuses = ['pendiente', 'confirmado', 'preparando', 'listo', 'servido', 'cancelado', 'completado'];
    if (!validStatuses.includes(orderStatus)) {
      throw this.createError(
        `Estado de orden inválido. Los estados válidos son: ${validStatuses.join(', ')}`,
        400,
        'ValidationError'
      );
    }
  }
}

export default new StaffService();
