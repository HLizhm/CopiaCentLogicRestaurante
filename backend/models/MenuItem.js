import mongoose from 'mongoose';

/**
 * @swagger
 * components:
 *   schemas:
 *     MenuItem:
 *       type: object
 *       required:
 *         - name
 *         - price
 *         - category
 *       properties:
 *         id:
 *           type: string
 *           description: The auto-generated id of the menu item
 *         name:
 *           type: string
 *           description: The item's name
 *         description:
 *           type: string
 *           description: The item's description
 *         price:
 *           type: number
 *           description: The item's price
 *         category:
 *           type: string
 *           description: The item's category
 *         ingredients:
 *           type: array
 *           items:
 *             type: string
 *         isAvailable:
 *           type: boolean
 *           description: Whether the item is available
 */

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
  price: {
    type: Number,
    required: [true, 'Por favor agregue un precio'],
    min: [0, 'El precio no puede ser negativo']
  },
  category: {
    type: String,
    required: [true, 'Por favor agregue una categoría'],
    enum: ['entrada', 'principal', 'postre', 'bebida', 'especial']
  },
  ingredients: [{
    type: String
  }],
  allergens: [{
    type: String
  }],
  nutritionalInfo: {
    calories: Number,
    protein: Number,
    carbs: Number,
    fat: Number
  },
  preparationTime: {
    type: Number, // in minutes
    min: 1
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
  }
}, {
  timestamps: true
});

export default mongoose.model('MenuItem', menuItemSchema);
