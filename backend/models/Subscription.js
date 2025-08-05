import mongoose from 'mongoose';

/**
 * Subscription Model
 * Defines the subscription tiers and their limitations
 */
const subscriptionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    enum: ['tier1', 'tier2', 'tier3', 'enterprise']
  },
  displayName: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    monthly: {
      type: Number,
      required: true,
      min: 0
    },
    yearly: {
      type: Number,
      required: true,
      min: 0
    }
  },
  limits: {
    // Staff limits
    waiters: {
      max: {
        type: Number,
        default: -1 // -1 means unlimited
      }
    },
    
    // Device limits
    devices: {
      pos: {
        type: Number,
        default: 1
      },
      tablets: {
        type: Number,
        default: 1
      },
      unlimited: {
        type: Boolean,
        default: false
      }
    },
    
    // Menu items limits
    menuItems: {
      total: {
        type: Number,
        default: -1 // -1 means unlimited
      },
      perCategory: {
        type: Number,
        default: -1
      }
    },
    
    // Inventory features
    inventory: {
      enabled: {
        type: Boolean,
        default: false
      },
      basic: {
        type: Boolean,
        default: false
      },
      advanced: {
        type: Boolean,
        default: false
      },
      suppliers: {
        type: Boolean,
        default: false
      }
    },
    
    // Reports and Analytics
    reports: {
      daily: {
        type: Boolean,
        default: true
      },
      weekly: {
        type: Boolean,
        default: false
      },
      monthly: {
        type: Boolean,
        default: false
      },
      advanced: {
        type: Boolean,
        default: false
      },
      unlimited: {
        type: Boolean,
        default: false
      }
    },
    
    // Support level
    support: {
      type: {
        type: String,
        enum: ['email', 'chat', 'telefono', 'dedicado'],
        default: 'email'
      },
      responseTime: {
        type: String,
        default: '24-48 horas'
      }
    },
    
    // Backup options
    backup: {
      type: {
        type: String,
        enum: ['manual', 'semanal', 'diario', 'continuo'],
        default: 'manual'
      }
    },
    
    // Payment features
    digitalPayments: {
      type: Boolean,
      default: false
    },
    
    // Branch/location limits
    branches: {
      max: {
        type: Number,
        default: 1
      }
    },
    
    // Reservations
    reservations: {
      enabled: {
        type: Boolean,
        default: false
      }
    },
    
    // Order customization
    orderCustomization: {
      level: {
        type: String,
        enum: ['notes', 'básico', 'avanzado', 'completo'],
        default: 'notes'
      }
    },
    
    // Training included
    training: {
      included: {
        type: Boolean,
        default: false
      },
      personalized: {
        type: Boolean,
        default: false
      }
    }
  },
  
  features: [{
    name: String,
    description: String,
    enabled: {
      type: Boolean,
      default: true
    }
  }],
  
  isActive: {
    type: Boolean,
    default: true
  },
  
  isPopular: {
    type: Boolean,
    default: false
  },
  
  order: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Indexes
subscriptionSchema.index({ name: 1 });
subscriptionSchema.index({ isActive: 1 });
subscriptionSchema.index({ order: 1 });

export default mongoose.model('Subscription', subscriptionSchema);
