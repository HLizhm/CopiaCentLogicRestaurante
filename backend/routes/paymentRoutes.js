import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  getPayments,
  getPayment,
  processPayment,
  refundPayment,
  getPaymentMethods,
  getDailyPaymentSummary
} from '../controllers/paymentController.js';

const router = express.Router();

router.get('/', protect, getPayments);

router.get('/methods', protect, getPaymentMethods);

router.get('/daily-summary', protect, getDailyPaymentSummary);

router.post('/process', protect, processPayment);

router.get('/:id', protect, getPayment);

router.post('/:id/refund', protect, refundPayment);

export default router;