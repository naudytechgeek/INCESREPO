const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema({
    titulo: {
        type: String,
        required: true
    },
    tipo: {
        type: String,
        enum: ['memorandum', 'amonestacion', 'informe'],
        required: true
    },
    destinatario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    remitente: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    contenido: {
        type: String,
        required: true
    },
    pdfPath: {
        type: String
    },
    fecha: {
        type: Date,
        default: Date.now
    },
    leido: {
        type: Boolean,
        default: false
    }
});

module.exports = mongoose.model('Document', documentSchema);