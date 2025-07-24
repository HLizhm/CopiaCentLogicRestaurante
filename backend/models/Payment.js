import mongoose from 'mongoose';

/**
 * @swagger
 * components:
 *   schemas:
 *     Payment:
 *       type: object
 *       required:
 *         - orderId
 *         - amount
 *         - paymentMethod
 *         - restaurantId
 *       properties:
 *         id:
 *           type: string
 *           description: The auto-generated id of the payment
 *         orderId:
 *           type: string
 *           description: Reference to the order
 *         amount:
 *           type: number
 *           description: Payment amount
 *         paymentMethod:
 *           type: string
 *           enum: [efectivo, tarjeta, digital]
 *           description: Payment method used
 *         status:
 *           type: string
 *           enum: [pendiente, completado, fallido, reembolsado]
 *           description: Payment status
 *         transactionId:
 *           type: string
 *           description: External transaction ID (for card/digital payments)
 *         restaurantId:
 *           type: string
 *           description: Reference to the restaurant
 *         processedBy:
 *           type: string
 *           description: ID of staff member who processed the payment
 *         refunds:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Refund'
 */

const refundSchema = new mongoose.Schema({
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  reason: {
    type: String,
    required: true
  },
  processedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  processedAt: {
    type: Date,
    default: Date.now
  },
  refundMethod: {
    type: String,
    enum: ['efectivo', 'tarjeta', 'digital'],
    required: true
  }
});

const paymentSchema = new mongoose.Schema({
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  paymentMethod: {
    type: String,
    enum: ['efectivo', 'tarjeta', 'digital'],
    required: true
  },
  status: {
    type: String,
    enum: ['pendiente', 'completado', 'fallido', 'reembolsado', 'parcialmente_reembolsado'],
    default: 'pendiente'
  },
  transactionId: {
    type: String,
    // Required for card and digital payments
    required: function() {
      return this.paymentMethod !== 'efectivo';
    }
  },
  cardDetails: {
    lastFourDigits: String,
    cardType: {
      type: String,
      enum: ['visa', 'mastercard', 'amex', 'discover']
    }
  },
  digitalPaymentDetails: {
    provider: {
      type: String,
      enum: ['paypal', 'stripe', 'square', 'apple_pay', 'google_pay']
    },
    email: String
  },
  restaurantId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Restaurant',
    required: true
  },
  processedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  refunds: [refundSchema],
  totalRefunded: {
    type: Number,
    default: 0
  },
  notes: String
}, {
  timestamps: true
});

// Index for efficient querying
paymentSchema.index({ restaurantId: 1, createdAt: -1 });
paymentSchema.index({ orderId: 1 });
paymentSchema.index({ status: 1 });

// Calculate total refunded amount
paymentSchema.pre('save', function(next) {
  if (this.refunds && this.refunds.length > 0) {
    this.totalRefunded = this.refunds.reduce((total, refund) => total + refund.amount, 0);
    
    if (this.totalRefunded >= this.amount) {
      this.status = 'reembolsado';
    } else if (this.totalRefunded > 0) {
      this.status = 'parcialmente_reembolsado';
    }
  }
  next();
});

export default mongoose.model('Payment', paymentSchema);
