import mongoose from 'mongoose';

const tableSchema = new mongoose.Schema({
  number: {
    type: Number,
    required: true
  },
  capacity: {
    type: Number,
    required: true,
    min: 1
  },
  status: {
    type: String,
    enum: ['disponible', 'ocupada', 'reservada', 'mantenimiento'],
    default: 'disponible'
  },
  location: {
    type: String,
    enum: ['interior', 'exterior', 'privado'],
    default: 'interior'
  }
});

const restaurantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Por favor agregue un nombre de restaurante'],
    trim: true,
    maxlength: [100, 'El nombre no puede tener más de 100 caracteres']
  },
  ownerId: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: [true, 'Por favor asigne un propietario al restaurante']
  },
  address: {
    type: String,
    required: [true, 'Por favor agregue una dirección']
  },
  phone: {
    type: String,
    required: [true, 'Por favor agregue un número de teléfono']
  },
  email: {
    type: String,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Por favor agregue un correo electrónico válido'
    ]
  },
  
  // Subscription reference
  currentSubscription: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'UserSubscription'
  },
  
  tables: [tableSchema],
  settings: {
    currency: {
      type: String,
      default: 'USD'
    },
    timezone: {
      type: String,
      default: 'UTC'
    },
    taxRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 1
    }
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

export default mongoose.model('Restaurant', restaurantSchema);