// backend/routes/institutions.js
const express = require('express');
const router = express.Router();
const institutionController = require('../controllers/institutionController');

// Obtener todas las instituciones
router.get('/', institutionController.getAllInstitutions);

// Obtener una institución por ID
router.get('/:id', institutionController.getInstitutionById);

// Obtener instituciones por tipo
router.get('/type/:type', institutionController.getInstitutionsByType);

// Crear nueva institución (propuesta)
router.post('/', institutionController.createInstitutionProposal);

// Buscar instituciones
router.get('/search/:query', institutionController.searchInstitutions);

module.exports = router;