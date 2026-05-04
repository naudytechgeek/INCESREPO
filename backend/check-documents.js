const mongoose = require('mongoose');
require('dotenv').config();

const documentSchema = new mongoose.Schema({
    titulo: String,
    tipo: String,
    pdfPath: String,
    destinatario: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    remitente: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    fecha: Date
}, { collection: 'documents' });

const Document = mongoose.model('Document', documentSchema);

async function checkDocuments() {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb+srv://somositel:somositel123@somositel.fj8zcar.mongodb.net/somositel');
        console.log('✅ Conectado a MongoDB');
        
        const documents = await Document.find().populate('destinatario', 'email').populate('remitente', 'email');
        
        console.log(`\n📊 Total de documentos en BD: ${documents.length}`);
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        
        documents.forEach((doc, index) => {
            console.log(`\n📄 Documento #${index + 1}:`);
            console.log(`   Título: ${doc.titulo}`);
            console.log(`   Tipo: ${doc.tipo}`);
            console.log(`   Ruta PDF: ${doc.pdfPath}`);
            console.log(`   Destinatario: ${doc.destinatario?.email || 'N/A'}`);
            console.log(`   Remitente: ${doc.remitente?.email || 'N/A'}`);
            console.log(`   Fecha: ${doc.fecha}`);
        });
        
    } catch (error) {
        console.error('❌ Error:', error);
    } finally {
        await mongoose.disconnect();
    }
}

checkDocuments();
