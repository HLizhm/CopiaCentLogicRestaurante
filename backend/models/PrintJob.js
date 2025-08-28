import mongoose from 'mongoose';

// NOTE: Domain enums use Spanish per project convention (customer-facing);
// field names & code remain in English for consistency.
const printJobSchema = new mongoose.Schema({
  restaurantId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Restaurant',
    required: true,
    index: true
  },
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true
  },
  paymentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Payment'
  },
  type: {
    type: String,
    enum: ['recibo', 'cocina', 'reembolso'],
    required: true,
    default: 'recibo'
  },
  status: {
    type: String,
    enum: ['pendiente', 'enviado', 'impreso', 'fallido'],
    default: 'pendiente',
    index: true
  },
  payload: {
    type: Object,
    required: true
  },
  attempts: {
    type: Number,
    default: 0
  },
  lastAttemptAt: Date,
  printedAt: Date,
  error: String
}, {
  timestamps: true
});

printJobSchema.index({ restaurantId: 1, status: 1, createdAt: 1 });

export default mongoose.model('PrintJob', printJobSchema);
