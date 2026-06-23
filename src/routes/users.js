const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { authenticateToken, requireRole } = require('../middlewares/auth.middleware');

// Rutas solo para ADMIN
router.get('/', authenticateToken, requireRole(['ADMIN']), userController.getAllUsers);
router.get('/:id', authenticateToken, requireRole(['ADMIN']), userController.getUserById);
router.put('/:id/role', authenticateToken, requireRole(['ADMIN']), userController.updateUserRole);
router.delete('/:id', authenticateToken, requireRole(['ADMIN']), userController.deleteUser);

module.exports = router;
