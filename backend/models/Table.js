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
    enum: {
      values: ['interior', 'exterior', 'privado'],
      message: '{VALUE} no es una ubicación válida'
    },
    default: 'interior',
    trim: true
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
  // If setting to ocupada, ensure currentOrder is provided
  if (this.status === 'ocupada' && !this.currentOrder) {
    return next(new Error('Se requiere una orden actual cuando el estado de la mesa es ocupada'));
  }
  
  // If setting to reservada, ensure reservationTime is provided
  if (this.status === 'reservada' && !this.reservationTime) {
    return next(new Error('Se requiere hora de reserva cuando el estado de la mesa es reservada'));
  }
  
  // Clear currentOrder when not ocupada
  if (this.status !== 'ocupada') {
    this.currentOrder = null;
  }
  
  // Clear reservation data when not reservada
  if (this.status !== 'reservada') {
    this.reservationTime = null;
    this.reservationCustomer = {};
  }
  
  next();
});

// Static method to find disponible tables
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

// Instance method to check if table can be reservada
tableSchema.methods.canReserve = function() {
  return this.status === 'disponible';
};

// Instance method to check if table can be ocupada
tableSchema.methods.canOccupy = function() {
  return this.status === 'disponible' || this.status === 'reservada';
};

const Table = mongoose.model('Table', tableSchema);

export default Table;