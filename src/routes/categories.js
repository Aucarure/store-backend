const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/category.controller');
const { authenticateToken, requireRole } = require('../middlewares/auth.middleware');

// Rutas públicas
router.get('/', categoryController.getAllCategories);
router.get('/:id', categoryController.getCategoryById);

// Rutas solo para ADMIN
router.post('/', authenticateToken, requireRole(['ADMIN']), categoryController.createCategory);
router.put('/:id', authenticateToken, requireRole(['ADMIN']), categoryController.updateCategory);
router.delete('/:id', authenticateToken, requireRole(['ADMIN']), categoryController.deleteCategory);

module.exports = router;
