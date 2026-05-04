const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const userSchema = new mongoose.Schema({
    email: String,
    password: String,
    nombre: String,
    role: String,
    fechaRegistro: { type: Date, default: Date.now },
    activo: { type: Boolean, default: true }
});

const User = mongoose.model('User', userSchema);

async function forceCreateUsers() {
    try {
        // CONECTAR
        console.log('?? Conectando a MongoDB Atlas...');
        await mongoose.connect('mongodb+srv://somositel:somositel123@somositel.fj8zcar.mongodb.net/somositel');
        console.log('? Conectado a MongoDB Atlas');

        // 1. ELIMINAR TODOS LOS USUARIOS EXISTENTES (para empezar limpio)
        const deleted = await User.deleteMany({});
        console.log(`???  Usuarios eliminados: ${deleted.deletedCount}`);

        // 2. CREAR USUARIOS CON HASH MANUAL
        const usuarios = [
            { 
                email: 'admin@inces.gob.ve', 
                password: 'Admin123', 
                nombre: 'Administrador', 
                role: 'admin' 
            },
            { 
                email: 'yolimar@inces.gob.ve', 
                password: 'Yolimar123', 
                nombre: 'Yolimar', 
                role: 'user' 
            },
            { 
                email: 'naud y@inces.gob.ve', 
                password: 'Naudy123', 
                nombre: 'Naudy', 
                role: 'user' 
            }
        ];

        for (const userData of usuarios) {
            // Generar hash de la contraseña
            const salt = await bcrypt.genSalt(10);
            const hash = await bcrypt.hash(userData.password, salt);
            
            const nuevoUsuario = new User({
                email: userData.email,
                password: hash,
                nombre: userData.nombre,
                role: userData.role
            });
            
            await nuevoUsuario.save();
            console.log(`? Usuario CREADO: ${userData.email} (${userData.role})`);
        }

        // 3. VERIFICAR LOS USUARIOS CREADOS
        const users = await User.find().select('+password');
        console.log('\n?? VERIFICACIÓN DE USUARIOS:');
        console.log('===============================');
        
        for (const user of users) {
            console.log(`\n?? ${user.nombre}`);
            console.log(`   Email: ${user.email}`);
            console.log(`   Role: ${user.role}`);
            console.log(`   ID: ${user._id}`);
            
            // Verificar que la contraseña funciona
            const testPassword = 
                user.email === 'admin@inces.gob.ve' ? 'Admin123' :
                user.email === 'yolimar@inces.gob.ve' ? 'Yolimar123' : 'Naudy123';
            
            const isValid = await bcrypt.compare(testPassword, user.password);
            console.log(`   ?? Contraseña válida: ${isValid ? '? SI' : '? NO'}`);
        }

        // 4. CONTEO TOTAL
        const count = await User.countDocuments();
        console.log(`\n?? TOTAL DE USUARIOS EN BD: ${count}`);

    } catch (error) {
        console.error('? ERROR:', error);
    } finally {
        await mongoose.disconnect();
        console.log('\n?? Desconectado de MongoDB');
    }
}

forceCreateUsers();
