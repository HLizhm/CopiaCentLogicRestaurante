import mongoose from 'mongoose';

const tableSchema = new mongoose.Schema({
  number: {
    type: Number,
    required: [true, 'Table number is required'],
    min: [1, 'Table number must be positive']
  },
  capacity: {
    type: Number,
    required: [true, 'Table capacity is required'],
    min: [1, 'Table capacity must be at least 1'],
    max: [20, 'Table capacity cannot exceed 20']
  },
  status: {
    type: String,
    enum: {
      values: ['available', 'occupied', 'reserved', 'maintenance'],
      message: '{VALUE} is not a valid table status'
    },
    default: 'available'
  },
  location: {
    type: String,
    trim: true,
    maxlength: [100, 'Location cannot exceed 100 characters']
  },
  restaurantId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Restaurant',
    required: [true, 'Restaurant ID is required']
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
  return this.status === 'reserved' && this.reservationTime && this.reservationTime > new Date();
});

// Virtual for checking if reservation is expired
tableSchema.virtual('isReservationExpired').get(function() {
  return this.status === 'reserved' && this.reservationTime && this.reservationTime <= new Date();
});

// Pre-save middleware to validate table status changes
tableSchema.pre('save', function(next) {
  // If setting to occupied, ensure currentOrder is provided
  if (this.status === 'occupied' && !this.currentOrder) {
    return next(new Error('Current order is required when table status is occupied'));
  }
  
  // If setting to reserved, ensure reservationTime is provided
  if (this.status === 'reserved' && !this.reservationTime) {
    return next(new Error('Reservation time is required when table status is reserved'));
  }
  
  // Clear currentOrder when not occupied
  if (this.status !== 'occupied') {
    this.currentOrder = null;
  }
  
  // Clear reservation data when not reserved
  if (this.status !== 'reserved') {
    this.reservationTime = null;
    this.reservationCustomer = {};
  }
  
  next();
});

// Static method to find available tables
tableSchema.statics.findAvailable = function(restaurantId, capacity = null) {
  const query = {
    restaurantId,
    status: 'available'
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
  return this.status === 'available';
};

// Instance method to check if table can be occupied
tableSchema.methods.canOccupy = function() {
  return this.status === 'available' || this.status === 'reserved';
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
 *           enum: [available, occupied, reserved, maintenance]
 *           default: available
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
