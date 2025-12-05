const express = require('express');
const router = express.Router();
const pollutionController = require('../controllers/pollutionController');

// GET /api/pollutions - Lister toutes les pollutions
router.get('/', pollutionController.getAllPollutions);

// GET /api/pollutions/:id - Détails d'une pollution
router.get('/:id', pollutionController.getPollutionById);

// POST /api/pollutions - Ajouter une pollution
router.post('/', pollutionController.createPollution);

// PUT /api/pollutions/:id - Modifier une pollution
router.put('/:id', pollutionController.updatePollution);

// DELETE /api/pollutions/:id - Supprimer une pollution
router.delete('/:id', pollutionController.deletePollution);

module.exports = router;
