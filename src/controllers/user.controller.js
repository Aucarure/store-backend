const User = require('../models/User');

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ['password'] }
    });
    res.json({ success: true, message: 'Usuarios obtenidos correctamente', data: users });
  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    res.status(500).json({ success: false, message: 'Error al obtener usuarios', data: null });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ['password'] }
    });
    if (!user) return res.status(404).json({ success: false, message: 'Usuario no encontrado', data: null });
    res.json({ success: true, message: 'Usuario obtenido correctamente', data: user });
  } catch (error) {
    console.error('Error al obtener usuario:', error);
    res.status(500).json({ success: false, message: 'Error al obtener usuario', data: null });
  }
};

exports.updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;
    
    if (!role || !['CUSTOMER', 'ADMIN'].includes(role)) {
      return res.status(400).json({ success: false, message: 'Rol inválido', data: null });
    }

    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'Usuario no encontrado', data: null });
    
    await user.update({ role });
    res.json({ success: true, message: 'Rol actualizado correctamente', data: { id: user.id, email: user.email, role: user.role } });
  } catch (error) {
    console.error('Error al actualizar rol:', error);
    res.status(500).json({ success: false, message: 'Error al actualizar rol', data: null });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'Usuario no encontrado', data: null });
    
    await user.destroy();
    res.json({ success: true, message: 'Usuario eliminado correctamente', data: null });
  } catch (error) {
    console.error('Error al eliminar usuario:', error);
    res.status(500).json({ success: false, message: 'Error al eliminar usuario', data: null });
  }
};
