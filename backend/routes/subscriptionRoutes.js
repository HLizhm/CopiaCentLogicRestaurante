import express from 'express';
import SubscriptionController from '../controllers/subscriptionController.js';
import { protect } from '../middleware/auth.js';
import SubscriptionLimitMiddleware from '../middleware/subscriptionLimits.js';

const router = express.Router();

// Public routes (no authentication required)
router.get('/plans', SubscriptionController.getPlans);
router.get('/plans/:tier', SubscriptionController.getPlan);

// Protected routes (authentication required)
router.use(protect);

// Subscription management
router.post('/', SubscriptionController.createSubscription);
router.get('/current', SubscriptionController.getCurrentSubscription);
router.put('/change', SubscriptionController.changeSubscription);
router.delete('/cancel', SubscriptionController.cancelSubscription);

// Subscription analytics and limits
router.get('/analytics', SubscriptionController.getAnalytics);
router.get('/limits/:limitType', SubscriptionController.checkLimits);
router.post('/usage', SubscriptionController.updateUsage);

// Initialize subscription (for new restaurants)
router.post('/initialize', SubscriptionController.initializeSubscription);

export default router;
