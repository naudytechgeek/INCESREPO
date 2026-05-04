const { MongoClient } = require('mongodb');

async function cleanDatabase() {
    const uri = 'mongodb+srv://somositel:somositel123@somositel.fj8zcar.mongodb.net/?retryWrites=true&w=majority';
    const client = new MongoClient(uri);
    
    try {
        await client.connect();
        console.log('? Conectado a MongoDB');
        
        // Listar todas las bases de datos
        const admin = client.db().admin();
        const dbs = await admin.listDatabases();
        
        console.log('\n?? Bases de datos encontradas:');
        for (const db of dbs.databases) {
            console.log(`   - ${db.name}`);
        }
        
        // ELIMINAR TODAS LAS BASES DE DATOS RELACIONADAS
        const databasesToDelete = ['somositel', 'test', 'local', 'admin'];
        
        for (const dbName of databasesToDelete) {
            try {
                if (dbName !== 'admin' && dbName !== 'local') {
                    await client.db(dbName).dropDatabase();
                    console.log(`??? Base de datos eliminada: ${dbName}`);
                }
            } catch (e) {
                console.log(`?? No se pudo eliminar ${dbName}: ${e.message}`);
            }
        }
        
        console.log('\n? Limpieza completada');
        
    } catch (error) {
        console.error('? Error:', error);
    } finally {
        await client.close();
    }
}

cleanDatabase();
