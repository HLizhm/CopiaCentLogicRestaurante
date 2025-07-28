import mongoose from 'mongoose';

// Esquema para ingredientes individuales en un elemento del menú
const menuItemIngredientSchema = new mongoose.Schema({
  ingredient: {
    type: mongoose.Schema.ObjectId,
    ref: 'Ingredient',
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 0
  },
  isOptional: {
    type: Boolean,
    default: false
  },
  isSubstitutable: {
    type: Boolean,
    default: false
  },
  notes: {
    type: String,
    maxlength: [100, 'Las notas no pueden tener más de 100 caracteres']
  }
});

const menuItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Por favor agregue un nombre de elemento'],
    trim: true,
    maxlength: [100, 'El nombre no puede tener más de 100 caracteres']
  },
  description: {
    type: String,
    maxlength: [500, 'La descripción no puede tener más de 500 caracteres']
  },
  basePrice: {
    type: Number,
    required: [true, 'Por favor agregue un precio'],
    min: [0, 'El precio no puede ser negativo']
  },
  category: {
    type: String,
    required: [true, 'Por favor agregue una categoría'],
    enum: ['entrada', 'principal', 'postre', 'bebida', 'especial']
  },
  ingredients: [menuItemIngredientSchema],
  customizationOptions: {
    allowExtraIngredients: {
      type: Boolean,
      default: true
    },
    allowIngredientRemoval: {
      type: Boolean,
      default: true
    },
    allowIngredientSubstitution: {
      type: Boolean,
      default: false
    },
    maxExtraIngredients: {
      type: Number,
      default: 5
    },
    availableToppings: [{
      ingredient: {
        type: mongoose.Schema.ObjectId,
        ref: 'Ingredient'
      },
      defaultPrice: {
        type: Number,
        min: 0
      },
      isPopular: {
        type: Boolean,
        default: false
      }
    }]
  },
  preparationTime: {
    type: Number, // in minutes
    min: 1,
    default: 15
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
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for calculated price based on ingredients
menuItemSchema.virtual('calculatedPrice').get(function() {
  if (!this.ingredients || this.ingredients.length === 0) {
    return this.basePrice;
  }
  
  const ingredientCost = this.ingredients.reduce((total, item) => {
    if (item.ingredient && item.ingredient.basePrice) {
      return total + (item.ingredient.basePrice * item.quantity);
    }
    return total;
  }, 0);
  
  // Add markup (30% over ingredient cost + base price)
  return Math.round((this.basePrice + ingredientCost * 1.3) * 100) / 100;
});

// Virtual for allergens from ingredients
menuItemSchema.virtual('allergens').get(function() {
  if (!this.ingredients || this.ingredients.length === 0) {
    return [];
  }
  
  const allergens = new Set();
  this.ingredients.forEach(item => {
    if (item.ingredient && item.ingredient.allergens) {
      item.ingredient.allergens.forEach(allergen => allergens.add(allergen));
    }
  });
  
  return Array.from(allergens);
});

// Virtual for nutritional info from ingredients
menuItemSchema.virtual('nutritionalInfo').get(function() {
  if (!this.ingredients || this.ingredients.length === 0) {
    return { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sugar: 0 };
  }
  
  return this.ingredients.reduce((total, item) => {
    if (item.ingredient && item.ingredient.nutritionalInfo) {
      const nutrition = item.ingredient.nutritionalInfo;
      const multiplier = item.quantity / 100; // Assuming nutrition per 100g
      
      return {
        calories: total.calories + (nutrition.calories * multiplier || 0),
        protein: total.protein + (nutrition.protein * multiplier || 0),
        carbs: total.carbs + (nutrition.carbs * multiplier || 0),
        fat: total.fat + (nutrition.fat * multiplier || 0),
        fiber: total.fiber + (nutrition.fiber * multiplier || 0),
        sugar: total.sugar + (nutrition.sugar * multiplier || 0)
      };
    }
    return total;
  }, { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sugar: 0 });
});

// Check if menu item can be prepared (all required ingredients available)
menuItemSchema.virtual('canBePrepared').get(function() {
  if (!this.ingredients || this.ingredients.length === 0) {
    return this.isAvailable;
  }
  
  return this.ingredients.every(item => {
    if (item.isOptional) return true;
    
    return item.ingredient && 
           item.ingredient.isAvailable && 
           item.ingredient.stockQuantity >= item.quantity;
  });
});

// Index for performance
menuItemSchema.index({ restaurantId: 1, category: 1 });
menuItemSchema.index({ restaurantId: 1, isAvailable: 1 });

// Pre-save middleware to update availability
menuItemSchema.pre('save', function(next) {
  // Auto-disable if required ingredients are not available
  if (this.ingredients && this.ingredients.length > 0) {
    const requiredIngredientsAvailable = this.ingredients.every(item => {
      if (item.isOptional) return true;
      return item.ingredient && item.ingredient.isAvailable;
    });
    
    if (!requiredIngredientsAvailable) {
      this.isAvailable = false;
    }
  }
  next();
});

export default mongoose.model('MenuItem', menuItemSchema);