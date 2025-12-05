const User = require('../models/User');

// Créer un utilisateur
exports.createUser = async (req, res) => {
  try {
    const { nom, prenom, email, password } = req.body;

    // Validation simple
    if (!nom || !prenom || !email || !password) {
      return res.status(400).json({
        error: 'Tous les champs sont requis'
      });
    }

    // Vérifier si l'email existe déjà
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({
        error: 'Cet email est déjà utilisé'
      });
    }

    const user = await User.create({
      nom,
      prenom,
      email,
      password // En production, hash le mot de passe avec bcrypt
    });

    // Ne pas retourner le password
    const userResponse = {
      id: user.id,
      nom: user.nom,
      prenom: user.prenom,
      email: user.email,
      createdAt: user.createdAt
    };

    res.status(201).json(userResponse);
  } catch (error) {
    console.error('Erreur lors de la création de l\'utilisateur:', error);
    res.status(500).json({
      error: 'Erreur serveur lors de la création de l\'utilisateur'
    });
  }
};

// Obtenir tous les utilisateurs
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: ['id', 'nom', 'prenom', 'email', 'createdAt'],
      order: [['createdAt', 'DESC']]
    });

    res.status(200).json(users);
  } catch (error) {
    console.error('Erreur lors de la récupération des utilisateurs:', error);
    res.status(500).json({
      error: 'Erreur serveur lors de la récupération des utilisateurs'
    });
  }
};

// Obtenir un utilisateur par ID
exports.getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByPk(id, {
      attributes: ['id', 'nom', 'prenom', 'email', 'createdAt']
    });

    if (!user) {
      return res.status(404).json({
        error: 'Utilisateur non trouvé'
      });
    }

    res.status(200).json(user);
  } catch (error) {
    console.error('Erreur lors de la récupération de l\'utilisateur:', error);
    res.status(500).json({
      error: 'Erreur serveur lors de la récupération de l\'utilisateur'
    });
  }
};

// Authentification fictive
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: 'Email et mot de passe requis'
      });
    }

    const user = await User.findOne({ where: { email } });

    if (!user || user.password !== password) {
      return res.status(401).json({
        error: 'Identifiants incorrects'
      });
    }

    // Authentification fictive - retourner l'utilisateur
    const userResponse = {
      id: user.id,
      nom: user.nom,
      prenom: user.prenom,
      email: user.email
    };

    res.status(200).json(userResponse);
  } catch (error) {
    console.error('Erreur lors de l\'authentification:', error);
    res.status(500).json({
      error: 'Erreur serveur lors de l\'authentification'
    });
  }
};
