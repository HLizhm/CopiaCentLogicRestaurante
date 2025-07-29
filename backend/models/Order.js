import mongoose from 'mongoose';

// Esquema para modificaciones personalizadas de ingredientes en elementos de orden
const customIngredientSchema = new mongoose.Schema({
  ingredient: {
    type: mongoose.Schema.ObjectId,
    ref: 'Ingredient',
    required: true
  },
  action: {
    type: String,
    enum: ['agregar', 'quitar', 'sustituir', 'extra'],
    required: true
  },
  quantity: {
    type: Number,
    min: 0,
    default: 1
  },
  substituteWith: {
    type: mongoose.Schema.ObjectId,
    ref: 'Ingredient'
  },
  priceAdjustment: {
    type: Number,
    default: 0
  },
  notes: {
    type: String,
    maxlength: [100, 'Las notas no pueden tener más de 100 caracteres']
  }
});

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
  basePrice: {
    type: Number,
    required: true
  },
  finalPrice: {
    type: Number,
    required: true
  },
  customIngredients: [customIngredientSchema],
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
    required: [true, 'Por favor especifica un número de mesa']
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
    return total + (item.finalPrice * item.quantity);
  }, 0);
  
  this.tax = this.subtotal * 0.1; // 10% tax rate (should come from restaurant settings)
  this.total = this.subtotal + this.tax;
  
  next();
});

// Method to calculate item price with customizations
orderSchema.methods.calculateItemPrice = function(basePrice, customIngredients = []) {
  let priceAdjustment = 0;
  
  customIngredients.forEach(custom => {
    if (custom.priceAdjustment) {
      priceAdjustment += custom.priceAdjustment * custom.quantity;
    }
  });
  
  return Math.round((basePrice + priceAdjustment) * 100) / 100;
};

export default mongoose.model('Order', orderSchema);