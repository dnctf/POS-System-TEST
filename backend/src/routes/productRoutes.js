import express from 'express';
import productController from '../controllers/productController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(authMiddleware);

// Product routes
router.get('/', productController.getAllProducts);
router.post('/', productController.createProduct);
router.get('/low-stock', productController.getLowStockProducts);
router.get('/:id', productController.getProductById);
router.get('/sku/:sku', productController.getProductBySku);
router.put('/:id', productController.updateProduct);
router.delete('/:id', productController.deleteProduct);

// Variant routes
router.post('/:productId/variants', productController.createVariant);

export default router;
