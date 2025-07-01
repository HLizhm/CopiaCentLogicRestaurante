import mongoose from 'mongoose';

/**
 * Base Repository class that provides common CRUD operations
 * All specific repositories should extend this class
 */
class BaseRepository {
  constructor(model) {
    this.model = model;
  }

  /**
   * Validate if a string is a valid MongoDB ObjectId
   * @param {String} id - The ID to validate
   * @returns {Boolean} True if valid ObjectId, false otherwise
   */
  isValidObjectId(id) {
    return mongoose.Types.ObjectId.isValid(id) && (String(new mongoose.Types.ObjectId(id)) === id);
  }

  /**
   * Create a new document
   * @param {Object} data - The data to create
   * @returns {Promise<Object>} Created document
   */
  async create(data) {
    return await this.model.create(data);
  }

  /**
   * Find a document by ID
   * @param {String} id - Document ID
   * @param {String} populate - Fields to populate
   * @returns {Promise<Object|null>} Found document or null
   */
  async findById(id, populate = '') {
    // Validate ObjectId format
    if (!this.isValidObjectId(id)) {
      return null; // Return null for invalid ObjectId instead of throwing error
    }
    
    let query = this.model.findById(id);
    if (populate) {
      query = query.populate(populate);
    }
    return await query;
  }

  /**
   * Find one document by criteria
   * @param {Object} criteria - Search criteria
   * @param {String} populate - Fields to populate
   * @returns {Query} Mongoose Query object
   */
  findOne(criteria, populate = '') {
    let query = this.model.findOne(criteria);
    if (populate) {
      query = query.populate(populate);
    }
    return query;
  }

  /**
   * Find multiple documents
   * @param {Object} criteria - Search criteria
   * @param {Object} options - Query options (sort, limit, skip, etc.)
   * @param {String} populate - Fields to populate
   * @returns {Promise<Array>} Array of documents
   */
  async find(criteria = {}, options = {}, populate = '') {
    let query = this.model.find(criteria);
    
    if (populate) {
      query = query.populate(populate);
    }
    
    if (options.sort) {
      query = query.sort(options.sort);
    }
    
    if (options.limit) {
      query = query.limit(options.limit);
    }
    
    if (options.skip) {
      query = query.skip(options.skip);
    }
    
    if (options.select) {
      query = query.select(options.select);
    }
    
    return await query;
  }

  /**
   * Update a document by ID
   * @param {String} id - Document ID
   * @param {Object} data - Update data
   * @param {Object} options - Update options
   * @returns {Promise<Object|null>} Updated document or null
   */
  async findByIdAndUpdate(id, data, options = { new: true, runValidators: true }) {
    // Validate ObjectId format
    if (!this.isValidObjectId(id)) {
      return null; // Return null for invalid ObjectId instead of throwing error
    }
    
    return await this.model.findByIdAndUpdate(id, data, options);
  }

  /**
   * Update one document by criteria
   * @param {Object} criteria - Search criteria
   * @param {Object} data - Update data
   * @param {Object} options - Update options
   * @returns {Promise<Object|null>} Updated document or null
   */
  async findOneAndUpdate(criteria, data, options = { new: true, runValidators: true }) {
    return await this.model.findOneAndUpdate(criteria, data, options);
  }

  /**
   * Delete a document by ID
   * @param {String} id - Document ID
   * @returns {Promise<Object|null>} Deleted document or null
   */
  async findByIdAndDelete(id) {
    // Validate ObjectId format
    if (!this.isValidObjectId(id)) {
      return null; // Return null for invalid ObjectId instead of throwing error
    }
    
    return await this.model.findByIdAndDelete(id);
  }

  /**
   * Delete one document by criteria
   * @param {Object} criteria - Search criteria
   * @returns {Promise<Object|null>} Deleted document or null
   */
  async findOneAndDelete(criteria) {
    return await this.model.findOneAndDelete(criteria);
  }

  /**
   * Count documents
   * @param {Object} criteria - Search criteria
   * @returns {Promise<Number>} Number of documents
   */
  async countDocuments(criteria = {}) {
    return await this.model.countDocuments(criteria);
  }

  /**
   * Check if document exists
   * @param {Object} criteria - Search criteria
   * @returns {Promise<Boolean>} True if exists, false otherwise
   */
  async exists(criteria) {
    const count = await this.countDocuments(criteria);
    return count > 0;
  }

  /**
   * Aggregate data
   * @param {Array} pipeline - Aggregation pipeline
   * @returns {Promise<Array>} Aggregation result
   */
  async aggregate(pipeline) {
    return await this.model.aggregate(pipeline);
  }
}

export default BaseRepository;
