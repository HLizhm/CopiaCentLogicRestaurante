import mongoose from 'mongoose';

/**
 * UserSubscription Model
 * Manages active subscriptions for restaurants
 */
const userSubscriptionSchema = new mongoose.Schema({
  restaurantId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Restaurant',
    required: true
  },
  
  subscriptionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Subscription',
    required: true
  },
  
  status: {
    type: String,
    enum: ['prueba', 'activa', 'cancelada', 'expirada', 'suspendida'],
    default: 'prueba'
  },
  
  billing: {
    cycle: {
      type: String,
      enum: ['mensual', 'anual'],
      required: true
    },
    amount: {
      type: Number,
      required: true
    },
    currency: {
      type: String,
      default: 'MXN'
    },
    nextBillingDate: {
      type: Date,
      required: true
    },
    lastBillingDate: {
      type: Date
    }
  },
  
  trial: {
    isTrialActive: {
      type: Boolean,
      default: true
    },
    trialStartDate: {
      type: Date,
      default: Date.now
    },
    trialEndDate: {
      type: Date,
      required: true
    },
    trialDays: {
      type: Number,
      default: 14
    }
  },
  
  usage: {
    waiters: {
      current: {
        type: Number,
        default: 0
      }
    },
    devices: {
      pos: {
        type: Number,
        default: 0
      },
      tablets: {
        type: Number,
        default: 0
      }
    },
    menuItems: {
      total: {
        type: Number,
        default: 0
      }
    },
    branches: {
      current: {
        type: Number,
        default: 1
      }
    }
  },
  
  startDate: {
    type: Date,
    default: Date.now
  },
  
  endDate: {
    type: Date
  },
  
  autoRenew: {
    type: Boolean,
    default: true
  },
  
  paymentMethod: {
    type: String,
    enum: ['tarjeta', 'transferencia', 'paypal', 'otro'],
    default: 'tarjeta'
  },
  
  notes: {
    type: String
  },
  
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Indexes
userSubscriptionSchema.index({ restaurantId: 1 });
userSubscriptionSchema.index({ subscriptionId: 1 });
userSubscriptionSchema.index({ status: 1 });
userSubscriptionSchema.index({ 'billing.nextBillingDate': 1 });
userSubscriptionSchema.index({ 'trial.trialEndDate': 1 });

// Virtual for checking if trial is still valid
userSubscriptionSchema.virtual('isTrialValid').get(function() {
  return this.trial.isTrialActive && new Date() <= this.trial.trialEndDate;
});

// Virtual for checking if subscription is currently active
userSubscriptionSchema.virtual('isCurrentlyActive').get(function() {
  if (this.status === 'suspendida' || this.status === 'cancelada' || this.status === 'expirada') {
    return false;
  }
  
  if (this.status === 'prueba') {
    return this.isTrialValid;
  }
  
  return this.status === 'activa' && (!this.endDate || new Date() <= this.endDate);
});

// Method to check if limit is exceeded
userSubscriptionSchema.methods.isLimitExceeded = function(limitType, currentValue) {
  // This will be populated by the subscription details
  if (!this.subscriptionId || !this.subscriptionId.limits) {
    return false;
  }
  
  const limits = this.subscriptionId.limits;
  
  switch (limitType) {
    case 'waiters':
      return limits.waiters.max !== -1 && currentValue >= limits.waiters.max;
    case 'menuItems':
      return limits.menuItems.total !== -1 && currentValue >= limits.menuItems.total;
    case 'branches':
      return limits.branches.max !== -1 && currentValue >= limits.branches.max;
    default:
      return false;
  }
};

export default mongoose.model('UserSubscription', userSubscriptionSchema);
