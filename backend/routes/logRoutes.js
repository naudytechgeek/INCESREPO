const express = require('express');
const router = express.Router();
const logController = require('../controllers/logController');
const logPdfController = require('../controllers/logPdfController');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

// Rutas existentes
router.get('/logins', auth, admin, logController.getLoginLogs);
router.get('/logins/:userId', auth, admin, logController.getUserLoginLogs);

// NUEVA RUTA: Descargar PDF de reportes
router.get('/report/pdf', auth, admin, logPdfController.generateLoginReportPDF);

module.exports = router;
