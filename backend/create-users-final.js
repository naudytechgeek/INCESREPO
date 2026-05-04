const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Definir el modelo AQUÍ mismo para asegurar que bcrypt funciona
const userSchema = new mongoose.Schema({
    email: String,
    password: String,
    nombre: String,
    role: String
});

// Middleware pre-save con bcrypt
userSchema.pre('save', async function(next) {
    if (this.isModified('password')) {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
    }
    next();
});

const User = mongoose.model('User', userSchema);

async function createUsersWithBcrypt() {
    try {
        await mongoose.connect('mongodb+srv://somositel:somositel123@somositel.fj8zcar.mongodb.net/somositel');
        console.log('? Conectado a MongoDB');

        // ELIMINAR TODOS LOS USUARIOS
        await User.deleteMany({});
        console.log('??? Usuarios existentes eliminados');

        // CREAR USUARIOS CON BCRYPT (el pre-save hará el hash)
        const usuarios = [
            { email: 'admin@inces.gob.ve', password: 'Admin123', nombre: 'Administrador', role: 'admin' },
            { email: 'yolimar@inces.gob.ve', password: 'Yolimar123', nombre: 'Yolimar', role: 'user' },
            { email: 'naud y@inces.gob.ve', password: 'Naudy123', nombre: 'Naudy', role: 'user' }
        ];

        for (const userData of usuarios) {
            const user = new User(userData);
            await user.save();
            console.log(`? Usuario creado: ${userData.email}`);
        }

        // VERIFICAR CONTRASEÑAS
        console.log('\n?? VERIFICANDO CONTRASEÑAS:');
        console.log('===========================');
        
        for (const userData of usuarios) {
            const user = await User.findOne({ email: userData.email }).select('+password');
            const isValid = await bcrypt.compare(userData.password, user.password);
            console.log(`${userData.email}: ${isValid ? '? CORRECTA' : '? INCORRECTA'}`);
        }

        const count = await User.countDocuments();
        console.log(`\n?? Total usuarios: ${count}`);

    } catch (error) {
        console.error('? Error:', error);
    } finally {
        await mongoose.disconnect();
        console.log('?? Desconectado');
    }
}

createUsersWithBcrypt();
