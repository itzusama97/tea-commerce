import express from 'express';
import { orderController } from '../controllers/orderController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);

// User routes (must come before admin routes)
router.post('/', orderController.createOrder);
router.get('/user', orderController.getUserOrders);

// Admin/Superadmin routes
router.get('/', authorize('admin', 'superadmin'), orderController.getOrders);
router.get('/:id', authorize('admin', 'superadmin'), orderController.getOrder);
router.put('/:id/status', authorize('admin', 'superadmin'), orderController.updateOrderStatus);

export default router;