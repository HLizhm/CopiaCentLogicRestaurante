import mongoose from 'mongoose';

const tableSchema = new mongoose.Schema({
  number: {
    type: Number,
    required: [true, 'El número de mesa es requerido'],
    min: [1, 'El número de mesa debe ser positivo']
  },
  capacity: {
    type: Number,
    required: [true, 'La capacidad de la mesa es requerida'],
    min: [1, 'La capacidad de la mesa debe ser al menos 1'],
    max: [20, 'La capacidad de la mesa no puede exceder 20']
  },
  status: {
    type: String,
    enum: {
      values: ['disponible', 'ocupada', 'reservada', 'mantenimiento'],
      message: '{VALUE} no es un estado de mesa válido'
    },
    default: 'disponible'
  },
  location: {
    type: String,
    trim: true,
    maxlength: [100, 'La ubicación no puede exceder 100 caracteres']
  },
  restaurantId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Restaurant',
    required: [true, 'El ID del restaurante es requerido']
  },
  currentOrder: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    default: null
  },
  reservationTime: {
    type: Date,
    default: null
  },
  reservationCustomer: {
    name: {
      type: String,
      trim: true
    },
    phone: {
      type: String,
      trim: true
    },
    email: {
      type: String,
      trim: true,
      lowercase: true
    },
    partySize: {
      type: Number,
      min: 1
    }
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Compound index to ensure unique table numbers per restaurant
tableSchema.index({ number: 1, restaurantId: 1 }, { unique: true });

// Index for efficient status queries
tableSchema.index({ restaurantId: 1, status: 1 });

// Virtual for checking if table is currently reserved
tableSchema.virtual('isReserved').get(function() {
  return this.status === 'reservada' && this.reservationTime && this.reservationTime > new Date();
});

// Virtual for checking if reservation is expired
tableSchema.virtual('isReservationExpired').get(function() {
  return this.status === 'reservada' && this.reservationTime && this.reservationTime <= new Date();
});

// Pre-save middleware to validate table status changes
tableSchema.pre('save', function(next) {
  // If setting to occupied, ensure currentOrder is provided
  if (this.status === 'ocupada' && !this.currentOrder) {
    return next(new Error('Se requiere una orden actual cuando el estado de la mesa es ocupada'));
  }
  
  // If setting to reserved, ensure reservationTime is provided
  if (this.status === 'reservada' && !this.reservationTime) {
    return next(new Error('Se requiere hora de reserva cuando el estado de la mesa es reservada'));
  }
  
  // Clear currentOrder when not occupied
  if (this.status !== 'ocupada') {
    this.currentOrder = null;
  }
  
  // Clear reservation data when not reserved
  if (this.status !== 'reservada') {
    this.reservationTime = null;
    this.reservationCustomer = {};
  }
  
  next();
});

// Static method to find available tables
tableSchema.statics.findAvailable = function(restaurantId, capacity = null) {
  const query = {
    restaurantId,
    status: 'disponible'
  };
  
  if (capacity) {
    query.capacity = { $gte: capacity };
  }
  
  return this.find(query).sort({ number: 1 });
};

// Static method to get table summary for restaurant
tableSchema.statics.getTableSummary = function(restaurantId) {
  return this.aggregate([
    { $match: { restaurantId: mongoose.Types.ObjectId(restaurantId) } },
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 },
        tables: { $push: '$number' }
      }
    },
    {
      $group: {
        _id: null,
        total: { $sum: '$count' },
        byStatus: {
          $push: {
            status: '$_id',
            count: '$count',
            tables: '$tables'
          }
        }
      }
    }
  ]);
};

// Instance method to check if table can be reserved
tableSchema.methods.canReserve = function() {
  return this.status === 'disponible';
};

// Instance method to check if table can be occupied
tableSchema.methods.canOccupy = function() {
  return this.status === 'disponible' || this.status === 'reservada';
};

/**
 * @swagger
 * components:
 *   schemas:
 *     Table:
 *       type: object
 *       required:
 *         - number
 *         - capacity
 *         - restaurantId
 *       properties:
 *         _id:
 *           type: string
 *           description: Auto-generated table ID
 *         number:
 *           type: integer
 *           minimum: 1
 *           description: Table number (unique per restaurant)
 *         capacity:
 *           type: integer
 *           minimum: 1
 *           maximum: 20
 *           description: Maximum seating capacity
 *         status:
 *           type: string
 *           enum: [disponible, ocupada, reservada, mantenimiento]
 *           default: disponible
 *           description: Current table status
 *         location:
 *           type: string
 *           maxLength: 100
 *           description: Table location within restaurant
 *         restaurantId:
 *           type: string
 *           description: ID of the restaurant this table belongs to
 *         currentOrder:
 *           type: string
 *           description: ID of current order if table is occupied
 *         reservationTime:
 *           type: string
 *           format: date-time
 *           description: Reservation date and time
 *         reservationCustomer:
 *           type: object
 *           properties:
 *             name:
 *               type: string
 *               description: Customer name for reservation
 *             phone:
 *               type: string
 *               description: Customer phone number
 *             email:
 *               type: string
 *               format: email
 *               description: Customer email
 *             partySize:
 *               type: integer
 *               minimum: 1
 *               description: Number of people in party
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Table creation timestamp
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           description: Last update timestamp
 *       example:
 *         _id: "64f8b4c2e1234567890abcdef"
 *         number: 5
 *         capacity: 4
 *         status: "available"
 *         location: "Main Floor - Window"
 *         restaurantId: "64f8b4c2e1234567890abcde0"
 */

const Table = mongoose.model('Table', tableSchema);

export default Table;
