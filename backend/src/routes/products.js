import express from 'express';
import { productController } from '../controllers/productController.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

// Public routes
router.get('/', productController.getProducts);
router.get('/:id', productController.getProduct);
router.post('/check-stock', productController.checkStock);

// Admin/Superadmin routes
router.post('/', authenticate, authorize('admin', 'superadmin'), upload.single('image'), productController.createProduct);
router.put('/:id', authenticate, authorize('admin', 'superadmin'), upload.single('image'), productController.updateProduct);
router.delete('/:id', authenticate, authorize('admin', 'superadmin'), productController.deleteProduct);

// Variant management routes
router.post('/:id/variants', authenticate, authorize('admin', 'superadmin'), productController.addVariant);
router.put('/:id/variants', authenticate, authorize('admin', 'superadmin'), productController.updateVariants);
router.put('/:id/variants/:variantId', authenticate, authorize('admin', 'superadmin'), productController.updateVariant);
router.delete('/:id/variants/:variantId', authenticate, authorize('admin', 'superadmin'), productController.deleteVariant);

export default router;