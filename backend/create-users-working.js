const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Definir esquema con middleware pre('save')
const userSchema = new mongoose.Schema({
    email: String,
    password: String,
    nombre: String,
    role: String
});

// MIDDLEWARE - SE EJECUTA CON new User().save() PERO NO CON create()
userSchema.pre('save', async function(next) {
    console.log(`?? Hasheando contraseña para ${this.email}...`);
    if (this.isModified('password')) {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        console.log(`? Hash generado: ${this.password.substring(0, 20)}...`);
    }
    next();
});

const User = mongoose.model('User', userSchema);

async function createUsersCorrectly() {
    try {
        await mongoose.connect('mongodb+srv://somositel:somositel123@somositel.fj8zcar.mongodb.net/somositel');
        console.log('? Conectado a MongoDB');

        // ELIMINAR TODOS LOS USUARIOS
        await User.deleteMany({});
        console.log('??? Usuarios eliminados');

        // USAR new User().save() PARA ACTIVAR EL MIDDLEWARE
        const usuarios = [
            { email: 'admin@inces.gob.ve', password: 'Admin123', nombre: 'Administrador', role: 'admin' },
            { email: 'yolimar@inces.gob.ve', password: 'Yolimar123', nombre: 'Yolimar', role: 'user' },
            { email: 'naud y@inces.gob.ve', password: 'Naudy123', nombre: 'Naudy', role: 'user' }
        ];

        for (const userData of usuarios) {
            const user = new User(userData);
            await user.save(); // ? ESTO ACTIVA EL MIDDLEWARE pre('save')
            console.log(`? Usuario creado: ${userData.email}`);
        }

        // VERIFICAR CONTRASEÑAS
        console.log('\n?? VERIFICANDO CONTRASEÑAS:');
        console.log('===========================');
        
        for (const userData of usuarios) {
            const user = await User.findOne({ email: userData.email }).select('+password');
            const isValid = await bcrypt.compare(userData.password, user.password);
            console.log(`${userData.email}: ${isValid ? '? CORRECTA' : '? INCORRECTA'}`);
            
            if (!isValid) {
                console.log(`   Password ingresado: ${userData.password}`);
                console.log(`   Hash en BD: ${user.password}`);
            }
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

createUsersCorrectly();
