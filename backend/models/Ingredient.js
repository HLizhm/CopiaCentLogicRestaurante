import mongoose from 'mongoose';

const ingredientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  description: {
    type: String,
    maxlength: 300
  },
  category: {
    type: String,
    required: true,
    enum: [
      'proteina', 'verdura', 'fruta', 'grano', 'lacteo', 'especia', 'salsa', 
      'aceite', 'frutos_secos', 'mariscos', 'carne', 'hierba', 'bebida', 'guarnicion'
    ]
  },
  basePrice: {
    type: Number,
    required: true,
    min: 0
  },
  unit: {
    type: String,
    required: true,
    enum: ['gramo', 'kg', 'pieza', 'ml', 'litro', 'taza', 'cucharada', 'cucharadita', 'rebanada']
  },
  allergens: [{
    type: String,
    enum: [
      'gluten', 'lacteo', 'huevos', 'pescado', 'mariscos', 'frutos_secos', 
      'cacahuetes', 'soja', 'sesamo', 'mostaza', 'apio', 'lupino'
    ]
  }],
  nutritionalInfo: {
    calories: {
      type: Number,
      min: 0,
      default: 0
    },
    protein: {
      type: Number,
      min: 0,
      default: 0
    },
    carbs: {
      type: Number,
      min: 0,
      default: 0
    },
    fat: {
      type: Number,
      min: 0,
      default: 0
    },
    fiber: {
      type: Number,
      min: 0,
      default: 0
    },
    sugar: {
      type: Number,
      min: 0,
      default: 0
    }
  },
  stockQuantity: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  minStockLevel: {
    type: Number,
    required: true,
    min: 0,
    default: 10
  },
  maxStockLevel: {
    type: Number,
    min: 0
  },
  supplier: {
    name: String,
    contact: String,
    email: String
  },
  image: {
    type: String
  },
  restaurantId: {
    type: mongoose.Schema.ObjectId,
    ref: 'Restaurant',
    required: true
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

ingredientSchema.index({ restaurantId: 1, category: 1 });
ingredientSchema.index({ restaurantId: 1, isAvailable: 1 });
ingredientSchema.index({ restaurantId: 1, stockQuantity: 1 });

ingredientSchema.virtual('isLowStock').get(function() {
  return this.stockQuantity <= this.minStockLevel;
});

ingredientSchema.virtual('isOutOfStock').get(function() {
  return this.stockQuantity === 0;
});

ingredientSchema.pre('save', function(next) {
  if (this.stockQuantity === 0) {
    this.isAvailable = false;
  }
  next();
});

export default mongoose.model('Ingredient', ingredientSchema);