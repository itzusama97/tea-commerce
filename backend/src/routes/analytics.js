import express from 'express';
import { analyticsController } from '../controllers/analyticsController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/dashboard', authenticate, authorize('superadmin', 'admin'), analyticsController.getDashboardStats);
router.get('/stock-alerts', authenticate, authorize('superadmin', 'admin'), analyticsController.getStockAlerts);

export default router;