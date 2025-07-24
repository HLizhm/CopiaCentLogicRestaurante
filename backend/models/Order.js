import mongoose from 'mongoose';

/**
 * @swagger
 * components:
 *   schemas:
 *     Order:
 *       type: object
 *       required:
 *         - tableNumber
 *         - items
 *         - status
 *       properties:
 *         id:
 *           type: string
 *           description: The auto-generated id of the order
 *         orderNumber:
 *           type: string
 *           description: The order number
 *         tableNumber:
 *           type: number
 *           description: The table number
 *         waiterId:
 *           type: string
 *           description: The waiter assigned to this order
 *         items:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               menuItem:
 *                 type: string
 *                 description: Menu item ID
 *               quantity:
 *                 type: number
 *               specialInstructions:
 *                 type: string
 *               price:
 *                 type: number
 *         status:
 *           type: string
 *           enum: [pendiente, preparando, listo, servido, cancelado]
 *         totalAmount:
 *           type: number
 *         isPaid:
 *           type: boolean
 */

const orderItemSchema = new mongoose.Schema({
  menuItem: {
    type: mongoose.Schema.ObjectId,
    ref: 'MenuItem',
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 1
  },
  price: {
    type: Number,
    required: true
  },
  specialInstructions: {
    type: String,
    maxlength: [200, 'Las instrucciones especiales no pueden tener más de 200 caracteres']
  },
  status: {
    type: String,
    enum: ['pendiente', 'preparando', 'listo', 'servido'],
    default: 'pendiente'
  }
});

const orderSchema = new mongoose.Schema({
  orderNumber: {
    type: String,
    unique: true,
    required: true
  },
  restaurantId: {
    type: mongoose.Schema.ObjectId,
    ref: 'Restaurant',
    required: true
  },
  tableNumber: {
    type: Number,
    required: [true, 'Por favor especifique un número de mesa']
  },
  waiterId: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  items: [orderItemSchema],
  status: {
    type: String,
    enum: ['pendiente', 'preparando', 'listo', 'servido', 'cancelado'],
    default: 'pendiente'
  },
  subtotal: {
    type: Number,
    required: true,
    default: 0
  },
  tax: {
    type: Number,
    default: 0
  },
  total: {
    type: Number,
    required: true,
    default: 0
  },
  paymentMethod: {
    type: String,
    enum: ['efectivo', 'tarjeta', 'movil'],
    default: 'efectivo'
  },
  isPaid: {
    type: Boolean,
    default: false
  },
  paidAt: {
    type: Date
  },
  notes: {
    type: String,
    maxlength: [500, 'Las notas no pueden tener más de 500 caracteres']
  }
}, {
  timestamps: true
});

// Generate order number before saving
orderSchema.pre('save', async function(next) {
  if (this.isNew) {
    const count = await mongoose.model('Order').countDocuments();
    this.orderNumber = `ORD-${Date.now()}-${count + 1}`;
  }
  next();
});

// Calculate totals before saving
orderSchema.pre('save', function(next) {
  this.subtotal = this.items.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);
  
  this.tax = this.subtotal * 0.1; // 10% tax rate (should come from restaurant settings)
  this.total = this.subtotal + this.tax;
  
  next();
});

export default mongoose.model('Order', orderSchema);
