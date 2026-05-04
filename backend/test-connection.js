const mongoose = require('mongoose');
require('dotenv').config();

async function testConnection() {
    try {
        console.log('?? Intentando conectar a MongoDB Atlas...');
        await mongoose.connect('mongodb+srv://somositel:somositel123@somositel.fj8zcar.mongodb.net/somositel');
        console.log('? CONEXIÓN EXITOSA a MongoDB Atlas');
        
        // Listar bases de datos
        const admin = mongoose.connection.db.admin();
        const dbs = await admin.listDatabases();
        console.log('\n?? Bases de datos disponibles:');
        dbs.databases.forEach(db => console.log(`   - ${db.name}`));
        
        await mongoose.disconnect();
        console.log('\n?? Desconectado');
        return true;
    } catch (error) {
        console.error('? ERROR DE CONEXIÓN:', error.message);
        return false;
    }
}

testConnection();
