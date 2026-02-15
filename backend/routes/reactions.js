// backend/routes/reactions.js
const express = require('express');
const router = express.Router();
const reactionController = require('../controllers/reactionController');

// Obtener reacciones de una publicación
router.get('/post/:postId', reactionController.getReactionsByPost);

// Dar "Chevere" a una publicación
router.post('/chevere', reactionController.addChevere);

// Dar "Corre la voz" a una publicación
router.post('/corre-la-voz', reactionController.addCorreLaVoz);

module.exports = router;