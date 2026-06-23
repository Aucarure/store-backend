const jwt = require('jsonwebtoken');

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Token de acceso no proporcionado',
      data: null
    });
  }

  jwt.verify(token, process.env.JWT_SECRET || 'super_secret_jwt_key_123_abc_xyz', (err, user) => {
    if (err) {
      return res.status(403).json({
        success: false,
        message: 'Token de acceso inválido o expirado',
        data: null
      });
    }

    req.user = user;
    next();
  });
};

const requireRole = (allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Usuario no autenticado',
        data: null
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'No tienes permisos suficientes para realizar esta acción',
        data: null
      });
    }

    next();
  };
};

module.exports = {
  authenticateToken,
  requireRole
};
