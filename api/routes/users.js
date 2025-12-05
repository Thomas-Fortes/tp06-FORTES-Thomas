const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// POST /api/users - Créer un utilisateur
router.post('/', userController.createUser);

// GET /api/users - Liste des utilisateurs
router.get('/', userController.getAllUsers);

// GET /api/users/:id - Obtenir un utilisateur par ID
router.get('/:id', userController.getUserById);

// POST /api/users/login - Authentification fictive
router.post('/login', userController.login);

module.exports = router;
