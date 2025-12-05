const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const sequelize = require('./config/database');
const userRoutes = require('./routes/users');
const pollutionRoutes = require('./routes/pollutions');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/api/users', userRoutes);
app.use('/api/pollutions', pollutionRoutes);

// Route de test
app.get('/', (req, res) => {
  res.json({
    message: 'API Pollution - TP04',
    endpoints: {
      users: {
        'POST /api/users': 'Créer un utilisateur',
        'GET /api/users': 'Liste des utilisateurs',
        'GET /api/users/:id': 'Détails d\'un utilisateur',
        'POST /api/users/login': 'Authentification fictive'
      },
      pollutions: {
        'GET /api/pollutions': 'Lister toutes les pollutions',
        'GET /api/pollutions/:id': 'Détails d\'une pollution',
        'POST /api/pollutions': 'Ajouter une pollution',
        'PUT /api/pollutions/:id': 'Modifier une pollution',
        'DELETE /api/pollutions/:id': 'Supprimer une pollution'
      }
    }
  });
});

// Initialisation de la base de données et démarrage du serveur
const initializeDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log('✓ Connexion à la base de données établie avec succès.');

    // Synchroniser les modèles (créer les tables si elles n'existent pas)
    await sequelize.sync({ alter: true });
    console.log('✓ Modèles synchronisés avec la base de données.');

    app.listen(PORT, () => {
      console.log(`✓ Serveur démarré sur le port ${PORT}`);
      console.log(`✓ API disponible sur http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('✗ Erreur lors de l\'initialisation de la base de données:', error);
    process.exit(1);
  }
};

initializeDatabase();

module.exports = app;
