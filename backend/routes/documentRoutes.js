const express = require('express');
const router = express.Router();
const documentController = require('../controllers/documentController');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

// Rutas de documentos - ORDEN CORRECTO (específicas primero)
router.get('/my-documents', auth, documentController.getUserDocuments);
router.get('/all', auth, admin, documentController.getAllDocuments);
router.post('/', auth, admin, documentController.createDocument);
router.put('/:id/read', auth, documentController.markAsRead);

module.exports = router;
