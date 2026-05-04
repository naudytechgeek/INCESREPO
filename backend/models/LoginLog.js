const mongoose = require('mongoose');

const loginLogSchema = new mongoose.Schema({
    usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    email: String,
    ip: String,
    userAgent: String,
    fecha: {
        type: Date,
        default: Date.now
    },
    exito: {
        type: Boolean,
        default: true
    }
});

module.exports = mongoose.model('LoginLog', loginLogSchema);