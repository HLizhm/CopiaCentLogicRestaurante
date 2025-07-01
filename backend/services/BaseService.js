/**
 * Base Service class that provides common service patterns
 * All specific services should extend this class
 */
class BaseService {
  constructor(repository) {
    this.repository = repository;
  }

  /**
   * Create a new entity
   * @param {Object} data - Entity data
   * @returns {Promise<Object>} Created entity
   */
  async create(data) {
    try {
      return await this.repository.create(data);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get entity by ID
   * @param {String} id - Entity ID
   * @param {String} populate - Fields to populate
   * @returns {Promise<Object>} Entity or null
   */
  async getById(id, populate = '') {
    try {
      return await this.repository.findById(id, populate);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get all entities with optional criteria
   * @param {Object} criteria - Search criteria
   * @param {Object} options - Query options
   * @param {String} populate - Fields to populate
   * @returns {Promise<Array>} Array of entities
   */
  async getAll(criteria = {}, options = {}, populate = '') {
    try {
      return await this.repository.find(criteria, options, populate);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Update entity by ID
   * @param {String} id - Entity ID
   * @param {Object} data - Update data
   * @returns {Promise<Object>} Updated entity
   */
  async update(id, data) {
    try {
      const entity = await this.repository.findByIdAndUpdate(id, data);
      if (!entity) {
        throw new Error(`Entity with id ${id} not found`);
      }
      return entity;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Delete entity by ID
   * @param {String} id - Entity ID
   * @returns {Promise<Object>} Deleted entity
   */
  async delete(id) {
    try {
      const entity = await this.repository.findByIdAndDelete(id);
      if (!entity) {
        throw new Error(`Entity with id ${id} not found`);
      }
      return entity;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Check if entity exists
   * @param {Object} criteria - Search criteria
   * @returns {Promise<Boolean>} True if exists
   */
  async exists(criteria) {
    try {
      return await this.repository.exists(criteria);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Count entities
   * @param {Object} criteria - Search criteria
   * @returns {Promise<Number>} Number of entities
   */
  async count(criteria = {}) {
    try {
      return await this.repository.countDocuments(criteria);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Handle and format errors
   * @param {Error} error - Original error
   * @returns {Error} Formatted error
   */
  handleError(error) {
    // Handle MongoDB validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      const customError = new Error(`Validation Error: ${messages.join(', ')}`);
      customError.statusCode = 400;
      customError.type = 'ValidationError';
      return customError;
    }

    // Handle MongoDB duplicate key errors
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern)[0];
      const customError = new Error(`${field} already exists`);
      customError.statusCode = 400;
      customError.type = 'DuplicateError';
      return customError;
    }

    // Handle MongoDB cast errors
    if (error.name === 'CastError') {
      const customError = new Error(`Invalid ${error.path}: ${error.value}`);
      customError.statusCode = 400;
      customError.type = 'CastError';
      return customError;
    }

    // Handle custom errors with status codes
    if (error.statusCode) {
      return error;
    }

    // Default error handling
    const customError = new Error(error.message || 'Internal Server Error');
    customError.statusCode = 500;
    customError.type = 'InternalError';
    return customError;
  }

  /**
   * Create custom error with status code
   * @param {String} message - Error message
   * @param {Number} statusCode - HTTP status code
   * @param {String} type - Error type
   * @returns {Error} Custom error
   */
  createError(message, statusCode = 500, type = 'CustomError') {
    const error = new Error(message);
    error.statusCode = statusCode;
    error.type = type;
    return error;
  }
}

export default BaseService;
