/**
 * Clase base de servicio que proporciona patrones comunes de servicio
 * Todos los servicios específicos deben extender esta clase
 */
class BaseService {
  constructor(repository) {
    this.repository = repository;
  }

  /**
   * Crear una nueva entidad
   * @param {Object} data - Datos de la entidad
   * @returns {Promise<Object>} Entidad creada
   */
  async create(data) {
    try {
      return await this.repository.create(data);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Obtener entidad por ID
   * @param {String} id - ID de la entidad
   * @param {String} populate - Campos a poblar
   * @returns {Promise<Object>} Entidad o null
   */
  async getById(id, populate = '') {
    try {
      return await this.repository.findById(id, populate);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Obtener todas las entidades con criterios opcionales
   * @param {Object} criteria - Criterios de búsqueda
   * @param {Object} options - Opciones de consulta
   * @param {String} populate - Campos a poblar
   * @returns {Promise<Array>} Array de entidades
   */
  async getAll(criteria = {}, options = {}, populate = '') {
    try {
      return await this.repository.find(criteria, options, populate);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Actualizar entidad por ID
   * @param {String} id - ID de la entidad
   * @param {Object} data - Datos de actualización
   * @returns {Promise<Object>} Entidad actualizada
   */
  async update(id, data) {
    try {
      const entity = await this.repository.findByIdAndUpdate(id, data);
      if (!entity) {
        throw new Error(`Entidad con id ${id} no encontrada`);
      }
      return entity;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Eliminar entidad por ID
   * @param {String} id - ID de la entidad
   * @returns {Promise<Object>} Entidad eliminada
   */
  async delete(id) {
    try {
      const entity = await this.repository.findByIdAndDelete(id);
      if (!entity) {
        throw new Error(`Entidad con id ${id} no encontrada`);
      }
      return entity;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Verificar si la entidad existe
   * @param {Object} criteria - Criterios de búsqueda
   * @returns {Promise<Boolean>} True si existe
   */
  async exists(criteria) {
    try {
      return await this.repository.exists(criteria);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Contar entidades
   * @param {Object} criteria - Criterios de búsqueda
   * @returns {Promise<Number>} Número de entidades
   */
  async count(criteria = {}) {
    try {
      return await this.repository.countDocuments(criteria);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Manejar y formatear errores
   * @param {Error} error - Error original
   * @returns {Error} Error formateado
   */
  handleError(error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      const customError = new Error(`Error de validación: ${messages.join(', ')}`);
      customError.statusCode = 400;
      customError.type = 'ValidationError';
      return customError;
    }

    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern)[0];
      const customError = new Error(`${field} ya existe`);
      customError.statusCode = 400;
      customError.type = 'DuplicateError';
      return customError;
    }

    if (error.name === 'CastError') {
      const customError = new Error(`${error.path} inválido: ${error.value}`);
      customError.statusCode = 400;
      customError.type = 'CastError';
      return customError;
    }

    if (error.statusCode) {
      return error;
    }

    const customError = new Error(error.message || 'Error interno del servidor');
    customError.statusCode = 500;
    customError.type = 'InternalError';
    return customError;
  }

  /**
   * Crear error personalizado con código de estado
   * @param {String} message - Mensaje de error
   * @param {Number} statusCode - Código de estado HTTP
   * @param {String} type - Tipo de error
   * @returns {Error} Error personalizado
   */
  createError(message, statusCode = 500, type = 'CustomError') {
    const error = new Error(message);
    error.statusCode = statusCode;
    error.type = type;
    return error;
  }
}

export default BaseService;
