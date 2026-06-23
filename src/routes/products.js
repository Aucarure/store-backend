const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');
const { authenticateToken, requireRole } = require('../middlewares/auth.middleware');

router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);
router.post('/', authenticateToken, requireRole(['ADMIN']), productController.createProduct);
router.put('/:id', authenticateToken, requireRole(['ADMIN']), productController.updateProduct);
router.delete('/:id', authenticateToken, requireRole(['ADMIN']), productController.deleteProduct);

module.exports = router;