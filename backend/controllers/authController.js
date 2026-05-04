const User = require('../models/User');
const LoginLog = require('../models/LoginLog');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const JWT_SECRET = 'inces-secret-key-2024';

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        console.log('\n========== INTENTO DE LOGIN ==========');
        console.log('?? Email:', email);
        console.log('?? Password:', password);
        
        // Buscar usuario
        const user = await User.findOne({ email }).select('+password');
        
        if (!user) {
            console.log('? Usuario NO EXISTE en BD');
            return res.status(401).json({ message: 'Credenciales inv�lidas' });
        }

        console.log('? Usuario ENCONTRADO en BD');
        console.log('?? ID:', user._id);
        console.log('?? Role:', user.role);
        console.log('?? Hash en BD:', user.password.substring(0, 30) + '...');
        
        // Comparar contrase�a
        const isValid = await bcrypt.compare(password, user.password);
        console.log('?? Comparaci�n bcrypt:', isValid ? '? CORRECTA' : '? INCORRECTA');
        
        if (!isValid) {
            return res.status(401).json({ message: 'Credenciales inv�lidas' });
        }

        // Registrar login
        await LoginLog.create({
            usuario: user._id,
            email: user.email,
            ip: req.ip || req.connection.remoteAddress,
            userAgent: req.get('user-agent')
        });

        // Generar token
        const token = jwt.sign(
            { id: user._id, email: user.email, role: user.role },
            JWT_SECRET,
            { expiresIn: '15m' }
        );

        console.log('?? Token generado');
        console.log('========================================\n');

        res.json({
            token,
            user: {
                id: user._id,
                email: user.email,
                nombre: user.nombre,
                role: user.role
            }
        });
    } catch (error) {
        console.error('? Error en login:', error);
        res.status(500).json({ message: 'Error en el servidor' });
    }
};

exports.verifyToken = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Error en el servidor' });
    }
};

