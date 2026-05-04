const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// =============================================
// SERVIDOR DE ARCHIVOS ESTÁTICOS - ¡CORREGIDO!
// =============================================
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/pdfs', express.static(path.join(__dirname, 'pdfs'))); // ← ESTA ES LA LÍNEA CLAVE

console.log('📁 Sirviendo PDFs desde:', path.join(__dirname, 'pdfs'));

// Ruta de prueba para verificar que el servidor funciona
app.get('/api/test', (req, res) => {
    res.json({ 
        message: 'Servidor funcionando', 
        pdfsPath: path.join(__dirname, 'pdfs'),
        uploadsPath: path.join(__dirname, 'uploads')
    });
});

// Conexión a MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb+srv://somositel:somositel123@somositel.fj8zcar.mongodb.net/somositel', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(async () => {
    console.log('✅ Conectado a MongoDB');
    
    // Inicializar usuarios si no existen
    const User = require('./models/User');
    const bcrypt = require('bcryptjs');
    
    const usuarios = [
        { email: 'admin@inces.gob.ve', password: 'Admin123', nombre: 'Administrador', role: 'admin' },
        { email: 'yolimar@inces.gob.ve', password: 'Yolimar123', nombre: 'Yolimar', role: 'user' },
        { email: 'naud y@inces.gob.ve', password: 'Naudy123', nombre: 'Naudy', role: 'user' }
    ];
    
    for (const userData of usuarios) {
        const existe = await User.findOne({ email: userData.email });
        if (!existe) {
            const user = new User(userData);
            await user.save();
            console.log(`✅ Usuario creado: ${userData.email}`);
        }
    }
    
}).catch(err => {
    console.error('❌ Error conectando a MongoDB:', err.message);
});

// Rutas
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/posts', require('./routes/postRoutes'));
app.use('/api/documents', require('./routes/documentRoutes'));
app.use('/api/logs', require('./routes/logRoutes'));
app.use('/api/notifications', require('./routes/notificationRoutes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor en puerto ${PORT}`);
    console.log(`📂 PDFs disponibles en: http://localhost:${PORT}/pdfs/`);
});

