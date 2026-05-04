const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const userSchema = new mongoose.Schema({
    email: String,
    password: String,
    nombre: String,
    role: String
});

const User = mongoose.model('User', userSchema);

async function fixUsers() {
    try {
        await mongoose.connect('mongodb+srv://somositel:somositel123@somositel.fj8zcar.mongodb.net/somositel');
        console.log('? Conectado a MongoDB');

        // ELIMINAR usuario con espacio (si existe)
        const deleted = await User.deleteOne({ email: 'naud y@inces.gob.ve' });
        if (deleted.deletedCount > 0) {
            console.log('??? Eliminado usuario con espacio: naud y@inces.gob.ve');
        }

        // ELIMINAR usuario incorrecto si existe
        const deletedWrong = await User.deleteOne({ email: 'naud y@inces.gob.ve' });
        if (deletedWrong.deletedCount > 0) {
            console.log('??? Eliminado usuario incorrecto: naudy@inces.gob.ve');
        }

        // CREAR usuario CORRECTO
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash('Naudy123', salt);
        
        const nuevoUsuario = new User({
            email: 'naud y@inces.gob.ve',
            password: hash,
            nombre: 'Naudy',
            role: 'user'
        });
        
        await nuevoUsuario.save();
        console.log('? Usuario CORRECTO creado: naudy@inces.gob.ve');

        // Verificar admin
        const admin = await User.findOne({ email: 'admin@inces.gob.ve' });
        if (admin) {
            const adminSalt = await bcrypt.genSalt(10);
            const adminHash = await bcrypt.hash('Admin123', adminSalt);
            admin.password = adminHash;
            await admin.save();
            console.log('? Contraseña de admin actualizada');
        }

        // Verificar yolimar
        const yolimar = await User.findOne({ email: 'yolimar@inces.gob.ve' });
        if (yolimar) {
            const yolimarSalt = await bcrypt.genSalt(10);
            const yolimarHash = await bcrypt.hash('Yolimar123', yolimarSalt);
            yolimar.password = yolimarHash;
            await yolimar.save();
            console.log('? Contraseña de yolimar actualizada');
        }

        // Mostrar todos los usuarios
        const users = await User.find().select('-password');
        console.log('\n?? USUARIOS EN BASE DE DATOS:');
        console.log('===============================');
        users.forEach(u => {
            console.log(`?? ${u.email}`);
            console.log(`?? ${u.nombre} (${u.role})`);
            console.log('-------------------------------');
        });

    } catch (error) {
        console.error('? Error:', error);
    } finally {
        await mongoose.disconnect();
        console.log('\n?? Desconectado de MongoDB');
    }
}

fixUsers();
