import mongoose from 'mongoose';

/**
 * Clase base de Repository que proporciona operaciones CRUD comunes
 * Todos los repositorios específicos deben extender esta clase
 */
class BaseRepository {
  constructor(model) {
    this.model = model;
  }

  /**
   * Valida si una cadena es un ObjectId válido de MongoDB
   * @param {String} id - El ID a validar
   * @returns {Boolean} True si es un ObjectId válido, false en caso contrario
   */
  isValidObjectId(id) {
    return mongoose.Types.ObjectId.isValid(id) && (String(new mongoose.Types.ObjectId(id)) === id);
  }

  /**
   * Crea un nuevo documento
   * @param {Object} data - Los datos a crear
   * @returns {Promise<Object>} Documento creado
   */
  async create(data) {
    return await this.model.create(data);
  }

  /**
   * Busca un documento por ID
   * @param {String} id - ID del documento
   * @param {String} populate - Campos a poblar
   * @returns {Promise<Object|null>} Documento encontrado o null
   */
  async findById(id, populate = '') {
    if (!this.isValidObjectId(id)) {
      return null;
    }
    
    let query = this.model.findById(id);
    if (populate) {
      query = query.populate(populate);
    }
    return await query;
  }

  /**
   * Busca un documento por criterios
   * @param {Object} criteria - Criterios de búsqueda
   * @param {String} populate - Campos a poblar
   * @returns {Query} Objeto Query de Mongoose
   */
  findOne(criteria, populate = '') {
    let query = this.model.findOne(criteria);
    if (populate) {
      query = query.populate(populate);
    }
    return query;
  }

  /**
   * Busca múltiples documentos
   * @param {Object} criteria - Criterios de búsqueda
   * @param {Object} options - Opciones de consulta (sort, limit, skip, etc.)
   * @param {String} populate - Campos a poblar
   * @returns {Promise<Array>} Array de documentos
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
   * Actualiza un documento por ID
   * @param {String} id - ID del documento
   * @param {Object} data - Datos de actualización
   * @param {Object} options - Opciones de actualización
   * @returns {Promise<Object|null>} Documento actualizado o null
   */
  async findByIdAndUpdate(id, data, options = { new: true, runValidators: true }) {
    if (!this.isValidObjectId(id)) {
      return null;
    }
    
    return await this.model.findByIdAndUpdate(id, data, options);
  }

  /**
   * Actualiza un documento por criterios
   * @param {Object} criteria - Criterios de búsqueda
   * @param {Object} data - Datos de actualización
   * @param {Object} options - Opciones de actualización
   * @returns {Promise<Object|null>} Documento actualizado o null
   */
  async findOneAndUpdate(criteria, data, options = { new: true, runValidators: true }) {
    return await this.model.findOneAndUpdate(criteria, data, options);
  }

  /**
   * Elimina un documento por ID
   * @param {String} id - ID del documento
   * @returns {Promise<Object|null>} Documento eliminado o null
   */
  async findByIdAndDelete(id) {
    if (!this.isValidObjectId(id)) {
      return null;
    }
    
    return await this.model.findByIdAndDelete(id);
  }

  /**
   * Elimina un documento por criterios
   * @param {Object} criteria - Criterios de búsqueda
   * @returns {Promise<Object|null>} Documento eliminado o null
   */
  async findOneAndDelete(criteria) {
    return await this.model.findOneAndDelete(criteria);
  }

  /**
   * Cuenta documentos
   * @param {Object} criteria - Criterios de búsqueda
   * @returns {Promise<Number>} Número de documentos
   */
  async countDocuments(criteria = {}) {
    return await this.model.countDocuments(criteria);
  }

  /**
   * Verifica si existe un documento
   * @param {Object} criteria - Criterios de búsqueda
   * @returns {Promise<Boolean>} True si existe, false en caso contrario
   */
  async exists(criteria) {
    const count = await this.countDocuments(criteria);
    return count > 0;
  }

  /**
   * Agrega datos
   * @param {Array} pipeline - Pipeline de agregación
   * @returns {Promise<Array>} Resultado de la agregación
   */
  async aggregate(pipeline) {
    return await this.model.aggregate(pipeline);
  }
}

export default BaseRepository;
