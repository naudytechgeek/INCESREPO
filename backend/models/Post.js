const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
    usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    contenido: {
        type: String,
        required: true,
        trim: true
    },
    imagen: {
        type: String
    },
    fecha: {
        type: Date,
        default: Date.now
    },
    fijado: {
        type: Boolean,
        default: false
    }
});

const postSchema = new mongoose.Schema({
    titulo: {
        type: String,
        required: true
    },
    contenido: {
        type: String,
        required: true
    },
    imagen: {
        type: String
    },
    autor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    fecha: {
        type: Date,
        default: Date.now
    },
    tipo: {
        type: String,
        enum: ['noticia', 'comunicado'],
        default: 'noticia'
    },
    likes: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],
    comentarios: [commentSchema]
}, {
    timestamps: true
});

// Índice para búsqueda rápida de comentarios fijados
postSchema.index({ 'comentarios.fijado': 1 });

module.exports = mongoose.model('Post', postSchema);
