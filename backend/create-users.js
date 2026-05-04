const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Modelo de Usuario
const userSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    nombre: { type: String, required: true },
    role: { type: String, enum: ['admin', 'user'], default: 'user' },
    fechaRegistro: { type: Date, default: Date.now },
    activo: { type: Boolean, default: true }
});

const User = mongoose.model('User', userSchema);

async function crearUsuarios() {
    try {
        // Conectar a MongoDB
        await mongoose.connect('mongodb+srv://somositel:somositel123@somositel.fj8zcar.mongodb.net/somositel');
        console.log('? Conectado a MongoDB');

        // Eliminar usuarios existentes (opcional - comentar si no quieres borrar)
        // await User.deleteMany({});
        // console.log('??? Usuarios existentes eliminados');

        const usuarios = [
            { email: 'admin@inces.gob.ve', password: 'Admin123', nombre: 'Administrador', role: 'admin' },
            { email: 'yolimar@inces.gob.ve', password: 'Yolimar123', nombre: 'Yolimar', role: 'user' },
            { email: 'naud y@inces.gob.ve', password: 'Naudy123', nombre: 'Naudy', role: 'user' }
        ];

        for (const userData of usuarios) {
            // Verificar si ya existe
            const existe = await User.findOne({ email: userData.email });
            
            if (existe) {
                // Actualizar contraseña
                const salt = await bcrypt.genSalt(10);
                const hash = await bcrypt.hash(userData.password, salt);
                existe.password = hash;
                await existe.save();
                console.log(`?? Usuario ${userData.email} actualizado`);
            } else {
                // Crear nuevo
                const salt = await bcrypt.genSalt(10);
                const hash = await bcrypt.hash(userData.password, salt);
                
                const nuevoUsuario = new User({
                    email: userData.email,
                    password: hash,
                    nombre: userData.nombre,
                    role: userData.role
                });
                
                await nuevoUsuario.save();
                console.log(`? Usuario ${userData.email} creado`);
            }
        }

        // Verificar
        const count = await User.countDocuments();
        console.log(`\n?? Total de usuarios en la BD: ${count}`);
        
        // Mostrar usuarios creados
        const todos = await User.find().select('-password');
        console.log('\n?? Usuarios registrados:');
        todos.forEach(u => {
            console.log(`   - ${u.email} (${u.role}) - ${u.nombre}`);
        });

    } catch (error) {
        console.error('? Error:', error);
    } finally {
        await mongoose.disconnect();
        console.log('\n?? Desconectado de MongoDB');
    }
}

crearUsuarios();

