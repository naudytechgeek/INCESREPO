const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const auth = require('../middleware/auth');

// Rutas de notificaciones
router.get('/', auth, postController.getNotifications);
router.put('/read-all', auth, postController.markNotificationsAsRead);

module.exports = router;
