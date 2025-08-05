import BaseRepository from './BaseRepository.js';
import User from '../models/User.js';

/**
 * Repositorio de Usuarios
 * Maneja todas las operaciones de base de datos relacionadas con usuarios
 */
class UserRepository extends BaseRepository {
  constructor() {
    super(User);
  }

  /**
   * Busca un usuario por email
   * @param {String} email - Email del usuario
   * @returns {Promise<Object|null>} Documento del usuario o null
   */
  async findByEmail(email) {
    return await this.model.findOne({ email });
  }

  /**
   * Busca miembros del personal por ID de restaurante
   * @param {String} restaurantId - ID del restaurante
   * @param {Array} roles - Array de roles a filtrar
   * @returns {Promise<Array>} Array de miembros del personal
   */
  async findStaffByRestaurant(restaurantId, roles = ['cajero', 'mesero']) {
    return await this.model.find({
      restaurantId,
      role: { $in: roles }
    }).select('-password');
  }

  /**
   * Cuenta el personal activo por ID de restaurante
   * @param {String} restaurantId - ID del restaurante
   * @param {Array} roles - Array de roles a filtrar
   * @returns {Promise<Number>} Número de personal activo
   */
  async countActiveStaffByRestaurant(restaurantId, roles = ['cajero', 'mesero']) {
    return await this.model.countDocuments({
      restaurantId,
      isActive: true,
      role: { $in: roles }
    });
  }

  /**
   * Busca meseros por ID de restaurante
   * @param {String} restaurantId - ID del restaurante
   * @returns {Promise<Array>} Array de meseros
   */
  async findWaitersByRestaurant(restaurantId) {
    return await this.model.find({
      restaurantId,
      role: 'mesero',
      isActive: true
    }).select('name');
  }

  /**
   * Actualiza la contraseña del usuario
   * @param {String} userId - ID del usuario
   * @param {String} newPassword - Nueva contraseña (será hasheada)
   * @returns {Promise<Object|null>} Usuario actualizado o null
   */
  async updatePassword(userId, newPassword) {
    const user = await this.model.findById(userId);
    if (!user) return null;
    
    user.password = newPassword;
    return await user.save();
  }

  /**
   * Activa/Desactiva usuario
   * @param {String} userId - ID del usuario
   * @param {Boolean} isActive - Estado activo
   * @returns {Promise<Object|null>} Usuario actualizado o null
   */
  async updateActiveStatus(userId, isActive) {
    return await this.model.findByIdAndUpdate(
      userId,
      { isActive },
      { new: true, runValidators: true }
    ).select('-password');
  }

  /**
   * Busca usuarios por restaurante y rol
   * @param {String} restaurantId - ID del restaurante
   * @param {String} role - Rol del usuario
   * @param {Boolean} activeOnly - Filtrar solo usuarios activos
   * @returns {Promise<Array>} Array de usuarios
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
