const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    email: String,
    password: String,
    nombre: String,
    role: String
});

const User = mongoose.model('User', userSchema);

async function resetUsers() {
    try {
        await mongoose.connect('mongodb+srv://somositel:somositel123@somositel.fj8zcar.mongodb.net/somositel');
        console.log('? Conectado a MongoDB');

        // ELIMINAR TODOS LOS USUARIOS
        await User.deleteMany({});
        console.log('??? Todos los usuarios eliminados');

        // CREAR USUARIOS CON CONTRASEÑAS EN TEXTO PLANO
        const usuarios = [
            { email: 'admin@inces.gob.ve', password: 'Admin123', nombre: 'Administrador', role: 'admin' },
            { email: 'yolimar@inces.gob.ve', password: 'Yolimar123', nombre: 'Yolimar', role: 'user' },
            { email: 'naud y@inces.gob.ve', password: 'Naudy123', nombre: 'Naudy', role: 'user' }
        ];

        for (const user of usuarios) {
            await User.create(user);
            console.log(`? Usuario creado: ${user.email} / ${user.password}`);
        }

        // VERIFICAR
        const count = await User.countDocuments();
        console.log(`\n?? Total usuarios: ${count}`);
        
        const users = await User.find();
        users.forEach(u => {
            console.log(`\n?? ${u.nombre}: ${u.email} - Pass: ${u.password}`);
        });

    } catch (error) {
        console.error('? Error:', error);
    } finally {
        await mongoose.disconnect();
    }
}

resetUsers();
