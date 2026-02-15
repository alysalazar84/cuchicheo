// backend/routes/shares.js
const express = require('express');
const router = express.Router();
const shareController = require('../controllers/shareController');

// Obtener compartidos de una publicación
router.get('/post/:postId', shareController.getSharesByPost);

// Compartir en una plataforma
router.post('/', shareController.createShare);

// Obtener estadísticas de compartidos
router.get('/stats/:postId', shareController.getShareStats);

module.exports = router;