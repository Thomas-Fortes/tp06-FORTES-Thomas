/**
 * Script de peuplement de la base de données avec des données de test
 * Usage: node seed.js
 */

const sequelize = require('./config/database');
const User = require('./models/User');
const Pollution = require('./models/Pollution');

const users = [
  {
    nom: 'Dupont',
    prenom: 'Jean',
    email: 'jean.dupont@email.com',
    password: 'password123'
  },
  {
    nom: 'Martin',
    prenom: 'Sophie',
    email: 'sophie.martin@email.com',
    password: 'password123'
  },
  {
    nom: 'Bernard',
    prenom: 'Pierre',
    email: 'pierre.bernard@email.com',
    password: 'password123'
  }
];

const pollutions = [
  {
    titre: 'Déversement de déchets plastiques',
    description: 'Grande quantité de déchets plastiques observée sur les berges de la rivière',
    type: 'eau',
    localisation: 'Seine, Paris 15ème',
    latitude: 48.8422,
    longitude: 2.2882,
    statut: 'signalée',
    userId: 1
  },
  {
    titre: 'Fumées industrielles',
    description: 'Émanations de fumées noires provenant de l\'usine locale',
    type: 'air',
    localisation: 'Zone industrielle de Gennevilliers',
    latitude: 48.9333,
    longitude: 2.2833,
    statut: 'en cours',
    userId: 2
  },
  {
    titre: 'Dépôt sauvage de gravats',
    description: 'Dépôt illégal de matériaux de construction sur terrain public',
    type: 'sol',
    localisation: 'Forêt de Fontainebleau',
    latitude: 48.4000,
    longitude: 2.7000,
    statut: 'signalée',
    userId: 1
  },
  {
    titre: 'Nuisances sonores nocturnes',
    description: 'Bruit excessif provenant d\'un établissement de nuit',
    type: 'bruit',
    localisation: 'Rue de Rivoli, Paris 1er',
    latitude: 48.8606,
    longitude: 2.3376,
    statut: 'résolue',
    userId: 3
  },
  {
    titre: 'Déchets médicaux abandonnés',
    description: 'Découverte de déchets médicaux près d\'un centre de santé',
    type: 'déchet',
    localisation: 'Quartier Latin, Paris 5ème',
    latitude: 48.8498,
    longitude: 2.3458,
    statut: 'en cours',
    userId: 2
  }
];

async function seed() {
  try {
    console.log('🌱 Début du peuplement de la base de données...');

    // Connexion à la base
    await sequelize.authenticate();
    console.log('✓ Connexion établie');

    // Synchronisation (supprime et recrée les tables)
    await sequelize.sync({ force: true });
    console.log('✓ Base de données synchronisée');

    // Création des utilisateurs
    console.log('\n👥 Création des utilisateurs...');
    const createdUsers = await User.bulkCreate(users);
    console.log(`✓ ${createdUsers.length} utilisateurs créés`);

    // Création des pollutions
    console.log('\n🏭 Création des pollutions...');
    const createdPollutions = await Pollution.bulkCreate(pollutions);
    console.log(`✓ ${createdPollutions.length} pollutions créées`);

    console.log('\n✅ Peuplement terminé avec succès!');
    console.log('\nUtilisateurs créés:');
    createdUsers.forEach(user => {
      console.log(`  - ${user.prenom} ${user.nom} (${user.email})`);
    });

    console.log('\nPollutions créées:');
    createdPollutions.forEach(pollution => {
      console.log(`  - ${pollution.titre} [${pollution.statut}]`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur lors du peuplement:', error);
    process.exit(1);
  }
}

seed();
