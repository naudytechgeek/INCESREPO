const User = require('../models/User');

exports.getUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener usuarios' });
    }
};

exports.createUser = async (req, res) => {
    try {
        const { email, password, nombre, role, cargo, departamento } = req.body;
        
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'El usuario ya existe' });
        }

        const user = await User.create({
            email,
            password,
            nombre,
            role,
            cargo,
            departamento
        });

        res.status(201).json({
            id: user._id,
            email: user.email,
            nombre: user.nombre,
            role: user.role
        });
    } catch (error) {
        res.status(500).json({ message: 'Error al crear usuario' });
    }
};

exports.updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, role, cargo, departamento, activo } = req.body;
        
        const user = await User.findByIdAndUpdate(id, {
            nombre,
            role,
            cargo,
            departamento,
            activo
        }, { new: true }).select('-password');

        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar usuario' });
    }
};

exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        await User.findByIdAndDelete(id);
        res.json({ message: 'Usuario eliminado' });
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar usuario' });
    }
};