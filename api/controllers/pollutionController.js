const Pollution = require('../models/Pollution');
const User = require('../models/User');

// Obtenir toutes les pollutions
exports.getAllPollutions = async (req, res) => {
  try {
    const pollutions = await Pollution.findAll({
      include: [{
        model: User,
        as: 'user',
        attributes: ['id', 'nom', 'prenom', 'email']
      }],
      order: [['createdAt', 'DESC']]
    });

    res.status(200).json(pollutions);
  } catch (error) {
    console.error('Erreur lors de la récupération des pollutions:', error);
    res.status(500).json({
      error: 'Erreur serveur lors de la récupération des pollutions'
    });
  }
};

// Obtenir une pollution par ID
exports.getPollutionById = async (req, res) => {
  try {
    const { id } = req.params;
    const pollution = await Pollution.findByPk(id, {
      include: [{
        model: User,
        as: 'user',
        attributes: ['id', 'nom', 'prenom', 'email']
      }]
    });

    if (!pollution) {
      return res.status(404).json({
        error: 'Pollution non trouvée'
      });
    }

    res.status(200).json(pollution);
  } catch (error) {
    console.error('Erreur lors de la récupération de la pollution:', error);
    res.status(500).json({
      error: 'Erreur serveur lors de la récupération de la pollution'
    });
  }
};

// Créer une pollution
exports.createPollution = async (req, res) => {
  try {
    const { titre, description, type, localisation, latitude, longitude, statut, userId } = req.body;

    // Validation
    if (!titre || !description || !type || !localisation || !userId) {
      return res.status(400).json({
        error: 'Les champs titre, description, type, localisation et userId sont requis'
      });
    }

    // Vérifier que l'utilisateur existe
    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({
        error: 'Utilisateur non trouvé'
      });
    }

    const pollution = await Pollution.create({
      titre,
      description,
      type,
      localisation,
      latitude: latitude || null,
      longitude: longitude || null,
      statut: statut || 'signalée',
      userId
    });

    // Récupérer la pollution avec les infos de l'utilisateur
    const pollutionWithUser = await Pollution.findByPk(pollution.id, {
      include: [{
        model: User,
        as: 'user',
        attributes: ['id', 'nom', 'prenom', 'email']
      }]
    });

    res.status(201).json(pollutionWithUser);
  } catch (error) {
    console.error('Erreur lors de la création de la pollution:', error);
    res.status(500).json({
      error: 'Erreur serveur lors de la création de la pollution'
    });
  }
};

// Mettre à jour une pollution
exports.updatePollution = async (req, res) => {
  try {
    const { id } = req.params;
    const { titre, description, type, localisation, latitude, longitude, statut } = req.body;

    const pollution = await Pollution.findByPk(id);

    if (!pollution) {
      return res.status(404).json({
        error: 'Pollution non trouvée'
      });
    }

    // Mettre à jour les champs fournis
    if (titre !== undefined) pollution.titre = titre;
    if (description !== undefined) pollution.description = description;
    if (type !== undefined) pollution.type = type;
    if (localisation !== undefined) pollution.localisation = localisation;
    if (latitude !== undefined) pollution.latitude = latitude;
    if (longitude !== undefined) pollution.longitude = longitude;
    if (statut !== undefined) pollution.statut = statut;

    await pollution.save();

    // Récupérer la pollution mise à jour avec les infos de l'utilisateur
    const pollutionWithUser = await Pollution.findByPk(id, {
      include: [{
        model: User,
        as: 'user',
        attributes: ['id', 'nom', 'prenom', 'email']
      }]
    });

    res.status(200).json(pollutionWithUser);
  } catch (error) {
    console.error('Erreur lors de la mise à jour de la pollution:', error);
    res.status(500).json({
      error: 'Erreur serveur lors de la mise à jour de la pollution'
    });
  }
};

// Supprimer une pollution
exports.deletePollution = async (req, res) => {
  try {
    const { id } = req.params;
    const pollution = await Pollution.findByPk(id);

    if (!pollution) {
      return res.status(404).json({
        error: 'Pollution non trouvée'
      });
    }

    await pollution.destroy();

    res.status(200).json({
      message: 'Pollution supprimée avec succès'
    });
  } catch (error) {
    console.error('Erreur lors de la suppression de la pollution:', error);
    res.status(500).json({
      error: 'Erreur serveur lors de la suppression de la pollution'
    });
  }
};
