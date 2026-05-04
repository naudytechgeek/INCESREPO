const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
    usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    tipo: {
        type: String,
        enum: ['like', 'comentario', 'mencion', 'sistema'],
        required: true
    },
    mensaje: {
        type: String,
        required: true
    },
    postId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Post'
    },
    comentarioId: {
        type: mongoose.Schema.Types.ObjectId
    },
    usuarioOrigen: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    leida: {
        type: Boolean,
        default: false
    },
    fecha: {
        type: Date,
        default: Date.now
    },
    datosAdicionales: {
        type: mongoose.Schema.Types.Mixed
    }
}, {
    timestamps: true
});

// Índices para búsquedas rápidas
notificationSchema.index({ usuario: 1, leida: 1 });
notificationSchema.index({ fecha: -1 });

module.exports = mongoose.model('Notification', notificationSchema);
