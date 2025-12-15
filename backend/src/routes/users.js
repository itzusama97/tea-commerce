import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import { userController } from '../controllers/userController.js';

const router = express.Router();

router.use(authenticate);

// User management routes
router.get('/', authorize('superadmin', 'admin'), userController.getAllUsers);
router.get('/admins', authorize('superadmin'), userController.getAllAdmins);
router.put('/:userId/toggle-status', authorize('superadmin'), userController.toggleUserStatus);
router.put('/:userId/role', authorize('superadmin'), userController.updateUserRole);
router.post('/admin', authorize('superadmin'), userController.createAdmin);
router.put('/:userId/remove-admin', authorize('superadmin'), userController.removeAdmin);

export default router;