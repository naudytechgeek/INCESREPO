const { MongoClient } = require('mongodb');

async function testConnection() {
    const uri = 'mongodb+srv://somositel:somositel123@somositel.fj8zcar.mongodb.net/?retryWrites=true&w=majority';
    const client = new MongoClient(uri);
    
    try {
        console.log('?? Conectando...');
        await client.connect();
        console.log('? CONEXIÓN EXITOSA');
        
        const db = client.db('somositel');
        const collections = await db.listCollections().toArray();
        console.log('\n?? Colecciones existentes:');
        collections.forEach(c => console.log(`   - ${c.name}`));
        
        return true;
    } catch (err) {
        console.log('? ERROR:', err.message);
        return false;
    } finally {
        await client.close();
    }
}

testConnection();
